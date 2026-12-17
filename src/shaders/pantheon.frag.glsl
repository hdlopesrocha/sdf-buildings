#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform vec2 uResolution;
uniform vec2 uJitter;
uniform vec3 uCameraPos;
uniform vec3 uCameraRight;
uniform vec3 uCameraUp;
uniform vec3 uCameraForward;
uniform float uTanHalfFov;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uSkyZenith;
uniform vec3 uSkyHorizon;
uniform vec3 uGroundColor;
uniform float uSunStrength;
uniform float uAmbientStrength;
uniform sampler2D uInscription;

const float PI = 3.141592653589793;
const float TAU = 6.283185307179586;

const float R_IN = 21.65;
const float WALL_OUT = 28.05;
const float SPRING = 21.65;
const float DOME_APEX = 43.30;
const float DOME_OUTER_APEX = 44.80;
const float OCULUS_R = 4.45;
const float GROUND_Y = -1.30;
const float FLOOR_Y = 0.0;
const float DOOR_H = 7.53;
const float DOOR_HW = 2.225;
const float RING_R = 4.55;

const vec3 DOME_C = vec3(0.0, SPRING, 0.0);
const vec3 OCULUS_C = vec3(0.0, DOME_APEX, 0.0);

const float PORCH_HALF_W = 16.9;
const float PORCH_FRONT = -41.55;
const float PORCH_BACK = -27.75;
const float COL_H = 13.05;
const float ENT_Y0 = 13.05;
const float ENT_Y1 = 15.45;
const float PED_TOP = 19.85;
const float REAR_Z = -33.35;

const vec2 PORCH_COLUMNS[16] = vec2[16](
  vec2(-15.10, -40.55), vec2(-10.95, -40.55), vec2(-6.75, -40.55), vec2(-2.65, -40.55),
  vec2(  2.65, -40.55), vec2(  6.75, -40.55), vec2( 10.95, -40.55), vec2( 15.10, -40.55),
  vec2(-15.10, REAR_Z), vec2(-10.95, REAR_Z), vec2(-6.75, REAR_Z), vec2(-2.25, REAR_Z),
  vec2(  2.25, REAR_Z), vec2(  6.75, REAR_Z), vec2( 10.95, REAR_Z), vec2( 15.10, REAR_Z)
);

const float NICHE_ANGLE[7] = float[7](
  0.0, PI * 0.25, PI * 0.5, PI * 0.75, -PI * 0.75, -PI * 0.5, -PI * 0.25
);
const float NICHE_HALF[7] = float[7](4.05, 2.00, 2.48, 2.00, 2.00, 2.48, 2.00);
const float NICHE_SPRING[7] = float[7](7.45, 5.10, 5.95, 5.10, 5.10, 5.95, 5.10);
const float NICHE_SEMI[7] = float[7](1.0, 0.0, 1.0, 0.0, 0.0, 1.0, 0.0);

const vec3 PORPHYRY = vec3(0.245, 0.090, 0.075);
const vec3 SERPENTINE = vec3(0.095, 0.145, 0.105);
const vec3 GIALLO = vec3(0.475, 0.315, 0.125);
const vec3 PAVONAZZETTO = vec3(0.285, 0.230, 0.245);

// -----------------------------------------------------------------------------
// Distance helpers
// -----------------------------------------------------------------------------

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float hash13(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.zyx + 31.32);
  return fract((p.x + p.y) * p.z);
}

float vnoise(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  float n000 = hash13(i + vec3(0.0, 0.0, 0.0));
  float n100 = hash13(i + vec3(1.0, 0.0, 0.0));
  float n010 = hash13(i + vec3(0.0, 1.0, 0.0));
  float n110 = hash13(i + vec3(1.0, 1.0, 0.0));
  float n001 = hash13(i + vec3(0.0, 0.0, 1.0));
  float n101 = hash13(i + vec3(1.0, 0.0, 1.0));
  float n011 = hash13(i + vec3(0.0, 1.0, 1.0));
  float n111 = hash13(i + vec3(1.0, 1.0, 1.0));
  return mix(
    mix(mix(n000, n100, f.x), mix(n010, n110, f.x), f.y),
    mix(mix(n001, n101, f.x), mix(n011, n111, f.x), f.y),
    f.z
  );
}

float fbm(vec3 p, int octaves) {
  float value = 0.0;
  float amplitude = 0.5;
  for (int i = 0; i < 5; i++) {
    if (i >= octaves) break;
    value += amplitude * vnoise(p);
    p = p * 2.03 + vec3(11.4, 3.1, 7.7);
    amplitude *= 0.5;
  }
  return value;
}

// Procedural height field used to add weathering and stone grain to otherwise
// perfectly smooth SDF surfaces. The gradient is projected into the tangent
// plane so the result remains a valid surface normal.
float detailHeight(vec3 p, float frequency) {
  return vnoise(p * frequency);
}

vec3 detailNormal(vec3 n, vec3 p, float frequency, float strength) {
  const float e = 0.018;
  float h0 = detailHeight(p, frequency);
  vec3 gradient = vec3(
    detailHeight(p + vec3(e, 0.0, 0.0), frequency) - h0,
    detailHeight(p + vec3(0.0, e, 0.0), frequency) - h0,
    detailHeight(p + vec3(0.0, 0.0, e), frequency) - h0
  ) / e;
  gradient -= n * dot(gradient, n);
  return normalize(n - gradient * strength);
}

float pavingHeight(vec3 p) {
  const float tile = 0.38;
  const float c = 0.966;
  const float s = 0.259;
  vec2 paved = vec2(c * p.x - s * p.z, s * p.x + c * p.z);
  vec2 cell = floor(paved / tile);
  vec2 local = fract(paved / tile) - 0.5;
  float worn = hash12(cell);
  // Hand-set sampietrini: each sett rocks slightly out of true.
  local -= (vec2(hash12(cell + 3.3), hash12(cell + 9.1)) - 0.5) * 0.15;
  local = mat2(0.992, -0.126, 0.126, 0.992) * local;
  float radius = 0.43 + 0.065 * worn;
  float dome = sqrt(max(0.0, radius * radius - dot(local, local)));
  float chips = vnoise(p * 44.0) * 0.16;
  float wear = smoothstep(0.20, 0.50, vnoise(p * 15.0 + 3.0)) * 0.08;
  return dome * 0.021 + chips * 0.004 - wear;
}

vec3 pavingNormal(vec3 p) {
  const float e = 0.009;
  float h0 = pavingHeight(p);
  float hx = pavingHeight(p + vec3(e, 0.0, 0.0));
  float hz = pavingHeight(p + vec3(0.0, 0.0, e));
  return normalize(vec3(-(hx - h0) / e * 1.6, 1.0, -(hz - h0) / e * 1.6));
}

float acanthusField(float angle, float t) {
  float lower = pow(max(0.0, cos(angle * 8.0 + 0.35)), 0.55);
  float upper = pow(max(0.0, cos(angle * 8.0 + 1.1427)), 0.50);
  float lowerWindow = smoothstep(0.02, 0.14, t) * (1.0 - smoothstep(0.48, 0.64, t));
  float upperWindow = smoothstep(0.38, 0.54, t) * (1.0 - smoothstep(0.88, 1.0, t));
  float veins = 0.56 + 0.44 * sin(angle * 32.0 + t * 10.0);
  return (lower * lowerWindow + upper * upperWindow) * veins;
}

float sdBox(vec3 p, vec3 b) {
  vec3 q = abs(p) - b;
  return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0);
}

float sdBox2(vec2 p, vec2 b) {
  vec2 q = abs(p) - b;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
}

float sdCappedCylinderY(vec3 p, float radius, float y0, float y1) {
  float d = length(p.xz) - radius;
  float dy = max(y0 - p.y, p.y - y1);
  return min(max(d, dy), 0.0) + length(max(vec2(d, dy), 0.0));
}

float sdEllipsoid(vec3 p, vec3 r) {
  float k0 = length(p / r);
  float k1 = length(p / (r * r));
  return k0 * (k0 - 1.0) / max(k1, 0.00001);
}

float sdTorusY(vec3 p, vec2 t) {
  vec2 q = vec2(length(p.xz) - t.x, p.y);
  return length(q) - t.y;
}

float sdTriangle2D(vec2 p, vec2 p0, vec2 p1, vec2 p2) {
  vec2 e0 = p1 - p0;
  vec2 e1 = p2 - p1;
  vec2 e2 = p0 - p2;
  vec2 v0 = p - p0;
  vec2 v1 = p - p1;
  vec2 v2 = p - p2;
  vec2 pq0 = v0 - e0 * clamp(dot(v0, e0) / dot(e0, e0), 0.0, 1.0);
  vec2 pq1 = v1 - e1 * clamp(dot(v1, e1) / dot(e1, e1), 0.0, 1.0);
  vec2 pq2 = v2 - e2 * clamp(dot(v2, e2) / dot(e2, e2), 0.0, 1.0);
  float s = sign(e0.x * e2.y - e0.y * e2.x);
  vec2 d = min(
    min(vec2(dot(pq0, pq0), s * (v0.x * e0.y - v0.y * e0.x)),
        vec2(dot(pq1, pq1), s * (v1.x * e1.y - v1.y * e1.x))),
    vec2(dot(pq2, pq2), s * (v2.x * e2.y - v2.y * e2.x))
  );
  return -sqrt(d.x) * sign(d.y);
}

float sdCappedConeY(vec3 p, float y0, float y1, float r0, float r1) {
  float h = max((y1 - y0) * 0.5, 0.0001);
  float c = (y0 + y1) * 0.5;
  vec2 q = vec2(length(p.xz), p.y - c);
  vec2 k1 = vec2(r1, h);
  vec2 k2 = vec2(r1 - r0, 2.0 * h);
  vec2 ca = vec2(q.x - min(q.x, (q.y < 0.0) ? r0 : r1), abs(q.y) - h);
  vec2 cb = q - k1 + k2 * clamp(dot(k1 - q, k2) / max(dot(k2, k2), 0.0001), 0.0, 1.0);
  float s = (cb.x < 0.0 && ca.y < 0.0) ? -1.0 : 1.0;
  return s * sqrt(min(dot(ca, ca), dot(cb, cb)));
}

float sdFrustumY(vec3 p, float rBottom, float rTop, float y0, float y1) {
  return sdCappedConeY(p, y0, y1, rBottom, rTop);
}

float sdBoxRotZ(vec3 p, vec3 center, vec3 halfSize, float angle) {
  vec3 q = p - center;
  float cs = cos(angle);
  float sn = sin(angle);
  q.xy = vec2(cs * q.x + sn * q.y, -sn * q.x + cs * q.y);
  return sdBox(q, halfSize);
}

float sdBoxRotY(vec3 p, vec3 center, vec3 halfSize, float angle) {
  vec3 q = p - center;
  float cs = cos(angle);
  float sn = sin(angle);
  q.xz = vec2(cs * q.x + sn * q.z, -sn * q.x + cs * q.z);
  return sdBox(q, halfSize);
}

float outerDomeRadius(float y) {
  float dy = clamp(y - SPRING, 0.0, DOME_OUTER_APEX - SPRING);
  float b = DOME_OUTER_APEX - SPRING;
  return WALL_OUT * sqrt(max(0.0, 1.0 - (dy * dy) / (b * b)));
}

float sdColumn(vec3 p, vec2 xz, float height, float radius) {
  vec3 q = p;
  q.x -= xz.x;
  q.z -= xz.y;

  float angle = atan(q.z, q.x);
  float shaftTop = height - 1.55;
  float shaftT = clamp((q.y - 0.7) / shaftTop, 0.0, 1.0);
  float entasis = radius * (0.94 + 0.12 * pow(1.0 - shaftT, 2.0));
  float shaftBody = length(q.xz) - entasis;
  float shaftCaps = max(0.82 - q.y, q.y - shaftTop);
  float d = max(shaftBody, shaftCaps);

  // Base mouldings are only relevant for low samples; skip them higher up.
  if (q.y < 1.15) {
    d = min(d, sdBox(q - vec3(0.0, 0.26, 0.0), vec3(radius * 1.23, 0.26, radius * 1.23)));
    d = min(d, sdCappedCylinderY(q, radius * 1.12, 0.48, 0.68));
    d = min(d, sdCappedCylinderY(q, radius * 1.02, 0.68, 0.88));
    d = min(d, sdTorusY(q - vec3(0.0, 0.57, 0.0), vec2(radius * 1.07, radius * 0.045)));
    d = min(d, sdTorusY(q - vec3(0.0, 0.80, 0.0), vec2(radius * 0.98, radius * 0.035)));
  }

  // The capital and its volutes are expensive; only evaluate them near the top.
  if (q.y > shaftTop - 0.8) {
    float capY0 = shaftTop + 0.035;
    float capY1 = height - 0.37;
    float capT = clamp((q.y - capY0) / (capY1 - capY0), 0.0, 1.0);
    float lowerLeaves = pow(max(0.0, cos(angle * 8.0 + 0.35)), 0.55);
    float upperLeaves = pow(max(0.0, cos(angle * 8.0 + 0.75 + 0.3927)), 0.50);
    float capR = radius * (0.98 + 0.44 * pow(capT, 1.45));
    capR += radius * 0.105 * lowerLeaves * smoothstep(0.02, 0.35, capT) * (1.0 - smoothstep(0.58, 0.82, capT));
    capR += radius * 0.115 * upperLeaves * smoothstep(0.45, 0.82, capT);
    float lowerTip = smoothstep(0.36, 0.49, capT) * (1.0 - smoothstep(0.57, 0.67, capT));
    float upperTip = smoothstep(0.77, 0.89, capT) * (1.0 - smoothstep(0.96, 1.0, capT));
    capR += radius * 0.040 * (lowerTip * lowerLeaves + upperTip * upperLeaves);
    capR -= radius * 0.021 * (0.5 + 0.5 * cos(angle * 16.0 + 0.9)) * smoothstep(0.18, 0.9, capT);
    float capital = max(length(q.xz) - capR, max(capY0 - q.y, q.y - capY1));
    d = min(d, capital);

    d = min(d, sdTorusY(q - vec3(0.0, capY0 - 0.015, 0.0), vec2(radius * 1.01, radius * 0.030)));
    d = min(d, sdTorusY(q - vec3(0.0, capY1 - 0.06, 0.0), vec2(radius * 1.31, radius * 0.054)));
    d = min(d, sdBox(q - vec3(0.0, height - 0.19, 0.0), vec3(radius * 1.50, 0.20, radius * 1.50)));

    // Four corner scrolls: a torus seen obliquely plus a small central boss.
    for (int i = 0; i < 4; i++) {
      float va = 0.785398 + float(i) * 1.570796;
      float co = cos(va);
      float si = sin(va);
      vec3 center = vec3(co * radius * 1.42, height - 0.43, si * radius * 1.42);
      vec3 qv = q - center;
      float radialPart = qv.x * co + qv.z * si;
      float tangentPart = -qv.x * si + qv.z * co;
      float volute = length(vec2(length(vec2(radialPart, qv.y)) - radius * 0.14, tangentPart)) - radius * 0.048;
      d = min(d, volute);
      d = min(d, length(qv) - radius * 0.085);
    }
  }

  return d;
}

// -----------------------------------------------------------------------------
// Architectural field
// -----------------------------------------------------------------------------

float cofferMask(vec3 p) {
  vec3 q = p - DOME_C;
  float r = length(q);
  if (r < 1.0 || p.y < SPRING + 0.15) return 0.0;

  float theta = acos(clamp(q.y / r, -1.0, 1.0));
  const float t0 = 0.34;
  const float t1 = 1.445;
  if (theta < t0 || theta > t1) return 0.0;

  float radialCell = (theta - t0) / (t1 - t0) * 5.0;
  float ring = floor(radialCell);
  float ringF = fract(radialCell);
  if (ring < 0.0 || ring > 4.0) return 0.0;

  float phi = atan(q.z, q.x);
  float angularCell = (phi / TAU + 0.5) * 28.0;
  float angularF = fract(angularCell);

  float edgeRing = min(ringF, 1.0 - ringF);
  float edgeAng = min(angularF, 1.0 - angularF);

  // The outer frame of each coffer is broad and stepped. This second, inner
  // chamfer gives the carved panels their characteristic deep shadow line.
  float frame = smoothstep(0.105, 0.135, min(edgeRing, edgeAng));
  float inner = smoothstep(0.155, 0.185, min(edgeRing, edgeAng));
  return frame * (0.80 + 0.20 * inner);
}

float nicheCavity(vec3 p, int index) {
  float ang = NICHE_ANGLE[index];
  float ca = cos(ang);
  float sa = sin(ang);
  float radial = p.x * sa + p.z * ca;
  float tangent = p.x * ca - p.z * sa;

  if (NICHE_SEMI[index] > 0.5) {
    float radius = NICHE_HALF[index];
    float springY = NICHE_SPRING[index];
    vec3 q = vec3(tangent, p.y, radial - (R_IN - 0.10));
    float body = sdCappedCylinderY(q, radius, -0.05, springY);
    float vault = length(vec3(tangent, p.y - springY, radial - (R_IN - 0.10))) - radius;
    vault = max(vault, springY - p.y);
    return min(body, vault);
  }

  float halfW = NICHE_HALF[index];
  float springY = NICHE_SPRING[index];
  float depth = index == 0 ? 2.05 : 1.55;
  float centerR = R_IN + depth * 0.5 - 0.30;

  float lower = sdBox2(vec2(tangent, p.y - springY * 0.5), vec2(halfW, springY * 0.5));
  float arch = length(vec2(tangent, p.y - springY)) - halfW;
  float opening = min(lower, arch);
  return max(opening, abs(radial - centerR) - depth * 0.5);
}

float aedicula(vec3 p, int index) {
  float ang = NICHE_ANGLE[index];
  float ca = cos(ang);
  float sa = sin(ang);
  float radial = p.x * sa + p.z * ca;
  float tangent = p.x * ca - p.z * sa;
  float halfW = NICHE_HALF[index];
  float r = R_IN - 0.52;

  if (p.y > 10.6 || radial < R_IN - 2.1) return 10.0;

  float d = 10.0;
  float columnHeight = 7.20 + (index == 0 ? 0.55 : 0.0);
  float offset = halfW + 0.46;

  for (int s = -1; s <= 1; s += 2) {
    float u = float(s) * offset;
    vec3 q = vec3(tangent - u, p.y, radial - r);
    float plinth = sdBox(q - vec3(0.0, 0.34, 0.0), vec3(0.36, 0.34, 0.28));
    float pedestal = sdBox(q - vec3(0.0, 0.82, 0.0), vec3(0.28, 0.48, 0.24));
    float shaft = sdCappedCylinderY(q, 0.185, 1.28, columnHeight * 0.79);
    float bell = sdFrustumY(q, 0.195, 0.30, columnHeight * 0.79, columnHeight * 0.90);
    float abacus = sdBox(q - vec3(0.0, columnHeight * 0.935, 0.0), vec3(0.31, 0.065, 0.28));
    d = min(d, min(plinth, min(pedestal, min(shaft, min(bell, abacus)))));
  }

  float entY0 = columnHeight * 1.0;
  float entY1 = entY0 + 0.46;
  vec3 eq = vec3(tangent, p.y, radial - r);
  d = min(d, sdBox(eq - vec3(0.0, entY0 + 0.14, 0.0), vec3(halfW + 1.04, 0.14, 0.32)));
  d = min(d, sdBox(eq - vec3(0.0, entY1 - 0.08, 0.0), vec3(halfW + 1.16, 0.10, 0.38)));

  float pedBase = entY1;
  float tri = sdTriangle2D(
    vec2(tangent, p.y - pedBase),
    vec2(-(halfW + 1.08), 0.0),
    vec2( (halfW + 1.08), 0.0),
    vec2(0.0, 1.12)
  );
  tri = max(tri, abs(radial - (r - 0.03)) - 0.18);
  d = min(d, tri);

  // a shallow tympanum behind the pediment face
  float triInner = sdTriangle2D(
    vec2(tangent, p.y - (pedBase + 0.10)),
    vec2(-(halfW + 0.82), 0.0),
    vec2( (halfW + 0.82), 0.0),
    vec2(0.0, 0.84)
  );
  triInner = max(triInner, abs(radial - (r + 0.10)) - 0.12);
  d = min(d, triInner);

  return d;
}

float sideAltars(vec3 p) {
  if (p.y < 0.05 || p.y > 2.15) return 10.0;
  float radial = length(p.xz);
  if (radial < R_IN + 0.2) return 10.0;

  float a = atan(p.x, p.z);
  float d = 10.0;
  for (int i = 1; i < 7; i++) {
    float ang = NICHE_ANGLE[i];
    float delta = atan(sin(a - ang), cos(a - ang));
    if (abs(delta) > 0.115) continue;

    float ca = cos(ang);
    float sa = sin(ang);
    float tangent = p.x * ca - p.z * sa;
    float r = p.x * sa + p.z * ca;
    float centerR = R_IN + (NICHE_SEMI[i] > 0.5 ? 1.25 : 0.82);
    vec3 q = vec3(tangent, p.y, r - centerR);

    float step0 = sdBox(q - vec3(0.0, 0.08, 0.0), vec3(0.88, 0.08, 0.55));
    float body = sdBox(q - vec3(0.0, 0.48, 0.0), vec3(0.62, 0.38, 0.36));
    float top = sdBox(q - vec3(0.0, 0.93, 0.0), vec3(0.72, 0.07, 0.43));
    float altar = min(step0, min(body, top));
    d = min(d, altar);

    // Two slim candlesticks and a small cross.
    vec3 cq = vec3(tangent, p.y, r - centerR);
    d = min(d, sdCappedCylinderY(cq - vec3(-0.46, 0.0, -0.18), 0.035, 1.00, 1.35));
    d = min(d, sdCappedCylinderY(cq - vec3( 0.46, 0.0, -0.18), 0.035, 1.00, 1.35));
    d = min(d, sdBox(cq - vec3(0.0, 1.42, -0.18), vec3(0.045, 0.34, 0.045)));
    d = min(d, sdBox(cq - vec3(0.0, 1.56, -0.18), vec3(0.20, 0.045, 0.045)));
  }
  return d;
}

float atticRecess(vec3 p) {
  if (p.y < 13.4 || p.y > 18.7) return 10.0;
  float radial = length(p.xz);
  if (radial < R_IN - 0.1) return 10.0;

  float a = atan(p.x, p.z);
  float d = 10.0;
  for (int i = 0; i < 7; i++) {
    float ang = NICHE_ANGLE[i];
    float delta = atan(sin(a - ang), cos(a - ang));
    if (abs(delta) > 0.12) continue;

    float ca = cos(ang);
    float sa = sin(ang);
    float tangent = p.x * ca - p.z * sa;
    float r = p.x * sa + p.z * ca;

    float localY = p.y - 13.85;
    float shape = sdBox2(vec2(tangent, localY - 1.85), vec2(1.08, 1.85));
    float arch = length(vec2(tangent, localY - 3.70)) - 1.08;
    shape = min(shape, arch);
    float radialCut = max(R_IN - r, r - (R_IN + 0.33));
    d = min(d, max(shape, radialCut));
  }
  return d;
}

float interiorPilasters(vec3 p) {
  if (p.y < 0.25 || p.y > 20.75) return 10.0;
  float radial = length(p.xz);
  if (radial < R_IN - 0.82) return 10.0;

  float a = atan(p.x, p.z);
  float d = 10.0;

  for (int i = 0; i < 8; i++) {
    float ang = PI * 0.125 + float(i) * PI * 0.25;
    float delta = atan(sin(a - ang), cos(a - ang));
    if (abs(delta) > 0.105) continue;

    float ca = cos(ang);
    float sa = sin(ang);
    float tangent = p.x * ca - p.z * sa;
    float r = p.x * sa + p.z * ca;

    // lower order pilaster, from the marble dado to the main cornice
    vec3 q = vec3(tangent, p.y, r - (R_IN - 0.07));
    float lower = sdBox(q - vec3(0.0, 6.15, 0.0), vec3(0.53, 5.35, 0.22));
    float base = sdBox(q - vec3(0.0, 0.58, 0.0), vec3(0.66, 0.32, 0.30));
    float cap = sdBox(q - vec3(0.0, 11.42, 0.0), vec3(0.67, 0.28, 0.28));
    d = min(d, min(lower, min(base, cap)));

    // slimmer attic pilaster above the string course
    vec3 qu = vec3(tangent, p.y, r - (R_IN - 0.035));
    if (p.y > 12.5) {
      float attic = sdBox(qu - vec3(0.0, 16.58, 0.0), vec3(0.43, 4.06, 0.17));
      float atticCap = sdBox(qu - vec3(0.0, 20.48, 0.0), vec3(0.54, 0.20, 0.23));
      d = min(d, min(attic, atticCap));
    }
  }

  return d;
}

float altar(vec3 p) {
  if (p.z < 15.5 || p.z > 20.0 || abs(p.x) > 4.0 || p.y > 3.8) return 10.0;
  float d = sdBox(p - vec3(0.0, 0.19, 18.15), vec3(3.15, 0.19, 1.55));
  d = min(d, sdBox(p - vec3(0.0, 0.77, 18.15), vec3(1.55, 0.43, 0.78)));
  d = min(d, sdBox(p - vec3(0.0, 1.42, 18.15), vec3(1.70, 0.10, 0.92)));
  d = min(d, sdBox(p - vec3(0.0, 2.05, 18.0), vec3(0.09, 0.62, 0.09)));
  d = min(d, sdBox(p - vec3(0.0, 2.28, 18.0), vec3(0.42, 0.09, 0.09)));
  d = min(d, sdCappedCylinderY(p - vec3(-2.30, 0.0, 17.9), 0.055, 1.04, 1.72));
  d = min(d, sdCappedCylinderY(p - vec3( 2.30, 0.0, 17.9), 0.055, 1.04, 1.72));
  return d;
}

float porticoStructure(vec3 p) {
  // Conservative envelope: returning a large constant just outside a tight box
  // breaks the field's lower-bound property and can let a step jump over thin
  // portico detail. Outside the box, the box distance is a safe bound.
  float env = sdBox(p - vec3(0.0, 9.5, -36.9), vec3(19.0, 11.8, 10.3));
  if (env > 0.4) return env;

  float d = 100.0;

  // podium
  if (p.y < 0.3) {
    d = min(d, sdBox(p - vec3(0.0, -0.65, -34.68), vec3(17.45, 0.65, 7.18)));
    for (int i = 0; i < 7; i++) {
      float top = GROUND_Y + float(i + 1) * 0.185714;
      float front = -42.15 - float(7 - i) * 0.48;
      d = min(d, sdBox(p - vec3(0.0, (top + GROUND_Y) * 0.5, (front - 42.05) * 0.5),
                       vec3(17.55, (top - GROUND_Y) * 0.5, abs(front + 42.05) * 0.5)));
    }
  }

  // colonnade
  if (p.y > 0.0 && p.y < COL_H + 0.2) {
    for (int i = 0; i < 16; i++) {
      d = min(d, sdColumn(p, PORCH_COLUMNS[i], COL_H, 0.74));
    }
  }

  // entablature
  if (p.y > ENT_Y0 - 0.2) {
    d = min(d, sdBox(p - vec3(0.0, (ENT_Y0 + ENT_Y1) * 0.5, (PORCH_FRONT + PORCH_BACK) * 0.5),
                     vec3(PORCH_HALF_W, (ENT_Y1 - ENT_Y0) * 0.5, 6.92)));
    d = min(d, sdBox(p - vec3(0.0, 15.40, -34.66), vec3(17.62, 0.22, 7.04)));

    // Projecting architrave fascias and a heavy corona with a deep drip edge.
    d = min(d, sdBox(p - vec3(0.0, 13.20, -41.62), vec3(17.14, 0.09, 0.16)));
    d = min(d, sdBox(p - vec3(0.0, 13.66, -41.64), vec3(17.24, 0.11, 0.18)));
    d = min(d, sdBox(p - vec3(0.0, 15.12, -41.66), vec3(17.35, 0.10, 0.22)));
    d = min(d, sdBox(p - vec3(0.0, 15.35, -41.70), vec3(17.52, 0.11, 0.28)));

    // A single, watertight triangular prism forms the pediment and roof.
    float tri = sdTriangle2D(
      vec2(p.x, p.y - ENT_Y1),
      vec2(-17.15, 0.0),
      vec2( 17.15, 0.0),
      vec2(0.0, PED_TOP - ENT_Y1)
    );
    float prism = max(tri, abs(p.z + 34.65) - 6.90);
    d = min(d, prism);

    d = min(d, sdBox(p - vec3(0.0, PED_TOP + 0.02, -34.65), vec3(0.20, 0.15, 7.0)));

    // Raised raking cornices give the tympanum a true shadow line.
    const float rake = 0.25113;
    d = min(d, sdBoxRotZ(p, vec3( 8.575, 17.63, -41.62), vec3(8.88, 0.14, 0.16), -rake));
    d = min(d, sdBoxRotZ(p, vec3(-8.575, 17.63, -41.62), vec3(8.88, 0.14, 0.16),  rake));

    // Gilded wreath mounted in front of the tympanum face.
    if (p.z < -40.9 && p.z > -41.9 && abs(p.x) < 2.2 && p.y > 16.2 && p.y < 19.3) {
      float ring = length(vec2(length(vec2(p.x, p.y - 17.78)) - 1.30, p.z + 41.63)) - 0.13;
      d = min(d, ring);
    }
  }
  return d;
}

// -----------------------------------------------------------------------------
// Piazza della Rotonda: Roman palazzi, cafés and the obelisk fountain
// -----------------------------------------------------------------------------
const vec2 FOUNTAIN_C = vec2(8.0, -64.0);
const float FOUNTAIN_WATER_Y = -0.60;
const float FOUNTAIN_INNER_R = 4.84;
const int N_CAFES = 8;
const vec4 CAFES[8] = vec4[8](
  vec4( 44.0, -50.5, 0.4, 0.0),
  vec4( 44.2, -57.5, 2.1, 1.0),
  vec4( 43.8, -64.8, 4.4, 2.0),
  vec4( 44.3, -72.0, 1.2, 0.0),
  vec4(-44.0, -54.0, 3.4, 1.0),
  vec4(-44.2, -61.5, 0.8, 2.0),
  vec4(-43.8, -69.0, 5.1, 0.0),
  vec4(-44.1, -77.0, 2.6, 1.0)
);

float sdTaperBoxY(vec3 p, vec2 half0, vec2 half1, float y0, float y1) {
  float t = clamp((p.y - y0) / max(y1 - y0, 0.0001), 0.0, 1.0);
  vec2 hz = mix(half0, half1, t);
  vec2 q = abs(p.xz) - hz;
  float d2 = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
  float dy = max(y0 - p.y, p.y - y1);
  return max(d2, dy) * 0.78;
}

float sdCapsule(vec3 p, vec3 a, vec3 b, float r) {
  vec3 pa = p - a;
  vec3 ba = b - a;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 0.0001), 0.0, 1.0);
  return length(pa - ba * h) - r;
}

float rowUnitHeight(float seed, float idx) {
  return mix(14.0, 18.2, hash12(vec2(seed * 7.13 + 1.3, idx * 3.71 + 2.1)));
}

float rowUnitChimney(float seed, float idx) {
  return hash12(vec2(seed * 3.7 + 2.1, idx * 5.3 + 0.7));
}

// lp = (along-facade u, y, depth-inward w); the facade plane is w = 0.
float rowUnitSDF(vec3 lp, float uc, float halfW, float depth, float seed, float idx) {
  float topY = GROUND_Y + rowUnitHeight(seed, idx);
  vec3 q = vec3(lp.x - uc, lp.y, lp.z);
  float body = sdBox(q - vec3(0.0, (GROUND_Y + topY) * 0.5, depth * 0.5),
                     vec3(halfW, (topY - GROUND_Y) * 0.5, depth * 0.5));
  float eave = sdBox(q - vec3(0.0, topY + 0.14, depth * 0.5 - 0.12),
                     vec3(halfW + 0.18, 0.20, depth * 0.5 + 0.36));
  float y0 = topY + 0.34;
  float y1 = topY + 2.75;
  float t = clamp((lp.y - y0) / (y1 - y0), 0.0, 1.0);
  vec2 rh = vec2(halfW + 0.20 - t * (halfW * 0.55), depth * 0.5 + 0.34 - t * (depth * 0.5 - 0.30));
  vec2 dq = vec2(abs(q.x) - rh.x, abs(q.z - depth * 0.5) - rh.y);
  float rd2 = length(max(dq, 0.0)) + min(max(dq.x, dq.y), 0.0);
  float roof = max(rd2, max(y0 - lp.y, lp.y - y1)) * 0.72;

  float chA = rowUnitChimney(seed, idx);
  vec3 cq = q - vec3((chA - 0.5) * halfW * 1.15, topY + 3.55, depth * mix(0.34, 0.68, chA));
  float chim = sdBox(cq, vec3(0.42, 1.30, 0.36));
  float chimCap = sdBox(cq - vec3(0.0, 1.32, 0.0), vec3(0.50, 0.12, 0.44));
  return min(min(body, eave), min(roof, min(chim, chimCap)));
}

float buildingRowSDF(vec3 lp, float u0, float u1, float depth, float seed, float unitW) {
  vec3 bc = vec3((u0 + u1) * 0.5, GROUND_Y + 11.5, depth * 0.5 - 1.0);
  vec3 bh = vec3((u1 - u0) * 0.5 + 2.5, 12.8, depth * 0.5 + 3.2);
  float bb = sdBox(lp - bc, bh);
  if (bb > 1.5) return bb * 0.78;
  float total = u1 - u0;
  float n = max(floor(total / unitW + 0.5), 1.0);
  float wide = total / n;
  float fi = clamp(floor((lp.x - u0) / wide), 0.0, n - 1.0);
  float uc = u0 + (fi + 0.5) * wide;
  float d = rowUnitSDF(lp, uc, wide * 0.5, depth, seed, fi);
  if (abs(lp.x - uc) > wide * 0.5 - 1.6) {
    if (fi > 0.5) d = min(d, rowUnitSDF(lp, uc - wide, wide * 0.5, depth, seed, fi - 1.0));
    if (fi < n - 0.5) d = min(d, rowUnitSDF(lp, uc + wide, wide * 0.5, depth, seed, fi + 1.0));
  }
  return d * 0.80;
}

float palazziSDF(vec3 p) {
  float d = 1e5;
  d = min(d, buildingRowSDF(vec3(p.z, p.y, p.x - 51.0), -105.0, -31.0, 14.0, 11.0, 10.6));
  d = min(d, buildingRowSDF(vec3(p.z, p.y, -51.0 - p.x), -105.0, -31.0, 14.0, 23.0, 10.4));
  d = min(d, buildingRowSDF(vec3(p.x, p.y, -105.0 - p.z), 4.0, 66.0, 14.0, 37.0, 10.3));
  d = min(d, buildingRowSDF(vec3(p.x, p.y, -105.0 - p.z), -66.0, -4.0, 14.0, 41.0, 10.5));
  d = min(d, buildingRowSDF(vec3(p.z, p.y, p.x - 36.0), -27.0, 58.0, 14.0, 53.0, 10.8));
  d = min(d, buildingRowSDF(vec3(p.z, p.y, -36.0 - p.x), -27.0, 58.0, 14.0, 59.0, 10.7));
  d = min(d, buildingRowSDF(vec3(p.x, p.y, p.z - 58.0), -65.0, 65.0, 14.0, 67.0, 10.9));
  d = min(d, buildingRowSDF(vec3(p.x, p.y, -145.0 - p.z), -14.0, 14.0, 12.0, 73.0, 11.0));
  return d;
}

// Simplified massing for shadows: body up to the eaves plus a small ridge
// cap, leaving the sloped roof surfaces outside the shadow volume.
float rowUnitShadowSDF(vec3 lp, float uc, float halfW, float depth, float seed, float idx) {
  float topY = GROUND_Y + rowUnitHeight(seed, idx);
  vec3 q = vec3(lp.x - uc, lp.y, lp.z);
  // Keep the shadow mass inside the walls so roofs and cornices never
  // shadow themselves; eaves, roofs and chimneys are omitted.
  return sdBox(q - vec3(0.0, (GROUND_Y + topY - 0.30) * 0.5, depth * 0.5),
               vec3(halfW - 0.15, (topY - 0.30 - GROUND_Y) * 0.5, depth * 0.5 - 0.15)) * 0.82;
}

float buildingRowShadowSDF(vec3 lp, float u0, float u1, float depth, float seed, float unitW) {
  vec3 bc = vec3((u0 + u1) * 0.5, GROUND_Y + 11.0, depth * 0.5 - 1.0);
  vec3 bh = vec3((u1 - u0) * 0.5 + 2.0, 12.0, depth * 0.5 + 3.0);
  float bb = sdBox(lp - bc, bh);
  if (bb > 1.5) return bb * 0.8;
  float total = u1 - u0;
  float n = max(floor(total / unitW + 0.5), 1.0);
  float wide = total / n;
  float fi = clamp(floor((lp.x - u0) / wide), 0.0, n - 1.0);
  float uc = u0 + (fi + 0.5) * wide;
  float d = rowUnitShadowSDF(lp, uc, wide * 0.5, depth, seed, fi);
  if (abs(lp.x - uc) > wide * 0.5 - 1.0) {
    if (fi > 0.5) d = min(d, rowUnitShadowSDF(lp, uc - wide, wide * 0.5, depth, seed, fi - 1.0));
    if (fi < n - 0.5) d = min(d, rowUnitShadowSDF(lp, uc + wide, wide * 0.5, depth, seed, fi + 1.0));
  }
  return d * 0.82;
}

float palazziShadowSDF(vec3 p) {
  float d = 1e5;
  d = min(d, buildingRowShadowSDF(vec3(p.z, p.y, p.x - 51.0), -105.0, -31.0, 14.0, 11.0, 10.6));
  d = min(d, buildingRowShadowSDF(vec3(p.z, p.y, -51.0 - p.x), -105.0, -31.0, 14.0, 23.0, 10.4));
  d = min(d, buildingRowShadowSDF(vec3(p.x, p.y, -105.0 - p.z), 4.0, 66.0, 14.0, 37.0, 10.3));
  d = min(d, buildingRowShadowSDF(vec3(p.x, p.y, -105.0 - p.z), -66.0, -4.0, 14.0, 41.0, 10.5));
  d = min(d, buildingRowShadowSDF(vec3(p.z, p.y, p.x - 36.0), -27.0, 58.0, 14.0, 53.0, 10.8));
  d = min(d, buildingRowShadowSDF(vec3(p.z, p.y, -36.0 - p.x), -27.0, 58.0, 14.0, 59.0, 10.7));
  d = min(d, buildingRowShadowSDF(vec3(p.x, p.y, p.z - 58.0), -65.0, 65.0, 14.0, 67.0, 10.9));
  d = min(d, buildingRowShadowSDF(vec3(p.x, p.y, -145.0 - p.z), -14.0, 14.0, 12.0, 73.0, 11.0));
  return d;
}

float fountainSDF(vec3 p) {
  vec2 fq = p.xz - FOUNTAIN_C;
  float fr = length(fq);
  float bb = max(max(fr - 6.7, p.y - 11.4), (GROUND_Y - 0.3) - p.y);
  if (bb > 1.2) return bb * 0.82;
  vec3 lp = vec3(fq.x, p.y, fq.y);
  float d = 1e5;

  // Stepped travertine basin and rim.
  d = min(d, sdCappedCylinderY(lp, 6.15, GROUND_Y - 0.45, GROUND_Y + 0.30));
  float basin = max(sdCappedCylinderY(lp, 5.38, GROUND_Y, GROUND_Y + 1.10),
                    -sdCappedCylinderY(lp, 4.82, GROUND_Y - 0.40, GROUND_Y + 1.50));
  d = min(d, basin);
  d = min(d, sdTorusY(lp - vec3(0.0, GROUND_Y + 1.10, 0.0), vec2(5.10, 0.16)));
  // Still water surface.
  d = min(d, sdCappedCylinderY(lp, FOUNTAIN_INNER_R, GROUND_Y + 0.30, FOUNTAIN_WATER_Y));

  // Central sculpted base (four dolphins supporting the pedestal).
  d = min(d, sdCappedCylinderY(lp, 2.05, GROUND_Y + 0.20, -0.26));
  d = min(d, sdCappedConeY(lp, -0.26, 0.55, 1.55, 1.15));
  d = min(d, sdTorusY(lp - vec3(0.0, 0.52, 0.0), vec2(1.28, 0.16)));
  for (int i = 0; i < 4; i++) {
    float a = float(i) * PI * 0.5 + 0.42;
    float ca = cos(a);
    float sa = sin(a);
    vec3 pA = vec3(ca * 0.86, 0.26, sa * 0.86);
    vec3 pB = vec3(ca * 1.38, 0.44, sa * 1.38);
    vec3 pC = vec3(ca * 1.63, 0.86, sa * 1.63);
    vec3 pD = vec3(ca * 1.40, 1.22, sa * 1.40);
    vec3 pE = vec3(ca * 1.74, 1.28, sa * 1.74);
    float dol = sdCapsule(lp, pA, pB, 0.29);
    dol = min(dol, sdCapsule(lp, pB, pC, 0.32));
    dol = min(dol, sdCapsule(lp, pC, pD, 0.29));
    dol = min(dol, sdCapsule(lp, pD, pE, 0.21));
    // tail fluke near the pedestal and a small dorsal fin.
    vec3 fl = lp - vec3(ca * 0.72, 0.19, sa * 0.72);
    dol = min(dol, sdEllipsoid(fl, vec3(0.30, 0.16, 0.34)));
    vec3 fin = lp - vec3(ca * 1.64, 1.07, sa * 1.64);
    dol = min(dol, sdEllipsoid(fin, vec3(0.13, 0.24, 0.22)));
    d = min(d, dol);
  }
  // Pedestal and cornice.
  d = min(d, sdBox(lp - vec3(0.0, 1.05, 0.0), vec3(1.04, 0.10, 1.04)));
  d = min(d, sdTaperBoxY(lp, vec2(0.94), vec2(0.80), 1.14, 2.86));
  d = min(d, sdBox(lp - vec3(0.0, 3.02, 0.0), vec3(1.04, 0.16, 1.04)));

  // Red-granite obelisk shaft and pyramidion with a small bronze finial.
  d = min(d, sdTaperBoxY(lp, vec2(0.64), vec2(0.46), 3.18, 9.55));
  d = min(d, sdTaperBoxY(lp, vec2(0.50), vec2(0.035), 9.55, 10.42));
  d = min(d, length(lp - vec3(0.0, 10.55, 0.0)) - 0.15);
  return d * 0.87;
}

float cafeSDF(vec3 p) {
  float d = 1e5;
  for (int i = 0; i < N_CAFES; i++) {
    vec4 c = CAFES[i];
    vec2 dxz = p.xz - c.xy;
    float horiz = length(dxz);
    float bb = max(horiz - 2.5, max((GROUND_Y - 0.2) - p.y, p.y - (GROUND_Y + 4.0)));
    if (bb > 1.0) {
      d = min(d, bb);
      continue;
    }
    vec3 lp = vec3(dxz.x, p.y - GROUND_Y, dxz.y);
    float canopy = sdCappedConeY(lp, 2.52, 3.46, 1.95, 0.10);
    float pole = sdCappedCylinderY(lp, 0.065, 0.0, 3.46);
    float table = sdCappedCylinderY(lp, 0.72, 0.74, 0.84);
    float ped = sdCappedCylinderY(lp, 0.36, 0.0, 0.74);
    float chair = 1e5;
    for (int j = 0; j < 3; j++) {
      float a = c.z + float(j) * 2.094 + 0.55;
      vec2 o = vec2(cos(a), sin(a)) * 1.24;
      vec3 cq = lp - vec3(o.x, 0.0, o.y);
      float seat = sdBoxRotY(cq, vec3(0.0, 0.46, 0.0), vec3(0.23, 0.045, 0.23), -a);
      float back = sdBoxRotY(cq, vec3(cos(a) * 0.20, 0.74, sin(a) * 0.20), vec3(0.04, 0.28, 0.22), -a);
      float legs = sdCappedCylinderY(cq, 0.19, 0.0, 0.46);
      chair = min(chair, min(seat, min(back, legs)));
    }
    float set = min(canopy, min(pole, min(table, min(ped, chair))));
    d = min(d, set * 0.86);
  }
  return d;
}

float piazzaEnvSDF(vec3 p) {
  return min(palazziSDF(p), min(fountainSDF(p), cafeSDF(p)));
}

float piazzaEnvShadowSDF(vec3 p) {
  float d = palazziShadowSDF(p);
  d = min(d, fountainSDF(p));
  d = min(d, cafeSDF(p));
  return d;
}

float mapScene(vec3 p) {
  float ground = (p.y - GROUND_Y) * 0.86;
  float bounds = sdBox(p - vec3(0.0, 20.0, -10.0), vec3(43.0, 32.0, 42.0));
  float arch = bounds;
  if (bounds <= 1.0) {
    float d = 1e5;
    float radial = length(p.xz);

  // Interior floor: a solid disc just above the ancient foundation.
  if (p.y < 0.15 && radial < R_IN + 4.2) {
    d = min(d, sdCappedCylinderY(p, R_IN + 4.0, -0.55, 0.0));
  }

  // Rotunda: massive drum + shallow outer dome, hollowed by the room itself.
  float outerDrum = sdCappedCylinderY(p, WALL_OUT, GROUND_Y, SPRING);
  float outerDome = sdEllipsoid(p - DOME_C, vec3(WALL_OUT, DOME_OUTER_APEX - SPRING, WALL_OUT));
  outerDome = max(outerDome, SPRING - p.y);
  float outer = min(outerDrum, outerDome);

  // Cornice bands survive subtraction because they belong to the outer mass.
  outer = min(outer, sdCappedCylinderY(p, WALL_OUT + 0.34, 20.86, 21.48));
  outer = min(outer, sdCappedCylinderY(p, WALL_OUT + 0.27, 12.02, 12.55));
  outer = min(outer, sdCappedCylinderY(p, WALL_OUT + 0.22, -1.30, 0.42));

  // The lead dome is banded by shallow masonry steps. Each collar follows the
  // real ellipsoidal profile, producing the stepped silhouette seen from the
  // piazza rather than a single smooth hemisphere.
  if (p.y > 23.0 && p.y < 41.4) {
    float y0 = 23.55;
    float step = 3.05;
    if (p.y > y0) {
      float ledgeY = y0 + floor((p.y - y0) / step) * step;
      if (ledgeY < 41.0) {
        float ledgeR = outerDomeRadius(ledgeY) + 0.10;
        outer = min(outer, sdCappedCylinderY(p, ledgeR, ledgeY - 0.06, ledgeY + 0.08));
      }
    }
  }

  // Intermediate block: the rectangular vestibule that joins porch and rotunda.
  if (p.z < -18.0 && p.z > -29.5) {
    outer = min(outer, sdBox(p - vec3(0.0, 10.17, -24.05), vec3(15.25, 11.47, 4.17)));
    outer = min(outer, sdBox(p - vec3(0.0, 21.15, -24.15), vec3(15.55, 0.45, 4.15)));
  }

  // Interior void: cylinder, coffered hemisphere and the open oculus.
  float innerCyl = sdCappedCylinderY(p, R_IN, -0.15, SPRING + 0.08);
  float innerDomeRadius = R_IN + cofferMask(p) * 0.46;
  float innerDome = length(p - DOME_C) - innerDomeRadius;
  float interior = min(innerCyl, innerDome);

  float rotor = max(outer, -interior);

  // Oculus aperture.
  float oculus = sdCappedCylinderY(p, OCULUS_R, DOME_APEX - 0.45, DOME_OUTER_APEX + 4.0);
  rotor = max(rotor, -oculus);

  // The great bronze doorway, cut all the way through the thick front wall.
  if (p.z < -19.5 && p.z > -30.0 && p.y < DOOR_H + 0.3 && abs(p.x) < DOOR_HW + 0.5) {
    float doorway = sdBox(p - vec3(0.0, DOOR_H * 0.5, -24.20), vec3(DOOR_HW, DOOR_H * 0.5, 4.25));
    rotor = max(rotor, -doorway);
  }

  // The two porch statue niches are painted in the material pass; this keeps
  // their thin arched relief from tearing the raymarched wall into speckles.

  // Seven great exedrae, four rectangular and three half-domed.
  if (p.y < 12.0 && radial > R_IN - 2.2) {
    for (int i = 0; i < 7; i++) {
      float ang = NICHE_ANGLE[i];
      float dirDot = dot(normalize(p.xz + vec2(0.0001)), vec2(sin(ang), cos(ang)));
      if (dirDot > 0.80) {
        rotor = max(rotor, -nicheCavity(p, i));
      }
    }
  }

  // Blind aedicular recesses articulate the attic storey.
  if (p.y > 13.2 && p.y < 18.9 && radial > R_IN - 0.2) {
    rotor = max(rotor, -atticRecess(p));
  }

  d = min(d, rotor);

  d = min(d, porticoStructure(p));

  // Interior order: cornice rings, aediculae, altar.
  if (p.y < 22.2 && p.y > 0.0 && radial < R_IN + 1.0) {
    d = min(d, sdTorusY(p - vec3(0.0, 11.86, 0.0), vec2(21.49, 0.28)));
    d = min(d, sdTorusY(p - vec3(0.0, 20.88, 0.0), vec2(21.53, 0.33)));
  }

  if (p.y > 0.0 && p.y < 10.5 && radial > 17.0 && radial < R_IN - 0.05) {
    for (int i = 0; i < 7; i++) {
      float ang = NICHE_ANGLE[i];
      float dirDot = dot(normalize(p.xz + vec2(0.0001)), vec2(sin(ang), cos(ang)));
      if (dirDot > 0.77) {
        d = min(d, aedicula(p, i));
      }
    }
  }

  if (p.y > 0.2 && p.y < 20.8 && radial > R_IN - 0.9 && radial < R_IN + 0.4) {
    d = min(d, interiorPilasters(p));
  }

  d = min(d, altar(p));
  if (p.y < 2.2 && radial > R_IN + 0.2) {
    d = min(d, sideAltars(p));
  }

  // The aedicular frames around the porch niches are handled in the material
  // pass together with the painted recess.

  // Door surround and the two monumental bronze leaves, opened inward.
  if (p.z > -28.5 && p.z < -25.4 && p.y < 8.1 && abs(p.x) < 3.4) {
    d = min(d, sdBox(p - vec3(-DOOR_HW - 0.11, 3.75, -27.72), vec3(0.14, 3.92, 0.17)));
    d = min(d, sdBox(p - vec3( DOOR_HW + 0.11, 3.75, -27.72), vec3(0.14, 3.92, 0.17)));
    d = min(d, sdBox(p - vec3(0.0, 7.58, -27.72), vec3(DOOR_HW + 0.26, 0.16, 0.17)));
    d = min(d, sdBox(p - vec3(0.0, 0.09, -26.4), vec3(DOOR_HW, 0.09, 1.3)));

    const float openLeft = 1.22173;
    const float openRight = 1.91986;
    float leftLeaf = sdBoxRotY(
      p,
      vec3(-1.852, 3.76, -26.53),
      vec3(1.07, 3.66, 0.07),
      openLeft
    );
    float rightLeaf = sdBoxRotY(
      p,
      vec3(1.852, 3.76, -26.53),
      vec3(1.07, 3.66, 0.07),
      openRight
    );
    d = min(d, min(leftLeaf, rightLeaf));
  }

    arch = d * 0.88;
  }
  float d = min(ground, arch);
  d = min(d, piazzaEnvSDF(p));
  return d;
}

// -----------------------------------------------------------------------------
// Shadow field
// -----------------------------------------------------------------------------

// Shadow rays use a simplified, watertight massing of the monument. Evaluating
// the highly detailed ornamental field here was both expensive and fragile:
// thin flutes, cornices and capitals could cause divergent penumbrae. The
// primary rays still use the full field.
float mapShadow(vec3 p) {
  float ground = p.y - GROUND_Y;
  float bounds = sdBox(p - vec3(0.0, 20.0, -10.0), vec3(43.0, 32.0, 42.0));
  float arch = min(ground, bounds);
  if (bounds <= 0.8) {
  float outerDrum = sdCappedCylinderY(p, WALL_OUT, GROUND_Y, SPRING);
  float outerDome = sdEllipsoid(p - DOME_C, vec3(WALL_OUT, DOME_OUTER_APEX - SPRING, WALL_OUT));
  outerDome = max(outerDome, SPRING - p.y);
  float outer = min(outerDrum, outerDome);

  if (p.z < -18.0 && p.z > -29.5) {
    outer = min(outer, sdBox(p - vec3(0.0, 10.17, -24.05), vec3(15.25, 11.47, 4.17)));
    outer = min(outer, sdBox(p - vec3(0.0, 21.15, -24.15), vec3(15.55, 0.45, 4.15)));
  }

  float innerCyl = sdCappedCylinderY(p, R_IN, -0.15, SPRING + 0.08);
  float innerDome = length(p - DOME_C) - R_IN;
  float interior = min(innerCyl, innerDome);
  float building = max(outer, -interior);

  building = max(building, -sdCappedCylinderY(p, OCULUS_R, DOME_APEX - 0.45, DOME_OUTER_APEX + 4.0));
  if (p.z < -19.5 && p.z > -30.0 && p.y < DOOR_H + 0.3 && abs(p.x) < DOOR_HW + 0.5) {
    building = max(building, -sdBox(p - vec3(0.0, DOOR_H * 0.5, -24.20), vec3(DOOR_HW, DOOR_H * 0.5, 4.25)));
  }

  float d = min(ground, building);

  if (p.z < -26.4 && p.z > -47.0 && abs(p.x) < 19.0 && p.y < 21.5) {
    // Portico podium and the massive entablature/gable.
    d = min(d, sdBox(p - vec3(0.0, GROUND_Y + 0.65, -34.7), vec3(17.45, 0.65, 7.2)));
    d = min(d, sdBox(p - vec3(0.0, (ENT_Y0 + ENT_Y1) * 0.5, -34.65),
                     vec3(16.9, (ENT_Y1 - ENT_Y0) * 0.5, 6.9)));
    float tri = sdTriangle2D(
      vec2(p.x, p.y - ENT_Y1),
      vec2(-17.15, 0.0),
      vec2( 17.15, 0.0),
      vec2(0.0, PED_TOP - ENT_Y1)
    );
    d = min(d, max(tri, abs(p.z + 34.65) - 6.9));

    // Unfluted columns for clean, stable column shadows. The capitals and bases
    // are represented by slightly wider coaxial cylinders.
    if (p.y < COL_H + 1.0) {
      for (int i = 0; i < 16; i++) {
        vec3 q = p;
        q.x -= PORCH_COLUMNS[i].x;
        q.z -= PORCH_COLUMNS[i].y;
        float shaft = sdCappedCylinderY(q, 0.78, 0.0, COL_H);
        float capital = sdCappedCylinderY(q, 1.10, COL_H - 1.15, COL_H);
        float base = sdCappedCylinderY(q, 1.02, 0.0, 1.0);
        d = min(d, min(shaft, min(capital, base)));
      }
    }
  }

  arch = d * 0.88;
  }
  return min(arch, piazzaEnvShadowSDF(p));
}

// -----------------------------------------------------------------------------
// Space, atmosphere, materials
// -----------------------------------------------------------------------------

vec3 skyColor(vec3 rd) {
  float up = clamp(rd.y, 0.0, 1.0);
  vec3 col = mix(uSkyHorizon, uSkyZenith, pow(up, 0.50));

  // Warm afternoon haze pooling along the horizon.
  float horizon = 1.0 - smoothstep(0.0, 0.22, up);
  vec3 warm = mix(uSkyHorizon, vec3(0.98, 0.76, 0.52), 0.42);
  col = mix(col, warm, horizon * 0.50);

  float sunAmount = max(dot(rd, uSunDir), 0.0);
  col += uSunColor * pow(sunAmount, 6.0) * 0.10;
  col += uSunColor * pow(sunAmount, 42.0) * 0.26;
  col += uSunColor * pow(sunAmount, 600.0) * 2.2;
  col += uSunColor * pow(sunAmount, 2600.0) * 10.0;

  // Layered fair-weather clouds: soft bases and warm sunlit edges.
  if (rd.y > 0.015) {
    vec2 skyUv = rd.xz / (rd.y + 0.20);
    float base = fbm(vec3(skyUv * 1.45, 2.7), 4);
    float detail = fbm(vec3(skyUv * 3.9 + 2.4, 7.3), 3);
    float dens = base + detail * 0.26 - 0.02;
    float cloud = smoothstep(0.54, 0.68, dens) * smoothstep(0.02, 0.15, rd.y);
    if (cloud > 0.002) {
      vec2 sunUv = normalize(uSunDir.xz + vec2(1e-4)) * 0.11;
      float litSample = fbm(vec3((skyUv + sunUv) * 1.45, 2.7), 3);
      float lit = clamp(0.55 + (base - litSample) * 4.2, 0.10, 1.0);
      vec3 cShadow = mix(uSkyZenith * 1.12, vec3(0.52, 0.49, 0.50), 0.68);
      vec3 cLit = uSunColor * 0.90 + vec3(0.30, 0.20, 0.12);
      vec3 ccol = mix(cShadow, cLit, lit);
      ccol = mix(ccol, warm, 0.22 * (1.0 - up));
      col = mix(col, ccol, cloud * 0.78);
    }
  }

  // Far rooftops and the Alban hills dissolved in afternoon haze.
  if (rd.y > -0.01 && rd.y < 0.16) {
    float az = atan(rd.z, rd.x);
    float roofLine = 0.022 + 0.011 * sin(az * 3.1 + 0.4) + 0.007 * sin(az * 8.3 + 1.7)
                   + 0.005 * sin(az * 17.0 + 0.2) + 0.006 * vnoise(vec3(az * 2.2, 3.7, 0.0));
    roofLine *= 0.60 + 0.40 * smoothstep(-0.8, 0.8, cos(az - 2.4));
    float mask = smoothstep(roofLine, roofLine + 0.007, rd.y);
    vec3 farCity = mix(warm * 0.84, vec3(0.43, 0.44, 0.47), 0.40);
    col = mix(farCity, col, mask);
  }
  return col;
}

float cofferPanel(vec3 p) {
  return cofferMask(p);
}

vec3 floorMarble(vec3 p) {
  vec2 q = p.xz;
  float r = length(q);
  float angle = atan(q.y, q.x);
  float a01 = angle / TAU + 0.5;

  vec3 cream = vec3(0.435, 0.365, 0.275);
  vec3 creamLight = vec3(0.575, 0.490, 0.375);
  vec3 color = cream;

  float ringA = abs(r - 3.25);
  float ringB = abs(r - 7.65);
  float ringC = abs(r - 12.75);
  float ringD = abs(r - 18.15);
  float rings = min(min(ringA, ringB), min(ringC, ringD));

  color = mix(color, creamLight, 0.22);

  float sector = floor(a01 * 16.0);
  float band = floor(r / 4.1);
  float h = hash12(vec2(floor(sector * 0.5), band));

  vec3 panelColor = cream;
  if (h > 0.92) panelColor = vec3(0.195, 0.055, 0.043);
  else if (h > 0.83) panelColor = vec3(0.058, 0.088, 0.064);
  else if (h > 0.77) panelColor = vec3(0.320, 0.205, 0.070);
  else if (h > 0.72) panelColor = mix(cream, vec3(0.25, 0.20, 0.195), 0.60);

  float sectorEdge = abs(fract(a01 * 16.0) - 0.5) * 2.0;
  float panel = 1.0 - smoothstep(0.78, 0.93, sectorEdge);
  color = mix(color, panelColor, panel * 0.80);

  // concentric bands of red and green porphyry
  color = mix(color, vec3(0.20, 0.095, 0.080), smoothstep(0.15, 0.0, abs(r - 4.95)) * 0.86);
  color = mix(color, vec3(0.46, 0.39, 0.28), smoothstep(0.075, 0.0, abs(r - 5.27)) * 0.8);
  color = mix(color, vec3(0.075, 0.115, 0.085), smoothstep(0.11, 0.0, abs(r - 11.2)) * 0.8);
  color = mix(color, vec3(0.50, 0.42, 0.31), smoothstep(0.085, 0.0, abs(r - 11.56)) * 0.74);
  color = mix(color, vec3(0.18, 0.125, 0.095), smoothstep(0.11, 0.0, abs(r - 17.35)) * 0.72);
  color = mix(color, vec3(0.46, 0.38, 0.28), smoothstep(0.09, 0.0, abs(r - 17.68)) * 0.6);

  // central porphyry rosette and giallo eye
  color = mix(color, vec3(0.180, 0.056, 0.045), smoothstep(3.05, 2.90, r) * 0.9);
  float rosette = smoothstep(0.10, 0.0, abs(r - 1.55));
  color = mix(color, vec3(0.34, 0.225, 0.080), rosette * 0.8);
  float innerEye = smoothstep(0.42, 0.25, r);
  color = mix(color, vec3(0.16, 0.048, 0.040), innerEye * 0.55);

  // grout and radial seams
  float grout = 1.0 - smoothstep(0.015, 0.050, rings);
  color *= 1.0 - grout * 0.42;
  color *= 1.0 - smoothstep(0.90, 0.985, sectorEdge) * 0.34;
  float goldThread = smoothstep(0.035, 0.0, abs(r - 5.48)) + smoothstep(0.035, 0.0, abs(r - 11.80));
  color = mix(color, vec3(0.40, 0.28, 0.12), min(goldThread, 1.0) * 0.5);

  float veins = fbm(vec3(q * 2.0, 1.0), 3);
  color = mix(color, color * 0.78 + vec3(0.055), smoothstep(0.54, 0.74, veins) * 0.36);
  color *= 0.92;
  return color;
}

vec3 wallMarble(vec3 p) {
  float y = p.y;
  float r = length(p.xz);
  float a = atan(p.z, p.x) / TAU + 0.5;
  float sectors = 28.0;
  float cell = floor(a * sectors);
  float edgeA = abs(fract(a * sectors) - 0.5) * 2.0;

  vec3 cream = vec3(0.520, 0.445, 0.335);
  vec3 warm = vec3(0.610, 0.505, 0.365);
  vec3 color = cream;

  if (y < 0.32) {
    color = vec3(0.155, 0.125, 0.105);
  } else if (y < 1.45) {
    color = mix(vec3(0.245, 0.205, 0.170), vec3(0.39, 0.32, 0.25), fbm(p * 1.7, 3));
    float grain = smoothstep(0.64, 0.80, fbm(p * 4.0 + 2.0, 2));
    color = mix(color, vec3(0.50, 0.41, 0.30), grain * 0.28);
  } else if (y < 11.9) {
    float row = floor((y - 1.45) / 2.70);
    float pair = floor(cell * 0.5);
    float h = hash12(vec2(pair, row));
    vec3 panel = cream;
    if (h > 0.84) panel = vec3(0.195, 0.058, 0.045);
    else if (h > 0.72) panel = vec3(0.060, 0.094, 0.070);
    else if (h > 0.63) panel = vec3(0.345, 0.222, 0.076);
    else panel = mix(cream, vec3(0.27, 0.23, 0.22), 0.35);

    // Exedra interiors have a quieter, slightly warmer marble.
    if (r > R_IN + 0.22) {
      float nicheH = hash12(vec2(floor(a * 14.0), 11.0));
      panel = mix(vec3(0.33, 0.275, 0.215), panel, 0.38);
      if (nicheH > 0.72) panel = mix(panel, vec3(0.18, 0.06, 0.05), 0.4);
    }

    float rowEdge = abs(fract((y - 1.45) / 2.70) - 0.5) * 2.0;
    float panelMask = (1.0 - smoothstep(0.70, 0.88, edgeA)) * (1.0 - smoothstep(0.77, 0.92, rowEdge));
    color = mix(warm, panel, panelMask * 0.94);

    // pale stone frame, then a fine dark reveal
    float frame = max(smoothstep(0.72, 0.90, edgeA), smoothstep(0.80, 0.92, rowEdge));
    color = mix(color, vec3(0.56, 0.49, 0.39), frame * 0.58);
    float seam = max(smoothstep(0.975, 1.0, edgeA), smoothstep(0.965, 1.0, rowEdge));
    color *= 1.0 - seam * 0.34;

    // book-matched veins
    float vein = smoothstep(0.55, 0.74, fbm(p * vec3(2.7, 1.1, 2.7) + vec3(pair * 1.3, 0.0, 0.0), 3));
    color = mix(color, color * 1.22 + vec3(0.045, 0.035, 0.025), vein * 0.26);

    // gilded string courses
    float goldLine = smoothstep(0.052, 0.0, abs(y - 3.05)) +
                     smoothstep(0.052, 0.0, abs(y - 8.30)) +
                     smoothstep(0.065, 0.0, abs(y - 11.28));
    color = mix(color, vec3(0.39, 0.255, 0.095), min(goldLine, 1.0) * 0.72);
    color = mix(color, vec3(0.22, 0.17, 0.13), smoothstep(0.05, 0.0, abs(y - 1.48)) * 0.55);
  } else {
    // attic: cream stucco with framed blind panels
    color = mix(vec3(0.50, 0.445, 0.355), vec3(0.61, 0.54, 0.435), fbm(p * 1.2, 3));
    float edge = smoothstep(0.84, 0.94, edgeA);
    float band = smoothstep(0.085, 0.0, abs(y - 13.15)) + smoothstep(0.10, 0.0, abs(y - 19.95));
    color = mix(color, vec3(0.43, 0.37, 0.285), edge * 0.4 + min(band, 1.0) * 0.38);

    // deep blind windows at the seven principal axes
    if (y > 13.35 && y < 18.42 && r > R_IN + 0.035) {
      float recessNoise = fbm(p * 2.1, 3);
      color = mix(vec3(0.20, 0.175, 0.145), vec3(0.30, 0.25, 0.20), recessNoise);
      float windowEdge = smoothstep(0.07, 0.0, abs(r - (R_IN + 0.36)));
      color = mix(color, vec3(0.48, 0.40, 0.30), windowEdge * 0.26);
    }
  }

  color = mix(color, color * 0.70 + vec3(0.045), smoothstep(0.55, 0.78, fbm(p * 2.4, 3)) * 0.35);
  return color;
}

vec3 brickColor(vec3 p) {
  float angle = atan(p.z, p.x);
  float u = angle * WALL_OUT;
  float v = p.y;
  float rowH = 0.38;
  float colW = 0.76;
  float row = floor(v / rowH);
  float uu = u / colW + mod(row, 2.0) * 0.5;
  vec2 brickCoord = vec2(uu, v / rowH);
  vec2 f = fract(brickCoord);
  // At grazing angles the courses collapse to a few pixels; fade the joint and
  // per-brick contrast instead of letting them sparkle.
  vec2 brickFw = fwidth(brickCoord);
  float brickAA = 1.0 - smoothstep(0.25, 0.60, max(brickFw.x, brickFw.y));
  float mortar = 1.0 - smoothstep(0.025, 0.075, min(f.x, f.y) * 1.8);
  mortar *= brickAA;
  float h = mix(0.5, hash12(vec2(floor(uu), row)), brickAA);
  vec3 brick = mix(vec3(0.30, 0.205, 0.135), vec3(0.46, 0.325, 0.215), h);

  // Much of the antique facing has weathered to a continuous, warm patina.
  vec3 plaster = mix(vec3(0.34, 0.26, 0.19), vec3(0.50, 0.40, 0.29), fbm(p * 0.8, 4));
  brick = mix(plaster, brick, 0.35 + 0.25 * smoothstep(0.45, 0.7, fbm(p * 0.34 + 8.0, 3)));
  brick = mix(brick, vec3(0.56, 0.47, 0.35), mortar * 0.32);

  // Faint broad courses and shallow blind arcading.
  float course = 1.0 - smoothstep(0.02, 0.07, abs(fract(v / 2.9) - 0.5));
  brick *= 1.0 - course * 0.05 * brickAA;

  float archAngle = abs(fract((angle / TAU + 0.5) * 8.0) - 0.5) * 2.0;
  float arch = smoothstep(0.08, 0.0, abs(v - (10.2 - archAngle * 7.2)));
  brick *= 1.0 - smoothstep(0.0, 0.12, arch) * 0.04 * brickAA;

  // Vertical rain streaks.
  float streak = smoothstep(0.54, 0.76, fbm(vec3(angle * 9.0, v * 0.12, 0.0), 4));
  brick *= 1.0 - streak * 0.14;
  return brick;
}

float sideAltarMaterial(vec3 p) {
  if (p.y < 0.08 || p.y > 1.95) return 0.0;
  float radial = length(p.xz);
  if (radial < R_IN + 0.1) return 0.0;
  float a = atan(p.x, p.z);
  for (int i = 1; i < 7; i++) {
    float ang = NICHE_ANGLE[i];
    float delta = atan(sin(a - ang), cos(a - ang));
    if (abs(delta) > 0.12) continue;
    float ca = cos(ang);
    float sa = sin(ang);
    float tangent = p.x * ca - p.z * sa;
    float r = p.x * sa + p.z * ca;
    float centerR = R_IN + (NICHE_SEMI[i] > 0.5 ? 1.25 : 0.82);
    if (abs(tangent) < 0.80 && abs(r - centerR) < 0.50) {
      bool gold = (abs(tangent) < 0.045 && p.y > 1.05 && p.y < 1.80) ||
                  (abs(tangent) < 0.25 && abs(p.y - 1.56) < 0.06) ||
                  (abs(abs(tangent) - 0.46) < 0.055 && p.y > 0.98 && p.y < 1.42);
      return gold ? 2.0 : 1.0;
    }
  }
  return 0.0;
}

vec3 leadColor(vec3 p) {
  float angle = atan(p.z, p.x) / TAU + 0.5;
  float seams = smoothstep(0.475, 0.5, abs(fract(angle * 28.0) - 0.5));
  float patina = fbm(vec3(p.xz * 0.23, p.y * 0.14), 4);
  vec3 lead = mix(vec3(0.145, 0.155, 0.145), vec3(0.29, 0.30, 0.27), patina);
  lead = mix(lead, vec3(0.12, 0.14, 0.13), seams * 0.42);
  lead = mix(lead, vec3(0.25, 0.25, 0.22), smoothstep(0.6, 0.8, fbm(p * 0.55 + 5.0, 3)) * 0.25);
  return lead;
}

vec3 stoneColor(vec3 p) {
  float n = fbm(vec3(p.xz * 1.4, p.y * 0.8), 4);
  vec3 c = mix(vec3(0.455, 0.425, 0.365), vec3(0.65, 0.595, 0.505), n);
  c *= 0.92 + 0.12 * fbm(p * 6.0, 2);

  // Travertine bedding and the small solution pits characteristic of the stone.
  float bedding = 0.5 + 0.5 * sin(p.y * 11.0 + fbm(p * 1.2, 2) * 3.6);
  c *= 0.95 + bedding * 0.06;
  float pore = smoothstep(0.77, 0.89, vnoise(p * 42.0 + 7.0));
  c = mix(c, c * 0.42 + vec3(0.015), pore * 0.32);

  float blocks = 1.0 - smoothstep(0.02, 0.07, abs(fract(p.y / 0.92) - 0.5));
  c *= 1.0 - blocks * 0.08;
  return c;
}

vec3 graniteColor(vec3 p) {
  float broad = fbm(p * 4.0, 3);
  float grain = fbm(p * 25.0, 3);
  float crystals = fbm(p * 58.0, 2);
  float sparkle = hash12(floor(p.xz * 90.0 + p.y * 37.0));
  vec3 c = mix(vec3(0.155, 0.155, 0.150), vec3(0.285, 0.280, 0.267), broad * 0.65 + 0.2);
  c = mix(c, vec3(0.105, 0.108, 0.106), smoothstep(0.54, 0.78, grain) * 0.46);
  c += vec3(0.10, 0.094, 0.078) * smoothstep(0.68, 0.93, crystals) * 0.58;
  c += vec3(0.12, 0.115, 0.10) * smoothstep(0.92, 0.985, sparkle) * 0.5;
  float weathered = smoothstep(0.56, 0.82, fbm(vec3(p.x * 1.7, p.y * 0.18, p.z * 1.7), 4));
  c = mix(c, c * 0.68, weathered * 0.24);
  return c;
}

vec3 plasterColor(vec3 p) {
  float n = fbm(p * 1.1, 4);
  vec3 c = mix(vec3(0.55, 0.51, 0.43), vec3(0.71, 0.66, 0.55), n);
  c *= 1.0 - smoothstep(0.56, 0.82, fbm(p * 0.42 + 3.0, 3)) * 0.15;
  return c;
}

bool porchColumnAt(vec3 p, out vec2 center) {
  center = vec2(0.0);
  if (p.z > -26.8 || p.z < -42.2 || p.y > 14.4 || p.y < 0.0) return false;
  float best = 1e5;
  for (int i = 0; i < 16; i++) {
    float d = length(p.xz - PORCH_COLUMNS[i]);
    if (d < best) {
      best = d;
      center = PORCH_COLUMNS[i];
    }
  }
  return best < 1.18;
}

bool nearPorchColumn(vec3 p) {
  vec2 center;
  return porchColumnAt(p, center);
}

bool nearAedicula(vec3 p) {
  float r = length(p.xz);
  if (p.y < 0.25 || p.y > 10.7 || r < R_IN - 1.35 || r > R_IN - 0.02) return false;
  float a = atan(p.x, p.z);
  for (int i = 0; i < 7; i++) {
    float d = abs(atan(sin(a - NICHE_ANGLE[i]), cos(a - NICHE_ANGLE[i])));
    if (d < (NICHE_HALF[i] + 1.5) / R_IN) return true;
  }
  return false;
}

bool nearInteriorPilaster(vec3 p) {
  float r = length(p.xz);
  if (p.y < 0.2 || p.y > 20.8 || r < R_IN - 0.72 || r > R_IN - 0.025) return false;
  float a = atan(p.x, p.z);
  for (int i = 0; i < 8; i++) {
    float ang = PI * 0.125 + float(i) * PI * 0.25;
    float d = abs(atan(sin(a - ang), cos(a - ang)));
    if (d < 0.062) return true;
  }
  return false;
}

bool insideInterior(vec3 p, vec3 n) {
  float r = length(p.xz);
  if (p.y < 0.30 && n.y > 0.55 && r < R_IN + 4.2) return true;
  if (p.y < 12.2 && r < R_IN + 4.45) {
    float nRadial = dot(n.xz, p.xz / max(r, 0.001));
    if (nRadial < 0.28) return true;
  }
  if (p.y >= 12.2 && p.y < DOME_APEX + 0.7 && r < R_IN + 0.8) {
    float nRadial = dot(n.xz, p.xz / max(r, 0.001));
    // The dome cap turns almost vertical in normal; do not mistake the outer
    // lead roof for the inward-facing plaster of the interior.
    if (nRadial < -0.04 || n.y < -0.14) return true;
  }
  return false;
}

// -----------------------------------------------------------------------------
// Piazza environment materials
// -----------------------------------------------------------------------------
vec3 envStuccoColor(float h) {
  if (h < 0.17) return vec3(0.300, 0.166, 0.060); // Roman ochre
  if (h < 0.33) return vec3(0.205, 0.090, 0.040); // burnt sienna
  if (h < 0.51) return vec3(0.385, 0.315, 0.205); // warm cream
  if (h < 0.67) return vec3(0.295, 0.145, 0.098); // dusty rose
  if (h < 0.84) return vec3(0.360, 0.225, 0.075); // pale amber
  return vec3(0.235, 0.205, 0.130);               // muted grey-olive
}

vec3 envShutterColor(float h) {
  if (h < 0.38) return vec3(0.105, 0.155, 0.098);
  if (h < 0.70) return vec3(0.180, 0.118, 0.068);
  return vec3(0.170, 0.198, 0.160);
}

bool fountainMaterial(vec3 p, vec3 n, out vec3 albedo, out float roughness, out float metalness) {
  albedo = vec3(0.4);
  roughness = 0.8;
  metalness = 0.0;
  vec2 fq = p.xz - FOUNTAIN_C;
  float fr = length(fq);
  if (fr > 7.1 || p.y < GROUND_Y + 0.02 || p.y > 11.4) return false;
  float y = p.y;

  // Still water of the basin.
  if (abs(y - FOUNTAIN_WATER_Y) < 0.085 && fr < FOUNTAIN_INNER_R - 0.01) {
    albedo = vec3(0.018, 0.042, 0.040);
    roughness = 0.055;
    metalness = 0.0;
    return true;
  }
  // Small gilded bronze finial on the pyramidion.
  if (y > 10.38) {
    albedo = mix(vec3(0.32, 0.24, 0.09), vec3(0.46, 0.35, 0.13), fbm(p * 4.0, 2));
    roughness = 0.34;
    metalness = 0.70;
    return true;
  }
  // Red-granite obelisk shaft with weathered carving bands.
  if (y > 3.12 && fr < 1.08) {
    vec3 c = mix(vec3(0.150, 0.068, 0.052), vec3(0.285, 0.145, 0.105), fbm(p * 1.3, 3));
    c = mix(c, vec3(0.105, 0.058, 0.046), smoothstep(0.58, 0.84, fbm(vec3(p.x * 2.2, p.y * 0.32, p.z * 2.2), 3)) * 0.45);
    float gu = abs(n.x) > abs(n.z) ? fq.y : fq.x;
    float rowId = floor(y / 0.52);
    float cellU = fract(gu * 4.4 + rowId * 0.37);
    float mark = smoothstep(0.36, 0.50, vnoise(vec3(cellU * 7.0, fract(y / 0.52) * 4.0 + rowId, 2.0)));
    float glyphZone = smoothstep(3.55, 3.75, y) * smoothstep(9.35, 9.15, y) * smoothstep(0.86, 0.72, abs(gu));
    c = mix(c, c * 0.55, mark * glyphZone * 0.65);
    albedo = c;
    roughness = 0.48;
    return true;
  }
  // Pedestal block, cornice and mouldings.
  if (y > 1.02 && fr < 1.38) {
    vec3 stone = mix(vec3(0.335, 0.305, 0.245), vec3(0.490, 0.445, 0.350), fbm(p * 1.8, 3));
    if (abs(y - 1.04) < 0.09 || abs(y - 3.03) < 0.07) stone *= 0.80;
    float panel = smoothstep(0.55, 0.42, abs(y - 2.05));
    stone = mix(stone, stone * 0.90, panel * 0.35);
    albedo = stone;
    roughness = 0.72;
    return true;
  }
  // Travertine basin, rim, steps, dolphins and plinth: algae and wet stone.
  vec3 st = mix(vec3(0.300, 0.272, 0.215), vec3(0.470, 0.425, 0.335), fbm(p * 1.45 + 2.0, 3));
  float damp = smoothstep(GROUND_Y + 1.65, FOUNTAIN_WATER_Y, y);
  st = mix(st, vec3(0.110, 0.125, 0.080), damp * 0.62);
  st *= 0.84 + 0.24 * fbm(vec3(p.x * 3.0, p.y * 0.7, p.z * 3.0), 3);
  float joint = smoothstep(0.94, 0.995, abs(fract(atan(fq.y, fq.x) * 4.5) - 0.5) * 2.0);
  float rimTop = smoothstep(0.08, 0.0, abs(y - (GROUND_Y + 1.10)));
  st *= 1.0 - rimTop * joint * 0.24;
  albedo = st;
  roughness = mix(0.86, 0.44, damp);
  return true;
}

bool cafeMaterial(vec3 p, vec3 n, out vec3 albedo, out float roughness, out float metalness) {
  albedo = vec3(0.4);
  roughness = 0.7;
  metalness = 0.0;
  if (p.y < GROUND_Y + 0.04) return false;
  for (int i = 0; i < N_CAFES; i++) {
    vec4 c = CAFES[i];
    vec2 dxz = p.xz - c.xy;
    float r = length(dxz);
    if (r > 2.3) continue;
    float ly = p.y - GROUND_Y;
    if (ly > 3.75) continue;
    if (r < 0.22 && ly > 0.84) {
      albedo = vec3(0.060, 0.058, 0.060);
      roughness = 0.42;
      metalness = 0.55;
      return true;
    }
    if (ly > 2.44) {
      vec2 dir = vec2(cos(c.z), sin(c.z));
      float s = dot(dxz, dir) / 0.31;
      float stripe = step(0.5, fract(s));
      vec3 cA;
      vec3 cB;
      if (c.w < 0.5) { cA = vec3(0.575, 0.525, 0.405); cB = vec3(0.345, 0.215, 0.100); }
      else if (c.w < 1.5) { cA = vec3(0.520, 0.500, 0.400); cB = vec3(0.205, 0.280, 0.170); }
      else { cA = vec3(0.555, 0.495, 0.400); cB = vec3(0.345, 0.125, 0.100); }
      albedo = mix(cA, cB, stripe) * (0.86 + 0.20 * fbm(p * 2.6, 2));
      roughness = 0.82;
      return true;
    }
    if (r < 0.88 && ly > 0.70) {
      albedo = mix(vec3(0.52, 0.49, 0.42), vec3(0.71, 0.66, 0.56), fbm(p * 4.0, 2));
      roughness = 0.32;
      return true;
    }
    if (r < 0.5 && ly < 0.74) {
      albedo = vec3(0.060, 0.058, 0.060);
      roughness = 0.46;
      metalness = 0.55;
      return true;
    }
    albedo = mix(vec3(0.075, 0.062, 0.052), vec3(0.165, 0.112, 0.070), fbm(p * 3.0, 2));
    roughness = 0.62;
    metalness = 0.22;
    return true;
  }
  return false;
}

bool buildingRowMaterial(vec3 lp, float u0, float u1, float depth, float seed, float unitW, vec3 n, out vec3 albedo, out float roughness, out float metalness) {
  albedo = vec3(0.4);
  roughness = 0.8;
  metalness = 0.0;
  if (lp.z < -0.64 || lp.z > depth + 0.76 || lp.y < GROUND_Y + 0.04 || lp.y > GROUND_Y + 24.6) return false;
  if (lp.x < u0 - 0.6 || lp.x > u1 + 0.6) return false;
  float total = u1 - u0;
  float nU = max(floor(total / unitW + 0.5), 1.0);
  float wide = total / nU;
  float fi = clamp(floor((lp.x - u0) / wide), 0.0, nU - 1.0);
  float uc = u0 + (fi + 0.5) * wide;
  float halfW = wide * 0.5;
  float lx = lp.x - uc;
  float w = lp.z;
  float topY = GROUND_Y + rowUnitHeight(seed, fi);
  if (lp.y > topY + 6.2) return false;
  float yRel = lp.y - GROUND_Y;
  float unitRnd = hash12(vec2(seed * 1.91 + 0.7, fi * 4.73 + 2.2));
  float colW = wide / 3.0;

  // Chimney stacks and caps above the roof.
  float chA = rowUnitChimney(seed, fi);
  float chU = (chA - 0.5) * halfW * 1.15;
  float chW = depth * mix(0.34, 0.68, chA);
  if (abs(lx - chU) < 0.62 && abs(w - chW) < 0.56 && lp.y > topY + 2.10) {
    vec3 cc = mix(vec3(0.27, 0.150, 0.085), vec3(0.43, 0.255, 0.160), fbm(lp * 1.9, 2));
    if (lp.y > topY + 4.48) cc *= 0.76;
    albedo = cc * (0.86 + 0.18 * fbm(lp * 3.2, 2));
    roughness = 0.86;
    return true;
  }

  // Roof zone: terracotta pantiles, eaves and cornice.
  if (lp.y > topY + 0.30) {
    if (lp.y < topY + 0.58 && w < 0.25) {
      vec3 cor = mix(vec3(0.31, 0.275, 0.215), vec3(0.47, 0.42, 0.325), fbm(lp * 1.6, 2));
      cor *= 0.86 + 0.12 * smoothstep(topY + 0.32, topY + 0.54, lp.y);
      albedo = cor;
      roughness = 0.78;
      return true;
    }
    float tone = hash12(vec2(floor((lx + 40.0) / 0.64), floor(w / 1.25) + seed * 3.0 + fi * 17.0));
    vec3 tc = mix(vec3(0.225, 0.086, 0.040), vec3(0.430, 0.188, 0.078), tone);
    float ribs = 0.5 + 0.5 * cos((lx + 40.0) * 10.2);
    tc *= 0.85 + 0.17 * ribs;
    float courses = smoothstep(0.84, 1.0, fract(w / 1.35 + 0.25));
    tc *= 1.0 - courses * 0.16;
    float moss = smoothstep(0.60, 0.82, fbm(vec3(lx * 0.5, 1.5, w * 0.5) + seed, 3));
    tc = mix(tc, vec3(0.215, 0.215, 0.145), moss * 0.22);
    tc *= 0.82 + 0.26 * fbm(lp * 1.3, 2);
    albedo = tc;
    roughness = 0.86;
    return true;
  }

  // Eave cornice band just under the roof.
  if (lp.y > topY - 0.62) {
    float dent = 0.5 + 0.5 * cos(lx * 15.0);
    vec3 corn = mix(vec3(0.30, 0.265, 0.205), vec3(0.46, 0.405, 0.310), dent * 0.45 + 0.30 * fbm(lp * 2.0, 2));
    if (lp.y < topY - 0.42) corn *= 0.80;
    albedo = corn;
    roughness = 0.78;
    return true;
  }

  // Stucco palette with weathering.
  vec3 base = envStuccoColor(unitRnd);
  float broad = fbm(vec3(lp.x * 0.50, lp.y * 0.36, seed + 1.7), 3);
  base *= 0.82 + 0.28 * broad;
  float streak = fbm(vec3(lp.x * 1.9, lp.y * 0.17, seed + 7.3), 4);
  base = mix(base, base * vec3(0.77, 0.75, 0.71), smoothstep(0.54, 0.80, streak) * 0.34);
  float wearPatch = smoothstep(0.67, 0.84, fbm(vec3(lp.x * 0.65, lp.y * 0.65, seed + 11.0), 3));
  base = mix(base, vec3(0.29, 0.235, 0.175) * (0.8 + 0.3 * broad), wearPatch * 0.28);
  base *= mix(0.60, 1.0, smoothstep(0.0, 3.4, yRel));

  // Exposed party walls at the row ends: plain weathered stucco.
  if (abs(lp.x - u0) < 0.14 || abs(lp.x - u1) < 0.14) {
    vec3 sw = base * (0.88 + 0.14 * broad);
    sw *= 0.82 + 0.28 * fbm(vec3(lp.z * 0.8, lp.y * 0.5, seed + 3.0), 3);
    float damp2 = smoothstep(2.6, 0.0, yRel);
    sw = mix(sw, sw * vec3(0.70, 0.68, 0.62), damp2 * 0.35);
    albedo = sw;
    roughness = 0.84;
    return true;
  }

  // ---------------- Ground floor ----------------
  if (yRel < 3.98) {
    float cu = (lx + halfW) / colW;
    float ccl = clamp(cu, 0.0, 2.999);
    float colIdx = floor(ccl);
    float colC = (colIdx + 0.5) * colW - halfW;
    float du = lx - colC;
    bool centerCol = abs(colIdx - 1.0) < 0.5;
    vec3 gcol = base;

    // Some palazzi have a rusticated travertine ground storey.
    if (unitRnd < 0.44) {
      vec2 bs = vec2(lx + 40.0, yRel);
      float row = floor(bs.y / 0.50);
      bs.x += 0.55 * mod(row, 2.0);
      vec2 cell = floor(bs / vec2(1.12, 0.50));
      vec2 f2 = fract(bs / vec2(1.12, 0.50));
      float aa = 1.0 - smoothstep(0.25, 0.6, max(fwidth(cell.x), fwidth(cell.y)));
      vec3 stn = mix(vec3(0.285, 0.255, 0.200), vec3(0.455, 0.410, 0.328), mix(0.5, hash12(cell + 3.1), aa));
      stn *= 0.86 + 0.20 * fbm(vec3(lx * 1.3, yRel * 1.1, seed + 2.0), 3);
      float jx = smoothstep(0.01, 0.055, min(f2.x, 1.0 - f2.x));
      float jy = smoothstep(0.015, 0.075, min(f2.y, 1.0 - f2.y));
      stn *= mix(1.0, 0.66 + 0.34 * (jx * jy), mix(0.55, 1.0, aa));
      gcol = mix(gcol, stn, 0.92);
    }
    // Travertine plinth at pavement level.
    if (yRel < 0.72) {
      vec3 pl = mix(vec3(0.27, 0.24, 0.19), vec3(0.42, 0.375, 0.295), fbm(lp * 2.0, 2));
      pl *= 0.82 + 0.18 * smoothstep(0.0, 0.25, yRel);
      gcol = pl;
    }

    if (centerCol) {
      // Arched portone with a marble surround and panelled timber doors.
      float dw = 1.06;
      float springY = 2.42;
      float doorD = (yRel < springY) ? abs(du) - dw : length(vec2(du, yRel - springY)) - dw;
      float frame = smoothstep(0.0, 0.05, doorD) * (1.0 - smoothstep(0.20, 0.27, doorD));
      if (doorD < 0.0) {
        if (yRel < 0.16) {
          albedo = mix(vec3(0.34, 0.305, 0.245), vec3(0.48, 0.43, 0.34), fbm(lp * 3.0, 2));
          roughness = 0.66;
          return true;
        }
        vec3 wood = mix(vec3(0.105, 0.058, 0.032), vec3(0.205, 0.118, 0.060), fbm(lp * 3.2, 3));
        float planks = 0.5 + 0.5 * cos(lx * 26.0);
        wood *= 0.86 + 0.16 * planks;
        float split = smoothstep(0.035, 0.0, abs(du));
        float panelRows = smoothstep(0.045, 0.0, abs(fract(yRel / 0.82 + 0.15) - 0.5));
        wood *= 1.0 - max(split, panelRows * 0.8) * 0.55;
        albedo = wood;
        roughness = 0.60;
        return true;
      }
      if (frame > 0.35) {
        vec3 fr = mix(vec3(0.34, 0.305, 0.245), vec3(0.49, 0.435, 0.345), fbm(lp * 2.4, 2));
        albedo = fr;
        roughness = 0.70;
        return true;
      }
    } else {
      // Shop front: framed window, dark interior and a striped awning band.
      float sD = sdBox2(vec2(du, yRel - 2.02), vec2(0.98, 0.96));
      float sFrame = smoothstep(0.0, 0.05, sD) * (1.0 - smoothstep(0.15, 0.22, sD));
      if (sD < 0.0) {
        vec3 shop = mix(vec3(0.024, 0.030, 0.038), vec3(0.135, 0.085, 0.042), smoothstep(2.75, 1.25, yRel) * 0.70);
        shop += vec3(0.085, 0.052, 0.022) * smoothstep(0.58, 0.88, vnoise(vec3(lx * 3.1, yRel * 5.2, seed)));
        albedo = shop;
        roughness = 0.17;
        metalness = 0.0;
        return true;
      }
      if (sFrame > 0.35) {
        albedo = mix(vec3(0.14, 0.095, 0.060), vec3(0.28, 0.21, 0.135), fbm(lp * 2.2, 2));
        roughness = 0.62;
        return true;
      }
    }

    // Striped awning band painted over some shopfronts.
    float awnHash = hash12(vec2(seed * 2.7 + 1.1, fi * 6.1 + 3.3));
    float awnMask = step(0.24, awnHash);
    float awnY = smoothstep(3.06, 3.14, yRel) * smoothstep(3.66, 3.56, yRel);
    float awnU = smoothstep(1.34, 1.20, abs(du));
    if (awnMask > 0.5 && awnY * awnU > 0.5) {
      float stripe = step(0.5, fract((lx + 40.0) / 0.30));
      vec3 aCol;
      vec3 bCol;
      if (awnHash < 0.50) { aCol = vec3(0.560, 0.515, 0.405); bCol = vec3(0.330, 0.205, 0.095); }
      else if (awnHash < 0.75) { aCol = vec3(0.515, 0.495, 0.400); bCol = vec3(0.195, 0.265, 0.165); }
      else { aCol = vec3(0.545, 0.490, 0.400); bCol = vec3(0.335, 0.120, 0.095); }
      vec3 ac = mix(aCol, bCol, stripe) * (0.85 + 0.22 * fbm(lp * 2.6, 2));
      float edgeShade = mix(0.66, 1.0, smoothstep(3.10, 3.66, yRel));
      albedo = ac * edgeShade;
      roughness = 0.82;
      return true;
    }
    albedo = gcol;
    roughness = 0.82;
    return true;
  }

  // ---------------- Upper floors: windows, shutters, sills ----------------
  float fy = (yRel - 4.02) / 3.12;
  float floorIdx = floor(fy);
  float f = fract(fy);
  float cu = (lx + halfW) / colW;
  float ccl = clamp(cu, 0.0, 2.999);
  float colIdx = floor(ccl);
  float colC = (colIdx + 0.5) * colW - halfW;
  float du = lx - colC;
  float fyPhys = (f - 0.5) * 3.12;

  // String course at each storey.
  if (abs(fyPhys) > 1.40) {
    vec3 sc = mix(vec3(0.45, 0.41, 0.33), vec3(0.63, 0.57, 0.46), fbm(lp * 2.2, 2));
    albedo = mix(base, sc, 0.55);
    roughness = 0.80;
    return true;
  }

  // Window opening (recessed look painted through the frame and reveal).
  float win = (1.0 - smoothstep(0.53, 0.58, abs(du))) * (1.0 - smoothstep(0.85, 0.90, abs(fyPhys)));
  float frameOuter = (1.0 - smoothstep(0.71, 0.77, abs(du))) * (1.0 - smoothstep(1.02, 1.08, abs(fyPhys)));

  float cellSeed = seed * 2.3 + fi * 11.7 + colIdx * 3.9;
  float winRnd = hash12(vec2(cellSeed, floorIdx * 5.1 + 3.3));
  float shutRnd = hash12(vec2(cellSeed + 4.2, floorIdx * 7.7 + 1.9));
  vec3 trimCol = mix(base * 1.16 + vec3(0.025, 0.022, 0.016), vec3(0.43, 0.38, 0.295), 0.35);
  trimCol *= 0.86 + 0.20 * fbm(lp * 2.4, 2);

  // Sill slab below the window.
  if (abs(du) < 0.74 && fyPhys < -0.88 && fyPhys > -1.04) {
    albedo = trimCol * (0.94 + 0.08 * smoothstep(-1.04, -0.88, fyPhys));
    roughness = 0.72;
    return true;
  }
  if (frameOuter > 0.5 && win < 0.5) {
    albedo = trimCol;
    roughness = 0.76;
    return true;
  }
  if (win > 0.5) {
    // Closed outer shutters or dark glazing with folded open shutters.
    vec3 shCol = envShutterColor(shutRnd) * (0.82 + 0.24 * fbm(lp * 2.6, 2));
    float slats = 0.5 + 0.5 * sin(fyPhys * 76.295);
    if (winRnd < 0.30) {
      vec3 sc = shCol * (0.88 + 0.14 * slats);
      sc *= 1.0 - smoothstep(0.035, 0.0, abs(du)) * 0.45;
      albedo = sc;
      roughness = 0.76;
      return true;
    }
    // Glass: deep interior with hint of curtains and sky-reflection tone.
    vec3 glass = mix(vec3(0.028, 0.038, 0.048), vec3(0.075, 0.082, 0.086), smoothstep(0.35, 0.85, vnoise(vec3(lx * 1.8, fyPhys * 1.2, cellSeed))));
    float curtain = smoothstep(0.25, 0.0, abs(du + 0.34)) + smoothstep(0.25, 0.0, abs(du - 0.34));
    glass = mix(glass, vec3(0.34, 0.31, 0.25), clamp(curtain, 0.0, 1.0) * 0.35 * step(0.5, winRnd));
    float mull = smoothstep(0.035, 0.008, abs(du)) + smoothstep(0.03, 0.008, abs(fyPhys));
    glass = mix(glass, vec3(0.42, 0.39, 0.33), min(mull, 1.0) * 0.75);
    albedo = glass;
    roughness = 0.16;
    return true;
  }
  // Open shutters folded against the wall beside the opening.
  if (winRnd >= 0.30 && shutRnd < 0.72) {
    float sideD = abs(du);
    float openShut = smoothstep(0.58, 0.62, sideD) * (1.0 - smoothstep(0.86, 0.90, sideD))
                   * (1.0 - smoothstep(0.84, 0.88, abs(fyPhys)));
    if (openShut > 0.5 && (shutRnd < 0.42 || du < 0.0)) {
      vec3 shCol2 = envShutterColor(shutRnd) * (0.80 + 0.22 * fbm(lp * 2.6, 2));
      float slats2 = 0.5 + 0.5 * sin(fyPhys * 76.295);
      albedo = shCol2 * (0.88 + 0.14 * slats2);
      roughness = 0.76;
      return true;
    }
  }
  albedo = base;
  roughness = 0.82;
  return true;
}

bool piazzaEnvMaterial(vec3 p, vec3 n, out vec3 albedo, out float roughness, out float metalness) {
  if (cafeMaterial(p, n, albedo, roughness, metalness)) return true;
  if (fountainMaterial(p, n, albedo, roughness, metalness)) return true;
  if (buildingRowMaterial(vec3(p.z, p.y, p.x - 51.0), -105.0, -31.0, 14.0, 11.0, 10.6, n, albedo, roughness, metalness)) return true;
  if (buildingRowMaterial(vec3(p.z, p.y, -51.0 - p.x), -105.0, -31.0, 14.0, 23.0, 10.4, n, albedo, roughness, metalness)) return true;
  if (buildingRowMaterial(vec3(p.x, p.y, -105.0 - p.z), 4.0, 66.0, 14.0, 37.0, 10.3, n, albedo, roughness, metalness)) return true;
  if (buildingRowMaterial(vec3(p.x, p.y, -105.0 - p.z), -66.0, -4.0, 14.0, 41.0, 10.5, n, albedo, roughness, metalness)) return true;
  if (buildingRowMaterial(vec3(p.z, p.y, p.x - 36.0), -27.0, 58.0, 14.0, 53.0, 10.8, n, albedo, roughness, metalness)) return true;
  if (buildingRowMaterial(vec3(p.z, p.y, -36.0 - p.x), -27.0, 58.0, 14.0, 59.0, 10.7, n, albedo, roughness, metalness)) return true;
  if (buildingRowMaterial(vec3(p.x, p.y, p.z - 58.0), -65.0, 65.0, 14.0, 67.0, 10.9, n, albedo, roughness, metalness)) return true;
  if (buildingRowMaterial(vec3(p.x, p.y, -145.0 - p.z), -14.0, 14.0, 12.0, 73.0, 11.0, n, albedo, roughness, metalness)) return true;
  return false;
}

void materialAt(vec3 p, vec3 n, out vec3 albedo, out float roughness, out float metalness, out bool interior) {
  float r = length(p.xz);
  interior = false;
  roughness = 0.74;
  metalness = 0.0;

  // Palazzi, cafés and the obelisk fountain of Piazza della Rotonda.
  {
    vec3 envc;
    float envr;
    float envm;
    if (piazzaEnvMaterial(p, n, envc, envr, envm)) {
      albedo = envc;
      roughness = envr;
      metalness = envm;
      return;
    }
  }

  // The cobbled piazza.
  if (p.y < GROUND_Y + 0.10) {
    const float tile = 0.38;
    const float c = 0.966;
    const float s = 0.259;
    vec2 paved = vec2(c * p.x - s * p.z, s * p.x + c * p.z);
    vec2 cell = floor(paved / tile);
    float h = hash12(cell);
    float wear = hash12(cell + 17.4);
    vec3 stone = mix(vec3(0.125, 0.129, 0.130), vec3(0.245, 0.238, 0.224), h);
    stone = mix(stone, stone * 1.10 + vec3(0.024, 0.020, 0.012), wear * 0.30);
    float jx = smoothstep(0.052, 0.14, fract(paved.x / tile));
    float jz = smoothstep(0.052, 0.14, fract(paved.y / tile));
    float joint = jx * jz;
    stone = mix(stone * 0.46, stone, joint);
    stone *= 0.84 + 0.16 * fbm(p * 1.8, 3);
    stone = mix(stone, vec3(0.25, 0.242, 0.224), smoothstep(0.62, 0.86, fbm(p * 0.42, 4)) * 0.18);
    stone *= 0.91 + 0.13 * fbm(p * 0.22 + 5.0, 3);
    float damp = smoothstep(0.67, 0.83, fbm(p * 0.35 + 8.0, 3));
    stone = mix(stone, stone * 0.70 + vec3(0.012, 0.014, 0.012), damp * 0.24);

    // Pale travertine apron encircling the fountain.
    vec2 fq0 = p.xz - FOUNTAIN_C;
    float fr0 = length(fq0);
    float ringMask = smoothstep(6.05, 6.24, fr0) * (1.0 - smoothstep(7.16, 7.36, fr0));
    if (ringMask > 0.01) {
      float ang = atan(fq0.y, fq0.x);
      float radialJoint = smoothstep(0.43, 0.49, abs(fract(ang / TAU * 28.0) - 0.5));
      float ringJoint = smoothstep(0.42, 0.48, abs(fract((fr0 - 6.05) / 0.44) - 0.5));
      float jointR = max(radialJoint, ringJoint);
      vec3 trav = mix(vec3(0.365, 0.345, 0.290), vec3(0.560, 0.520, 0.430), fbm(p * 1.5, 3));
      trav *= 0.86 + 0.20 * fbm(p * 3.0, 2);
      trav = mix(trav * 0.70, trav, 1.0 - jointR * 0.55);
      stone = mix(stone, trav, ringMask);
    }

    // Slab pavements along the palazzi frontages, with a pale kerb.
    if (p.z > -106.0 && p.z < -30.0 && abs(p.x) < 52.0) {
      float swD = min(51.0 - abs(p.x), p.z + 105.16);
      if (swD < 2.0) {
        float walk = 1.0 - smoothstep(1.36, 1.56, swD);
        if (walk > 0.01) {
          vec2 slab = abs(fract(vec2(p.x, p.z) / vec2(1.24, 0.92)) - 0.5);
          float sj = smoothstep(0.42, 0.49, max(slab.x, slab.y));
          vec3 wp = mix(vec3(0.345, 0.330, 0.292), vec3(0.530, 0.498, 0.425), fbm(p * 1.9, 2));
          wp *= 0.86 + 0.2 * vnoise(p * 3.0);
          wp = mix(wp * 0.74, wp, 1.0 - sj * 0.5);
          stone = mix(stone, wp, walk);
        }
        float curb = smoothstep(1.42, 1.53, swD) * (1.0 - smoothstep(1.58, 1.74, swD));
        stone = mix(stone, vec3(0.475, 0.448, 0.386), curb * 0.55);
      }
    }
    // Fine spray keeps the setts damp around the basin.
    float spray = smoothstep(6.0, 7.6, fr0) * (1.0 - smoothstep(8.0, 11.5, fr0));
    damp = max(damp, spray * 0.55);

    albedo = stone;
    // Foot-polished and slightly damp setts throw a weak, broken highlight.
    float polish = smoothstep(0.40, 0.78, fbm(p * 0.55 + 11.0, 3));
    roughness = mix(0.95, 0.46, max(damp * 0.55, polish * 0.22));
    roughness = mix(roughness, 0.80, ringMask * 0.35);
    return;
  }

  // Marble pavement of the rotunda and porch.
  if (p.y < 0.12 && n.y > 0.45) {
    if (r < R_IN + 0.4) {
      albedo = floorMarble(p);
      interior = true;
      roughness = 0.27;
      return;
    }
    if (p.z < PORCH_BACK && p.z > PORCH_FRONT - 4.7) {
      vec2 cell = floor(vec2(p.x / 1.55, p.z / 1.18));
      float h = hash12(cell);
      albedo = mix(vec3(0.34, 0.30, 0.24), vec3(0.52, 0.45, 0.35), h);
      albedo *= 0.83 + 0.17 * fbm(p * 2.2, 2);
      roughness = 0.55;
      return;
    }
  }

  // Bronze door surround. Only the frame and leaf faces are metal; the
  // plastered wall around the opening stays stone.
  bool inDoorVolume = p.z > -28.5 && p.z < -25.2 && p.y < 8.1 && abs(p.x) < 2.68;
  bool isDoorFrontWall = p.z < -27.95 && n.z < -0.35;
  if (inDoorVolume && !isDoorFrontWall) {
    float leafDepth = smoothstep(-26.9, -26.2, p.z);
    albedo = mix(vec3(0.095, 0.080, 0.055), vec3(0.155, 0.130, 0.086), leafDepth);
    float panelLine = smoothstep(0.025, 0.0, abs(fract((p.y - 0.6) / 1.8) - 0.5));
    albedo *= 1.0 - panelLine * 0.24;
    float patina = fbm(p * 4.0, 3);
    albedo = mix(albedo, vec3(0.10, 0.135, 0.105), smoothstep(0.60, 0.82, patina) * 0.30);
    roughness = 0.48;
    metalness = 0.48;
    return;
  }

  // The porch-pavement, steps, columns and attic.
  if (p.z < -27.0 && p.z > -46.2 && abs(p.x) < 18.8 && p.y < 20.15) {
    vec2 porchCenter;
    if (porchColumnAt(p, porchCenter)) {
      float colAngle = atan(p.z - porchCenter.y, p.x - porchCenter.x);
      if (p.y > 11.35) {
        // The Corinthian capital: pale marble with leaves cut by deep shadows.
        albedo = mix(vec3(0.47, 0.455, 0.42), vec3(0.66, 0.63, 0.565), fbm(p * 3.2, 3));
        float capT = clamp((p.y - (COL_H - 1.515)) / ((COL_H - 0.37) - (COL_H - 1.515)), 0.0, 1.0);
        float relief = acanthusField(colAngle, capT);
        float groove = clamp(1.0 - relief, 0.0, 1.0);
        albedo *= 1.0 - groove * 0.46;
        albedo = mix(albedo, vec3(0.335, 0.285, 0.195), groove * smoothstep(0.10, 0.82, capT) * 0.38);
        float veins = pow(max(0.0, sin(colAngle * 64.0 + capT * 18.0)), 5.0);
        albedo = mix(albedo, albedo * 1.12 + vec3(0.035), veins * 0.18);
        float veining = fbm(vec3(colAngle * 3.2, p.y * 7.5, 4.0), 3);
        albedo = mix(albedo, albedo * 0.82 + vec3(0.035), smoothstep(0.55, 0.78, veining) * 0.25);
        if (p.y > 12.72) {
          // abacus, slightly darker under the entablature
          albedo = mix(vec3(0.48, 0.455, 0.405), vec3(0.66, 0.62, 0.54), fbm(p * 2.5, 3));
          albedo *= 0.94;
        }
        roughness = 0.54;
      } else if (p.y < 0.98) {
        albedo = mix(vec3(0.44, 0.425, 0.39), vec3(0.61, 0.58, 0.51), fbm(p * 3.0, 3));
        albedo *= 0.90 + 0.12 * fbm(p * 5.0, 2);
        roughness = 0.58;
      } else {
        albedo = graniteColor(p);
        float flutePhase = colAngle * 24.0;
        float flute = 0.5 + 0.5 * cos(flutePhase);
        // Each flute is only a few pixels wide near the silhouette; fade the
        // carved profile there instead of letting it break into moire.
        float fluteAA = 1.0 - smoothstep(0.9, 1.8, fwidth(flutePhase));
        albedo *= mix(0.90 + 0.10 * flute, 0.66 + 0.34 * flute, fluteAA);
        albedo = mix(albedo, albedo * 1.16 + vec3(0.045),
                     smoothstep(0.68, 1.0, flute) * 0.28 * fluteAA);
        // Long rain-washed grime following the vertical shafts.
        float streak = smoothstep(0.48, 0.78, fbm(vec3(p.x * 3.5, p.y * 0.22, p.z * 3.5), 4));
        albedo = mix(albedo, albedo * 0.62, streak * 0.22);
        roughness = 0.46;
      }
      return;
    }

    // Entablature: architrave, inscribed frieze and dentiled cornice.
    bool facadeFace = p.z > -42.05 && p.z < -41.30 && p.y > ENT_Y0 - 0.2 && p.y < ENT_Y1 + 0.32 && abs(p.x) < 17.6;
    if (facadeFace) {
      vec3 stone = stoneColor(p);
      if (p.y < 13.68) {
        albedo = stone * 0.92;
        float fascia = smoothstep(0.035, 0.0, abs(p.y - 13.25)) + smoothstep(0.035, 0.0, abs(p.y - 13.52));
        albedo = mix(albedo, stone * 0.68, min(fascia, 1.0) * 0.7);
      } else if (p.y < 14.98) {
        vec2 uv = vec2(1.0 - (p.x + 16.7) / 33.4, (p.y - 13.62) / 1.38);
        vec4 ink = texture(uInscription, uv);
        albedo = mix(stone * 1.08, vec3(0.035, 0.027, 0.018), ink.a * 0.98);
        float friezeEdge = smoothstep(0.05, 0.0, abs(p.y - 14.95));
        albedo *= 1.0 - friezeEdge * 0.15;
      } else {
        float dentil = smoothstep(0.12, 0.24, abs(fract(p.x / 0.46) - 0.5) * 2.0);
        albedo = mix(stone * 0.56, stone * 1.02, dentil * 0.62);
        albedo = mix(albedo, stone * 0.9, smoothstep(0.12, 0.0, abs(p.y - 15.32)) * 0.5);
      }
      roughness = 0.72;
      return;
    }

    // The shadowed coffers under the porch roof, done in material only.
    if (n.y < -0.4 && p.y < ENT_Y0 + 0.4 && p.y > ENT_Y0 - 0.4) {
      vec2 grid = fract(vec2(p.x / 3.15, p.z / 2.95));
      float coffer = smoothstep(0.035, 0.17, min(grid.x, min(1.0 - grid.x, min(grid.y, 1.0 - grid.y))));
      albedo = mix(vec3(0.235, 0.195, 0.145), vec3(0.40, 0.34, 0.255), coffer);
      roughness = 0.8;
      return;
    }

    // Gilded wreath in the pediment.
    if (p.z < -41.35 && p.y > 16.15 && p.y < 19.35) {
      float ringD = abs(length(vec2(p.x, p.y - 17.78)) - 1.30);
      float tubeD = length(vec2(ringD, p.z + 41.66));
      if (tubeD < 0.26) {
        albedo = vec3(0.30, 0.255, 0.13);
        metalness = 0.72;
        roughness = 0.38;
        return;
      }
    }

    // Porch roof is warm terracotta with shallow pantile ribs.
    if (n.y > 0.35 && p.y > ENT_Y1 + 0.22 && p.z > -41.3) {
      float ribs = 0.5 + 0.5 * cos(p.x * 6.4 + p.z * 0.15);
      float courses = smoothstep(0.82, 1.0, fract((p.y + p.z * 0.251) / 1.1));
      albedo = mix(vec3(0.255, 0.135, 0.080), vec3(0.43, 0.255, 0.140), fbm(p * 1.9, 3));
      albedo *= 0.90 + 0.10 * ribs;
      albedo *= 1.0 - courses * 0.10;
      roughness = 0.86;
      return;
    }

    // The tympanum is painted as a shallow, shadowed recess in the solid gable.
    if (p.z < -41.1 && p.y > ENT_Y1 + 0.35) {
      float innerTri = sdTriangle2D(
        vec2(p.x, p.y - (ENT_Y1 + 0.58)),
        vec2(-14.95, 0.0),
        vec2( 14.95, 0.0),
        vec2(0.0, 3.15)
      );
      // The painted tympanum is a frontal plane. The underside of the
      // projecting raking cornice passes through the same screen region but is
      // real stone, so keep downward-facing surfaces out of the dark recess.
      if (innerTri < 0.0 && abs(n.y) < 0.35) {
        albedo = mix(vec3(0.225, 0.195, 0.155), vec3(0.33, 0.28, 0.215), fbm(p * 1.7, 3));
        roughness = 0.84;
      } else {
        albedo = stoneColor(p) * 1.03;
        roughness = 0.6;
      }
      return;
    }

    if (p.y < 0.2) {
      // Treads catch the light; risers and the stylobate face sit in shade.
      albedo = stoneColor(p) * (n.y < 0.4 ? 0.68 : 0.94);
      albedo *= 0.92 + 0.14 * fbm(vec3(p.x * 2.2, p.y * 1.5, p.z * 2.2) + 2.0, 3);
      float riserGrain = smoothstep(0.55, 0.8, fbm(p * 6.0, 3));
      albedo *= 1.0 - riserGrain * 0.10;
      roughness = 0.78;
      return;
    }

    // The two porch statue niches are painted into the flat wall. Their real
    // recess is only a few centimetres deep and previously tore into speckles;
    // a shallow painted arch keeps the detail without the raymarch noise.
    float nicheU = abs(p.x) - 9.25;
    if (abs(nicheU) < 1.55 && p.y > 0.95 && p.y < 6.15) {
      float nicheOpen = min(
        sdBox2(vec2(nicheU, p.y - 3.15), vec2(1.08, 1.80)),
        length(vec2(nicheU, p.y - 4.95)) - 1.08
      );
      float nicheFrame = min(
        sdBox2(vec2(nicheU, p.y - 3.05), vec2(1.32, 1.92)),
        length(vec2(nicheU, p.y - 4.75)) - 1.32
      );
      if (nicheOpen < 0.0) {
        albedo = stoneColor(p) * 0.50;
        roughness = 0.82;
        return;
      }
      if (nicheFrame < 0.0) {
        albedo = stoneColor(p) * 1.06 + vec3(0.015);
        roughness = 0.70;
        return;
      }
    }

    // The vestibule wall is built from large, irregular travertine ashlar.
    if (p.z < -27.55 && p.z > -29.0 && p.y < 12.8 && abs(p.x) < 16.6) {
      float row = floor(p.y / 0.86);
      float u = (p.x + p.z * 0.24) / 1.7 + 0.5 * mod(row, 2.0);
      vec2 blockCoord = vec2(u, p.y / 0.86);
      vec2 block = fract(blockCoord);
      // Fade the joints and per-block tint as the courses compress towards the
      // grazing edge; otherwise the periodic grid turns into dark speckles.
      vec2 blockFootprint = fwidth(blockCoord);
      float blockAA = 1.0 - smoothstep(0.22, 0.55, max(blockFootprint.x, blockFootprint.y));
      float seam = max(smoothstep(0.90, 0.985, block.x), smoothstep(0.92, 0.99, block.y));
      seam *= blockAA;
      float h = mix(0.5, hash12(vec2(floor(u), row)), blockAA);
      vec3 blockStone = stoneColor(p) * (0.91 + 0.11 * h);
      blockStone = mix(blockStone, blockStone * 0.74, seam * 0.45);
      albedo = blockStone;
      roughness = 0.76;
      return;
    }

    albedo = stoneColor(p);
    roughness = 0.68;
    return;
  }

  // Small chapel altars tucked into the six side exedrae.
  float sideAltar = sideAltarMaterial(p);
  if (sideAltar > 0.5) {
    interior = true;
    if (sideAltar > 1.5) {
      albedo = vec3(0.54, 0.37, 0.12);
      metalness = 0.80;
      roughness = 0.24;
    } else {
      albedo = mix(vec3(0.55, 0.51, 0.43), vec3(0.72, 0.66, 0.55), fbm(p * 2.4, 3));
      roughness = 0.36;
    }
    return;
  }

  // The altar is a later, pale marble insertion.
  if (p.z > 15.5 && p.z < 20.2 && abs(p.x) < 4.1 && p.y < 3.9) {
    interior = true;
    bool gold = (abs(p.x) < 0.5 && p.y > 1.35 && p.y < 2.8) ||
                (abs(p.x - 2.3) < 0.12 && p.y > 1.0 && p.y < 1.8) ||
                (abs(p.x + 2.3) < 0.12 && p.y > 1.0 && p.y < 1.8);
    if (gold) {
      albedo = vec3(0.53, 0.35, 0.12);
      metalness = 0.85;
      roughness = 0.24;
    } else {
      albedo = mix(vec3(0.60, 0.56, 0.49), vec3(0.78, 0.72, 0.61), fbm(p * 2.2, 3));
      roughness = 0.34;
    }
    return;
  }

  // The giant pilasters that divide the wall into seven bays.
  if (nearInteriorPilaster(p)) {
    interior = true;
    float warmth = smoothstep(0.4, 11.8, p.y) * (1.0 - smoothstep(12.2, 13.0, p.y));
    albedo = mix(
      mix(vec3(0.51, 0.46, 0.38), vec3(0.63, 0.56, 0.46), fbm(p * 2.1, 3)),
      GIALLO * 0.95,
      warmth * 0.30
    );
    float edge = smoothstep(0.70, 0.86, fbm(vec3(p.xz * 2.8, p.y * 0.4), 3));
    albedo = mix(albedo, albedo * 0.76, edge * 0.3);
    if (p.y < 1.0 || (p.y > 11.0 && p.y < 11.8) || p.y > 20.2) {
      albedo = mix(GIALLO * 0.90, vec3(0.52, 0.41, 0.24), fbm(p * 3.0, 2));
    }
    roughness = 0.38;
    return;
  }

  // Aedicular colonnettes and their pediments: giallo shafts under pale stone.
  if (nearAedicula(p)) {
    interior = true;
    float r = length(p.xz);
    if (p.y < 6.55) {
      albedo = GIALLO * 1.10 + vec3(0.06, 0.035, 0.012);
      float flute = 0.5 + 0.5 * cos(atan(p.z, p.x) * 44.0);
      albedo *= 0.80 + 0.20 * flute;
      albedo = mix(albedo, albedo * 0.68, smoothstep(0.55, 0.78, fbm(p * 3.4, 3)) * 0.4);
      if (p.y > 5.75) albedo = mix(albedo, vec3(0.48, 0.40, 0.27), smoothstep(5.75, 6.4, p.y));
      roughness = 0.35;
    } else {
      albedo = mix(vec3(0.52, 0.46, 0.36), vec3(0.66, 0.58, 0.45), fbm(p * 2.0, 3));
      float gilded = smoothstep(0.14, 0.0, abs(p.y - 6.9)) + smoothstep(0.12, 0.0, abs(p.y - 7.85));
      albedo = mix(albedo, GIALLO * 0.95, min(gilded, 1.0) * 0.55);
      roughness = 0.4;
    }
    return;
  }

  if (insideInterior(p, n)) {
    interior = true;
    if (p.y < 0.16) {
      albedo = floorMarble(p);
      roughness = 0.3;
      return;
    }

    // strong cornice rings
    if ((abs(p.y - 11.86) < 0.38 || abs(p.y - 20.88) < 0.42) && r > R_IN - 0.8) {
      albedo = stoneColor(p) * 1.05;
      roughness = 0.55;
      return;
    }

    // The golden conch of the principal apse.
    float apseAngle = atan(p.x, p.z);
    if (p.y > 5.9 && p.y < 12.2 && r > R_IN + 0.38 && abs(apseAngle) < 0.28) {
      float ribs = 0.5 + 0.5 * cos(apseAngle * 72.0 + sin(p.y * 0.8) * 0.7);
      float motes = hash12(floor(vec2(apseAngle * 110.0, p.y * 22.0)));
      vec3 gold = mix(vec3(0.25, 0.16, 0.055), vec3(0.53, 0.375, 0.145), ribs * 0.48);
      gold = mix(gold, vec3(0.64, 0.48, 0.21), smoothstep(0.86, 0.98, motes) * 0.28);
      gold *= 0.86 + 0.14 * smoothstep(6.0, 11.0, p.y);
      albedo = gold;
      roughness = 0.44;
      metalness = 0.20;
      return;
    }

    if (p.y < 21.5) {
      albedo = wallMarble(p);
      roughness = 0.34;
      return;
    }

    // the coffered shell
    vec3 q = p - DOME_C;
    float theta = acos(clamp(q.y / max(length(q), 0.001), -1.0, 1.0));
    float deep = cofferPanel(p);
    albedo = plasterColor(p);
    albedo *= 0.84 + 0.16 * deep;
    if (deep < 0.35) {
      albedo = mix(albedo, vec3(0.43, 0.39, 0.32), 0.28);
    }
    roughness = 0.67;
    return;
  }

  // Exterior rotunda.
  if (p.y > SPRING + 0.35) {
    albedo = leadColor(p);
    roughness = 0.9;
    metalness = 0.0;
    return;
  }

  // Stone cornices and socle interrupt the brick drum.
  if (p.y < 0.72 || abs(p.y - 12.28) < 0.40 || abs(p.y - 21.16) < 0.50) {
    albedo = stoneColor(p) * 0.96;
    roughness = 0.74;
    return;
  }

  albedo = brickColor(p);
  roughness = 0.9;
}

// -----------------------------------------------------------------------------
// Lighting and marching
// -----------------------------------------------------------------------------

float oculusSunGate(vec3 p) {
  if (uSunDir.y < 0.03) return 0.0;
  float t = (DOME_APEX - p.y) / uSunDir.y;
  if (t < 0.0) return 0.0;
  vec3 aperture = p + uSunDir * t;
  return 1.0 - smoothstep(OCULUS_R * 0.86, OCULUS_R * 1.02, length(aperture.xz));
}

float softShadow(vec3 ro, vec3 rd, float tmin, float tmax, float k) {
  float result = 1.0;
  float t = tmin;
  for (int i = 0; i < 40; i++) {
    vec3 p = ro + rd * t;
    float h = mapShadow(p);
    if (h < 0.0018) return 0.0;
    result = min(result, k * h / max(t, 0.1));
    t += clamp(h * 0.76, 0.020, 1.20);
    if (result < 0.002 || t > tmax) break;
  }
  return clamp(result, 0.0, 1.0);
}

float ambientOcclusion(vec3 p, vec3 n) {
  float occ = 0.0;
  float weight = 1.0;
  for (int i = 1; i <= 4; i++) {
    float h = 0.02 + 0.16 * float(i * i) / 16.0;
    float dist = mapScene(p + n * h);
    occ += (h - dist) * weight;
    weight *= 0.70;
  }
  return clamp(1.0 - 1.65 * occ, 0.0, 1.0);
}

vec3 calcNormal(vec3 p, float t) {
  // Keep the normal sample footprint larger than the ray hit tolerance. At
  // grazing distances this is essential: undersized normal stencils produce
  // the speckled "chewed" edges previously visible on the columns and wall.
  float e = max(0.0028, t * 0.00055);
  vec2 k = vec2(1.0, -1.0);
  vec3 grad =
    k.xyy * mapScene(p + k.xyy * e) +
    k.yyx * mapScene(p + k.yyx * e) +
    k.yxy * mapScene(p + k.yxy * e) +
    k.xxx * mapScene(p + k.xxx * e);
  float len = length(grad);
  return len > 1e-6 ? grad / len : vec3(0.0, 1.0, 0.0);
}

vec3 beamEmission(vec3 ro, vec3 rd, float tmax, float insideCamera) {
  if (insideCamera < 0.5) return vec3(0.0);

  const int samples = 14;
  float travel = min(tmax, 58.0);
  float dt = travel / float(samples);
  vec3 acc = vec3(0.0);
  vec3 beamDir = -normalize(uSunDir);
  vec3 origin = OCULUS_C - vec3(0.0, 0.35, 0.0);

  for (int i = 0; i < samples; i++) {
    float t = (float(i) + 0.45) * dt;
    vec3 p = ro + rd * t;
    if (p.y < -0.1 || p.y > DOME_APEX || length(p.xz) > R_IN - 0.25) continue;

    vec3 w = p - origin;
    float along = dot(w, beamDir);
    if (along < 0.0) continue;
    float dist = length(w - beamDir * along);
    float wid = 1.8 + along * 0.011;
    float core = exp(-(dist * dist) / (2.0 * wid * wid));
    float halo = exp(-(dist * dist) / (2.0 * (wid * 2.9) * (wid * 2.9))) * 0.075;
    float depthFade = exp(-along * 0.038);
    float dust = 0.70 + 0.30 * fbm(p * 3.2, 3);
    acc += (core + halo) * depthFade * dust * dt * 0.018;
  }

  return acc * uSunColor * uSunStrength * smoothstep(0.06, 0.42, uSunDir.y);
}

void traceScene(vec3 ro, vec3 rd, out float tHit, out bool hit) {
  tHit = 0.0;
  hit = false;
  float t = 0.02;
  const float maxDist = 220.0;

  for (int i = 0; i < 220; i++) {
    vec3 p = ro + rd * t;
    float d = mapScene(p);
    float eps = 0.0008 + t * 0.00024;
    if (d < eps) {
      tHit = t;
      hit = true;
      return;
    }
    // Slow down close to a surface so grazing silhouettes and thin cornices
    // are not skipped, while keeping the far field fast.
    float nearSurface = 1.0 - smoothstep(0.03, 0.55, d);
    float advance = mix(0.82, 0.50, nearSurface);
    t += max(d * advance, 0.003);
    if (t > maxDist) break;
  }
  tHit = min(t, maxDist);
}

vec3 shadeSurface(vec3 p, vec3 n, vec3 ro, vec3 rd, float t, float insideCamera) {
  vec3 albedo;
  float roughness;
  float metalness;
  bool interior;
  materialAt(p, n, albedo, roughness, metalness, interior);

  bool waterPlane = !interior && abs(p.y - FOUNTAIN_WATER_Y) < 0.09 &&
                    length(p.xz - FOUNTAIN_C) < FOUNTAIN_INNER_R + 0.05;

  bool exposedRoofPlane = !interior && p.z < -27.6 && p.z > -41.3 &&
                          p.y > ENT_Y1 + 0.22 && n.y > 0.22;
  if (exposedRoofPlane) {
    // Both pitched faces are true planes. Use their analytic normal instead of
    // the SDF gradient (which becomes unstable along the ridge and eaves).
    n = normalize(vec3((p.x >= 0.0 ? 1.0 : -1.0) * 0.251, 0.968, 0.0));
  }

  // Fade the finest paving detail out in the distance, where it would only
  // alias. The near piazza still shows individual worn setts.
  if (!interior && p.y < GROUND_Y + 0.11) {
    float distanceToCamera = length(p - uCameraPos);
    float far = smoothstep(30.0, 90.0, distanceToCamera);
    float broad = fbm(p * 0.075 + 2.0, 3);
    vec3 averagedStone = vec3(0.155, 0.153, 0.147) * (0.78 + 0.34 * broad);
    albedo = mix(albedo, averagedStone, far * 0.58);
  }

  // Shadows must start from the clean geometric normal. Using the bump-mapped
  // normal here makes the bias jitter and produces speckled dappled light.
  vec3 geometricNormal = n;

  // The SDF gradient is noisy where large simple volumes are composed by hard
  // CSG. Snap the shading normals of the big architectural planes and colonnade
  // shafts to their exact analytic normals; ornament still uses the SDF normal.
  if (!interior) {
    vec2 shaftCenter;
    if (p.y > 0.9 && p.y < COL_H - 1.55 && porchColumnAt(p, shaftCenter)) {
      n = normalize(vec3(p.x - shaftCenter.x, 0.0, p.z - shaftCenter.y));
    }

    if (p.y > 0.6 && p.y < SPRING && p.z > -26.0 && abs(length(p.xz) - WALL_OUT) < 0.9) {
      n = normalize(vec3(p.x, 0.0, p.z));
    }

    if (p.z > -28.65 && p.z < -27.75 && abs(p.x) < 15.9 && p.y > 0.6 && p.y < 12.9) {
      n = vec3(0.0, 0.0, -1.0);
    }

    // The frieze, pediment and projecting cornice faces are large frontal
    // planes. Snapping them removes the dark, chewed-looking bands that the
    // SDF gradient produces along the many shallow steps of the entablature.
    if (p.z > -42.15 && p.z < -41.30 && abs(p.x) < 17.75 &&
        p.y > ENT_Y0 - 0.40 && p.y < PED_TOP + 1.0 && n.z < -0.35) {
      n = vec3(0.0, 0.0, -1.0);
    }

    // The flat coffer ceiling under the porch roof.
    if (abs(p.y - ENT_Y0) < 0.08 && p.z > -42.0 && p.z < -27.6 &&
        abs(p.x) < 17.4 && n.y < -0.35) {
      n = vec3(0.0, -1.0, 0.0);
    }
  }

  if (waterPlane) {
    vec2 rq = p.xz - FOUNTAIN_C;
    float rr = length(rq) + 0.0001;
    vec2 wdir = vec2(0.035 * sin(p.x * 9.0 + p.z * 4.0), 0.035 * cos(p.z * 10.0 - p.x * 3.0));
    wdir += (rq / rr) * 0.022 * cos(rr * 14.0);
    n = normalize(vec3(wdir.x, 1.0, wdir.y));
  }

  // Add procedural stone relief. Positions are in metres, so frequencies are
  // chosen from the real grain size of granite, travertine, brick and plaster.
  // Fade the high-frequency normals out with distance to avoid shimmering.
  if (metalness < 0.5 && !waterPlane) {
    float viewDistance = length(p - uCameraPos);
    float bumpFade = interior
      ? 1.0 - smoothstep(26.0, 75.0, viewDistance)
      : 1.0 - smoothstep(14.0, 42.0, viewDistance);

    if (!interior && p.y < GROUND_Y + 0.11) {
      float detailWeight = mix(0.26, 1.0, 1.0 - smoothstep(9.0, 42.0, viewDistance));
      n = normalize(mix(n, pavingNormal(p), detailWeight));
      n = detailNormal(n, p, 46.0, 0.00045 * detailWeight);
    } else if (bumpFade > 0.01) {
      vec2 porchColumnCenter;
      bool graniteShaft = !interior && porchColumnAt(p, porchColumnCenter);
      float bumpFrequency = 18.0;
      float bumpStrength = 0.0015;

      if (graniteShaft) {
        bumpFrequency = 58.0;
        bumpStrength = 0.0016;
      } else if (interior) {
        if (p.y < 0.18) {
          bumpFrequency = 11.0;
          bumpStrength = 0.00065;
        } else if (roughness > 0.52) {
          bumpFrequency = 17.0;
          bumpStrength = 0.00125;
        } else {
          bumpFrequency = 9.0;
          bumpStrength = 0.00085;
        }
      } else if (p.y > SPRING + 0.4) {
        bumpFrequency = 27.0;
        bumpStrength = 0.00105;
      } else if (p.y < 21.2) {
        bumpFrequency = 19.0;
        bumpStrength = 0.0024;
      }

      n = normalize(mix(n, detailNormal(n, p, bumpFrequency, bumpStrength), bumpFade));
    }

    vec2 capitalCenter;
    if (!interior && bumpFade > 0.01 && p.y > 11.4 && p.y < 12.78 && porchColumnAt(p, capitalCenter)) {
      float cAngle = atan(p.z - capitalCenter.y, p.x - capitalCenter.x);
      vec3 tangent = vec3(-sin(cAngle), 0.0, cos(cAngle));
      float capT = clamp((p.y - (COL_H - 1.515)) / ((COL_H - 0.37) - (COL_H - 1.515)), 0.0, 1.0);
      float deltaAngle = 0.035;
      float deltaT = 0.018;
      float h0 = acanthusField(cAngle, capT);
      float hAngle = acanthusField(cAngle + deltaAngle, capT);
      float hHeight = acanthusField(cAngle, capT + deltaT);
      vec3 reliefNormal = normalize(
        n
        - tangent * ((hAngle - h0) / deltaAngle) * 0.060
        - vec3(0.0, 1.0, 0.0) * ((hHeight - h0) / deltaT) * 0.090
      );
      n = normalize(mix(n, reliefNormal,
        smoothstep(11.5, 11.8, p.y) * (1.0 - smoothstep(12.55, 12.72, p.y)) * bumpFade));
    }

    // The shaft is kept as a clean cylinder for a stable distance field; the
    // 24 flutes are represented as a small tangential normal perturbation.
    vec2 fluteCenter;
    if (!interior && bumpFade > 0.01 && p.y > 1.0 && p.y < COL_H - 1.55 &&
        porchColumnAt(p, fluteCenter)) {
      float cAngle = atan(p.z - fluteCenter.y, p.x - fluteCenter.x);
      vec3 tangent = vec3(-sin(cAngle), 0.0, cos(cAngle));
      float fluteRelief = cos(cAngle * 24.0);
      float fluteAA = 1.0 - smoothstep(0.9, 1.8, fwidth(cAngle * 24.0));
      n = normalize(n + tangent * fluteRelief * 0.20 * bumpFade * fluteAA);
    }

    float grain = vnoise(p * 9.0 + vec3(3.0, 0.0, 1.0));
    roughness = clamp(roughness + (grain - 0.5) * 0.16, 0.08, 0.97);

    // Rain-washed grime, lichen and handling patina at the public base.
    if (!interior) {
      float grime = smoothstep(2.8, 0.0, p.y) * fbm(p * 1.9 + 4.0, 3);
      albedo *= 1.0 - grime * 0.13;
      float lichen = smoothstep(0.80, 0.92, fbm(p * 0.75 + 1.5, 4)) * smoothstep(6.0, 0.4, p.y);
      albedo = mix(albedo, vec3(0.21, 0.225, 0.17), lichen * 0.13);
    }
  }

  vec3 V = -rd;
  vec3 L = uSunDir;
  float NdotL = max(dot(n, L), 0.0);
  float NdotV = max(dot(n, V), 0.0);

  // The porch is shaded by its own deep entablature. Tracing that narrow,
  // highly layered shadow volume produced noisy dapple and distracting hard
  // slivers across the frieze. Use a smooth, depth-based shade for the covered
  // order instead, while the floor and the open exterior keep true cast shadows.
  // Roof-facing surfaces are excluded so the tiled roof still catches full sun.
  bool roofFacing = p.y > ENT_Y1 - 0.20 && n.y > 0.30;
  // Do not paint the open side returns of the porch, nor the attic block and
  // rotunda shell that happen to sit inside the same bounding box.
  bool porchSideFace = abs(n.x) > 0.55 && abs(p.x) > 16.3;
  // Keep the smooth shade on the colonnade and the porch back wall only. Above
  // the roof line (attic, dome and drum) the monument keeps real sun.
  bool underPorch = p.y < ENT_Y0 + 0.05;
  bool porchFacade = p.z < -40.9;
  bool coveredFacade = !interior &&
                       p.z < -26.7 && p.z > -42.1 &&
                       abs(p.x) < 17.8 &&
                       p.y > 0.02 && p.y < 26.0 &&
                       (underPorch || porchFacade) &&
                       !porchSideFace &&
                       !roofFacing;

  float shadow = 0.0;
  if (NdotL > 0.001) {
    if (coveredFacade) {
      float depthShade = smoothstep(-41.4, -27.8, p.z);
      shadow = mix(1.0, 0.34, depthShade);
    } else {
      shadow = softShadow(p + geometricNormal * 0.085 + L * 0.020, L, 0.020, 52.0, 5.5);
      if (interior) shadow *= oculusSunGate(p);
      if (exposedRoofPlane) shadow = 1.0;
    }
  }

  // The exterior is lit almost entirely by direct sun and open sky; the SDF
  // occlusion probe is noisy on large flat surfaces, so keep it for interiors
  // only and apply it gently.
  float ao = 1.0;
  if (interior) {
    ao = ambientOcclusion(p, geometricNormal);
    ao = mix(0.62, 1.0, ao);
  }

  // Direct sunlight.
  vec3 sunRadiance = uSunColor * uSunStrength;
  vec3 diffuse = albedo * (1.0 - metalness) * NdotL * shadow * sunRadiance;

  vec3 H = normalize(L + V);
  float NdotH = max(dot(n, H), 0.0);
  float shininess = mix(180.0, 6.0, roughness);
  float specularTerm = pow(NdotH, shininess) * (0.055 + 0.46 * pow(1.0 - NdotV, 5.0));
  vec3 F0 = mix(vec3(0.04), albedo, metalness);
  float specularWeight = max(smoothstep(0.82, 0.26, roughness), step(0.5, metalness));
  vec3 specular = F0 * specularTerm * NdotL * shadow * sunRadiance * 2.5 * specularWeight;

  // Sky and bounced light. The interior receives a much smaller, warmer
  // ambient dose, with the oculus acting as an enormous softbox.
  vec3 skyAmbient = mix(uGroundColor * 0.38, mix(uSkyHorizon, uSkyZenith, 0.52), clamp(n.y * 0.5 + 0.5, 0.0, 1.0));
  float ambStrength = uAmbientStrength * (interior ? 1.04 : 1.0);
  vec3 ambient = albedo * skyAmbient * ao * ambStrength;

  if (!interior) {
    float upF = clamp(n.y * 0.5 + 0.5, 0.0, 1.0);
    ambient += albedo * mix(vec3(0.195, 0.150, 0.105), vec3(0.115, 0.125, 0.150), upF)
             * (0.42 + 0.58 * (1.0 - shadow)) * ao * 0.62;
  }

  if (interior) {
    float upward = clamp(n.y * 0.5 + 0.5, 0.0, 1.0);
    vec3 bounce = mix(vec3(0.26, 0.18, 0.115), vec3(0.12, 0.15, 0.18), upward);
    ambient += albedo * bounce * ao * (0.70 + 0.22 * NdotL);

    // Diffuse sky through the oculus falls mainly on upward-facing surfaces.
    float overhead = clamp(n.y, 0.0, 1.0);
    ambient += albedo * vec3(0.085, 0.105, 0.13) * overhead * ao * 0.42;

    // A broad, unshadowed fill from the open entrance.
    vec3 doorDir = normalize(vec3(0.0, 0.10, -1.0));
    float fromDoor = max(dot(n, doorDir), 0.0);
    ambient += albedo * vec3(0.095, 0.078, 0.060) * fromDoor * ao * 0.30;

    // Chapels and the apse received additional indirect light from the nave.
    float niche = smoothstep(R_IN + 0.08, R_IN + 0.72, length(p.xz)) *
                  smoothstep(12.2, 9.8, p.y);
    ambient += albedo * vec3(0.22, 0.16, 0.10) * niche * ao;
  }

  vec3 color = diffuse + specular + ambient;

  if (waterPlane) {
    vec3 R = reflect(-V, n);
    R.y = abs(R.y) + 0.03;
    R = normalize(R);
    vec3 env = skyColor(R) * vec3(0.88, 0.90, 0.92);
    float fres = 0.04 + 0.96 * pow(1.0 - NdotV, 5.0);
    color = mix(color, env, clamp(fres * 0.85 + 0.10, 0.0, 0.92));
  }

  // A breath of copper-red bounce from the brick drum, exterior only.
  if (!interior) {
    color += albedo * vec3(0.11, 0.055, 0.025) * ao * 0.16;
  }
  // Warm ground bounce keeps shaded palazzi and the piazza legible.
  if (!interior && !waterPlane) {
    color += albedo * vec3(0.105, 0.080, 0.052) * ao * 0.36 * (1.0 - clamp(n.y, 0.0, 1.0) * 0.65);
  }

  // The porch is a deep, open-air shade; bounced light from the piazza keeps
  // its coffers, frieze and back wall legible. Roof-facing planes are excluded
  // because they already receive the full sun.
  if (!interior && p.z < -27.2 && p.z > -46.0 && abs(p.x) < 18.8 && p.y < 20.4) {
    float openSky = max(dot(n, normalize(vec3(0.0, 0.24, -1.0))), 0.0);
    float facingDownOrIn = 1.0 - smoothstep(0.35, 0.75, n.y);
    color += albedo * vec3(0.26, 0.215, 0.17) * ao * facingDownOrIn * (0.62 + 0.74 * openSky);
    // Bounce from the piazza lights the soffits and undersides of the porch.
    if (n.y < -0.1) {
      color += albedo * vec3(0.20, 0.16, 0.115) * ao;
    }
  }

  // Slight environment reflection for bronze and gold. Broad sky reflections
  // on stone and the exterior dome read as accidental highlights.
  if (metalness > 0.55) {
    vec3 R = reflect(-V, n);
    vec3 env = skyColor(R);
    float fresnel = pow(1.0 - NdotV, 4.0);
    color += env * (metalness * 0.32 + fresnel * 0.08) * ao;
  }

  // Atmospheric depth outside only.
  if (!interior) {
    float fog = 1.0 - exp(-pow(t * 0.0052, 2.1));
    vec3 haze = mix(uSkyHorizon, uSkyZenith, 0.15) * 0.85;
    color = mix(color, haze, clamp(fog, 0.0, 0.52));
  }

  // In-scattered sunlight in the rotunda, visible as a dusty shaft.
  vec3 beam = beamEmission(ro, rd, t, insideCamera);
  color += beam * (interior ? 1.0 : 0.35);

  return color;
}

void main() {
  vec2 jitter = uJitter / uResolution;
  vec2 screen = (gl_FragCoord.xy + jitter * 2.0) / uResolution * 2.0 - 1.0;
  screen.x *= uResolution.x / uResolution.y;

  vec3 rd = normalize(uCameraForward + uCameraRight * screen.x * uTanHalfFov + uCameraUp * screen.y * uTanHalfFov);
  vec3 ro = uCameraPos;

  float insideCamera = step(length(ro.xz), R_IN - 0.6) * step(0.5, ro.y) * step(ro.y, DOME_APEX - 0.5);

  float t;
  bool hit;
  traceScene(ro, rd, t, hit);

  vec3 color;
  if (hit) {
    vec3 p = ro + rd * t;
    vec3 n = calcNormal(p, t);
    color = shadeSurface(p, n, ro, rd, t, insideCamera);
  } else {
    color = skyColor(rd);
    color += beamEmission(ro, rd, t, insideCamera);
  }

  // very gentle exposure lift for the interior to preserve the shadow detail
  if (any(isnan(color)) || any(isinf(color))) {
    color = vec3(0.22, 0.20, 0.17);
  }
  fragColor = vec4(clamp(color, 0.0, 120.0), 1.0);
}
