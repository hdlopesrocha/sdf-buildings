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

// -----------------------------------------------------------------------------
// Parthenon dimensions (metres, after the recorded Attic foot)
// -----------------------------------------------------------------------------
const float GROUND_Y = -1.35;
const float STYLO_Y = 0.0;
const float COL_H = 10.43;
const float COL_R = 0.92;
const float COL_RTOP = 0.72;
const float COL_SPACING = 4.16;
const float COL_XSIDE = 14.56;
const float COL_Z0 = 33.28;

const float ENT_Y = COL_H;
const float ARCH_Y1 = 11.71;
const float FRIEZE_Y1 = 13.03;
const float ENT_TOP = 13.67;
const float PED_TOP = 17.09;
const float PED_H = PED_TOP - ENT_TOP;
const float PED_Z = 35.30;          // tympanum plane / gable end
const float PED_CORNICE_Z = 35.62;  // raking cornice centre

const float STYLO_HX = 15.55;
const float STYLO_HZ = 35.15;
const float ENT_HX = 15.95;
const float ENT_HZ = 34.62;
const float CELLA_HX = 9.75;
const float CELLA_HZ = 29.60;
const float CELLA_TOP = 12.85;

const float TYMPANUM_HALF = 15.90;

const vec3 GOLD = vec3(0.66, 0.47, 0.16);
const vec3 IVORY = vec3(0.78, 0.69, 0.54);
const vec3 BRONZE = vec3(0.085, 0.065, 0.040);
const vec3 PAINT_BLUE = vec3(0.045, 0.105, 0.235);
const vec3 PAINT_RED = vec3(0.235, 0.058, 0.038);

// Loop budgets. The reduced profile is only used when the full shader fails to
// link on a constrained driver.
#ifdef SHADER_LOW
#define TRACE_STEPS 120
#define SHADOW_STEPS 12
#define FBM_OCTAVES 3
#else
#define TRACE_STEPS 330
#define SHADOW_STEPS 32
#define FBM_OCTAVES 5
#endif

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
  for (int i = 0; i < FBM_OCTAVES; i++) {
    if (i >= octaves) break;
    value += amplitude * vnoise(p);
    p = p * 2.03 + vec3(11.4, 3.1, 7.7);
    amplitude *= 0.5;
  }
  return value;
}

// GLSL ES 1.00 has no isnan/isinf, so test for both explicitly.
bool brokenColor(vec3 c) {
  return !(c.x == c.x && c.y == c.y && c.z == c.z) ||
         max(abs(c.x), max(abs(c.y), abs(c.z))) > 1.0e20;
}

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

float sdGable2D(vec2 p, float halfWidth, float height) {
  // Solid isosceles gable: y = 0 at the base, y = height at the apex.
  float base = -p.y;
  float top = p.y - height;
  float side = abs(p.x) - halfWidth * (1.0 - p.y / max(height, 0.0001));
  return max(max(base, top), side);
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
  // Exact capped-cone distance. The old horizontal-radius formulation
  // overestimated the distance near the sloped side and caused the marcher to
  // skip thin silhouettes (the same class of bug that cut up the Doric shafts).
  return sdCappedConeY(p, y0, y1, rBottom, rTop);
}

float sdBoxRotZ(vec3 p, vec3 center, vec3 halfSize, float angle) {
  vec3 q = p - center;
  float cs = cos(angle);
  float sn = sin(angle);
  q.xy = vec2(cs * q.x + sn * q.y, -sn * q.x + cs * q.y);
  return sdBox(q, halfSize);
}

float sdCapsule(vec3 p, vec3 a, vec3 b, float radius) {
  vec3 pa = p - a;
  vec3 ba = b - a;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-5), 0.0, 1.0);
  return length(pa - ba * h) - radius;
}

float smin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

float sdEllipse2D(vec2 p, vec2 r) {
  float k0 = length(p / r);
  float k1 = length(p / (r * r));
  return k0 * (k0 - 1.0) / max(k1, 0.00001);
}

vec3 rotY(vec3 p, float a) {
  float cs = cos(a);
  float sn = sin(a);
  return vec3(cs * p.x + sn * p.z, p.y, -sn * p.x + cs * p.z);
}

vec3 rotZ(vec3 p, float a) {
  float cs = cos(a);
  float sn = sin(a);
  return vec3(cs * p.x + sn * p.y, -sn * p.x + cs * p.y, p.z);
}

float ringBox(vec3 p, float hx, float hz, float y0, float y1, float thickness) {
  vec3 c = vec3(0.0, (y0 + y1) * 0.5, 0.0);
  vec3 b = vec3(hx, (y1 - y0) * 0.5, hz);
  float outer = sdBox(p - c, b);
  float inner = sdBox(p - c, vec3(max(hx - thickness, 0.1), b.y, max(hz - thickness, 0.1)));
  return max(outer, -inner);
}

// -----------------------------------------------------------------------------
// Doric order
// -----------------------------------------------------------------------------
float sdDoricColumn(vec3 p, vec2 xz, float baseY, float height, float rBase, float rTop) {
  vec3 q = p;
  q.x -= xz.x;
  q.z -= xz.y;
  q.y -= baseY;

  // A conservative bounding cylinder keeps far evaluations cheap. The column
  // and its widest moulding are entirely enclosed by it.
  float bound = sdCappedCylinderY(q, rBase * 1.45, -0.12, height + 0.18);
  if (bound > 0.35) return bound;

  float capBase = height - 0.58;
  float capTop = height - 0.17;

  // Exact truncated-cone distances keep the SDF conservative along the taper.
  float d = sdCappedConeY(q, 0.0, capBase, rBase, rTop);

  // Shallow apophyge at the foot, and the echinus cushion under the abacus.
  d = min(d, sdTorusY(q - vec3(0.0, 0.055, 0.0), vec2(rBase * 0.988, 0.032)));
  d = min(d, sdCappedConeY(q, capBase, capTop, rTop * 0.99, rTop * 1.20));
  d = min(d, sdTorusY(q - vec3(0.0, capBase - 0.055, 0.0), vec2(rTop * 1.02, 0.026)));
  d = min(d, sdBox(q - vec3(0.0, height - 0.075, 0.0),
                   vec3(rTop * 1.08, 0.115, rTop * 1.08)));
  return d;
}

float sdIonicColumn(vec3 p, vec2 xz, float baseY, float height, float radius) {
  vec3 q = p;
  q.x -= xz.x;
  q.z -= xz.y;
  q.y -= baseY;
  float envelope = max(max(-q.y - 0.2, q.y - height - 0.4), length(q.xz) - radius * 2.0);
  if (envelope > 0.25) return envelope;

  float d = sdCappedCylinderY(q, radius, 0.0, height - 0.42);
  d = min(d, sdTorusY(q - vec3(0.0, 0.10, 0.0), vec2(radius * 1.10, 0.04)));
  d = min(d, sdCappedCylinderY(q, radius * 1.10, 0.02, 0.14));
  // Pillow capital and two volutes.
  d = min(d, sdBox(q - vec3(0.0, height - 0.22, 0.0), vec3(radius * 1.42, 0.14, radius * 1.20)));
  for (int s = -1; s <= 1; s += 2) {
    vec3 v = q - vec3(float(s) * radius * 1.16, height - 0.25, 0.0);
    float spiral = length(vec2(length(v.xy) - radius * 0.20, length(v.z) - radius * 0.12)) - 0.035;
    d = min(d, spiral);
  }
  d = min(d, sdBox(q - vec3(0.0, height - 0.07, 0.0), vec3(radius * 1.30, 0.07, radius * 1.10)));
  return d;
}

// 46 exterior columns: 8 east, 8 west, 15 on each flank between the corners.
float exteriorColumns(vec3 p) {
  // Conservative envelope. Never return a large constant just outside a tight
  // box: that breaks the lower-bound property of the field, so a step sized by
  // a distant wall can jump clean over a shaft (the columns then break into
  // drum-like wedges). Outside the envelope, the box distance is a safe bound.
  float env = sdBox(p - vec3(0.0, (COL_H + 0.30) * 0.5, 0.0),
                    vec3(16.0, (COL_H + 0.85) * 0.5, 34.45));
  if (env > 0.4) return env;

  float d = 100.0;
  for (int i = 0; i < 8; i++) {
    float x = (float(i) - 3.5) * COL_SPACING;
    d = min(d, sdDoricColumn(p, vec2(x, -COL_Z0), 0.0, COL_H, COL_R, COL_RTOP));
    d = min(d, sdDoricColumn(p, vec2(x,  COL_Z0), 0.0, COL_H, COL_R, COL_RTOP));
  }
  for (int j = 1; j < 16; j++) {
    float z = -COL_Z0 + float(j) * COL_SPACING;
    d = min(d, sdDoricColumn(p, vec2(-COL_XSIDE, z), 0.0, COL_H, COL_R, COL_RTOP));
    d = min(d, sdDoricColumn(p, vec2( COL_XSIDE, z), 0.0, COL_H, COL_R, COL_RTOP));
  }
  return d;
}

float pronaosColumns(vec3 p) {
  // Two conservative envelopes, one per porch. The old version returned 100
  // outside a tight slab, which could swallow one of these inner columns as
  // well and produce the same cut-shaft artifacts as the peristyle.
  float eastEnv = sdBox(p - vec3(0.0, COL_H * 0.5, -31.4),
                        vec3(8.5, COL_H * 0.5 + 0.45, 1.35));
  float westEnv = sdBox(p - vec3(0.0, COL_H * 0.5,  31.4),
                        vec3(8.5, COL_H * 0.5 + 0.45, 1.35));
  float env = min(eastEnv, westEnv);
  if (env > 0.4) return env;

  float d = 100.0;
  if (eastEnv < 0.4) {
    for (int i = 0; i < 6; i++) {
      float x = (float(i) - 2.5) * 2.94;
      d = min(d, sdDoricColumn(p, vec2(x, -31.4), 0.0, COL_H, 0.73, 0.58));
    }
  }
  if (westEnv < 0.4) {
    for (int i = 0; i < 6; i++) {
      float x = (float(i) - 2.5) * 2.94;
      d = min(d, sdDoricColumn(p, vec2(x, 31.4), 0.0, COL_H, 0.73, 0.58));
    }
  }
  return d;
}

// -----------------------------------------------------------------------------
// Temple platform, steps and ground
// -----------------------------------------------------------------------------
float platform(vec3 p) {
  float d = p.y - GROUND_Y;

  // Wide Acropolis terrace, with a shallow weathered lip.
  float terrace = sdBox(p - vec3(0.0, GROUND_Y - 1.5, 0.0), vec3(48.0, 1.5, 62.0));
  terrace = max(terrace, p.y - GROUND_Y);
  d = min(d, terrace);

  // Three steps to the stylobate.
  d = min(d, sdBox(p - vec3(0.0, -1.125, 0.0), vec3(17.10, 0.225, 36.65)));
  d = min(d, sdBox(p - vec3(0.0, -0.675, 0.0), vec3(16.35, 0.225, 35.90)));
  d = min(d, sdBox(p - vec3(0.0, -0.225, 0.0), vec3(15.55, 0.225, 36.78)));
  d = min(d, sdBox(p - vec3(0.0, -0.045, 0.0), vec3(15.55, 0.045, 36.78)));
  return d;
}

// -----------------------------------------------------------------------------
// Entablature, frieze and cornice
// -----------------------------------------------------------------------------
float entablature(vec3 p) {
  float env = sdBox(p - vec3(0.0, (ENT_Y + ENT_TOP) * 0.5 + 0.1, 0.0),
                    vec3(17.0, (ENT_TOP - ENT_Y) * 0.5 + 0.35, 35.8));
  if (env > 0.4) return env;
  float d = ringBox(p, ENT_HX, ENT_HZ, ENT_Y, ARCH_Y1, 0.82);
  d = min(d, ringBox(p, ENT_HX + 0.03, ENT_HZ + 0.02, ARCH_Y1, FRIEZE_Y1, 0.62));
  d = min(d, ringBox(p, 16.62, 35.22, FRIEZE_Y1, ENT_TOP, 0.95));

  // The horizontal geison under the pediment, and the projecting roof edge.
  d = min(d, sdBox(p - vec3(0.0, ENT_TOP - 0.10, -35.02), vec3(16.62, 0.14, 0.30)));
  d = min(d, sdBox(p - vec3(0.0, ENT_TOP - 0.10,  35.02), vec3(16.62, 0.14, 0.30)));
  return d;
}

// -----------------------------------------------------------------------------
// Cella, doors and interior order
// -----------------------------------------------------------------------------
float cellaShell(vec3 p) {
  float env = sdBox(p - vec3(0.0, (CELLA_TOP + 0.1) * 0.5, 0.0),
                    vec3(CELLA_HX + 0.6, (CELLA_TOP + 0.3) * 0.5, CELLA_HZ + 0.6));
  if (env > 0.4) return env;
  vec3 c = vec3(0.0, CELLA_TOP * 0.5, 0.0);
  vec3 b = vec3(CELLA_HX, CELLA_TOP * 0.5, CELLA_HZ);
  float outer = sdBox(p - c, b);
  float inner = sdBox(p - c, vec3(CELLA_HX - 1.05, CELLA_TOP * 0.5 + 0.1, CELLA_HZ - 1.05));
  float d = max(outer, -inner);

  // The great east door and the smaller west door.
  d = max(d, -sdBox(p - vec3(0.0, 3.65, -CELLA_HZ + 0.10), vec3(2.10, 3.65, 1.55)));
  d = max(d, -sdBox(p - vec3(0.0, 3.35,  CELLA_HZ - 0.10), vec3(1.65, 3.35, 1.55)));

  // Interior cross-wall with its door. Keep this as a continuous box field:
  // gating it to a thin z slab made the distance discontinuous and let rays
  // tunnel through it at different depths, terracing the naos walls.
  float cross = sdBox(p - vec3(0.0, 6.35, 2.2), vec3(8.70, 6.35, 0.32));
  cross = max(cross, -sdBox(p - vec3(0.0, 2.90, 2.2), vec3(1.35, 2.90, 0.8)));
  d = min(d, cross);

  // Marble floor and the coffered ceiling.
  d = min(d, sdBox(p - vec3(0.0, 0.02, 0.0), vec3(8.70, 0.10, 28.55)));
  d = min(d, sdBox(p - vec3(0.0, 12.72, 0.0), vec3(9.55, 0.55, 29.35)));
  return d;
}

float interiorOrder(vec3 p) {
  float env = sdBox(p - vec3(0.0, 5.975, -12.95),
                    vec3(8.4, 5.825, 15.55));
  if (env > 0.4) return env;
  float d = 100.0;
  for (int j = 0; j < 6; j++) {
    float z = -26.0 + float(j) * 4.55;
    d = min(d, sdDoricColumn(p, vec2(-7.05, z), 0.0, 5.05, 0.46, 0.39));
    d = min(d, sdDoricColumn(p, vec2( 7.05, z), 0.0, 5.05, 0.46, 0.39));
  }
  for (int j = 0; j < 6; j++) {
    float z = -26.0 + float(j) * 4.55;
    d = min(d, sdDoricColumn(p, vec2(-7.05, z), 5.56, 5.15, 0.42, 0.36));
    d = min(d, sdDoricColumn(p, vec2( 7.05, z), 5.56, 5.15, 0.42, 0.36));
  }
  d = min(d, sdBox(p - vec3(-7.05, 5.32, -9.5), vec3(0.55, 0.18, 17.8)));
  d = min(d, sdBox(p - vec3( 7.05, 5.32, -9.5), vec3(0.55, 0.18, 17.8)));

  // Four Ionic columns in the western chamber.
  if (p.z > 5.5 && p.z < 24.0) {
    d = min(d, sdIonicColumn(p, vec2(-2.60, 10.8), 0.0, 10.25, 0.34));
    d = min(d, sdIonicColumn(p, vec2( 2.60, 10.8), 0.0, 10.25, 0.34));
    d = min(d, sdIonicColumn(p, vec2(-2.60, 18.2), 0.0, 10.25, 0.34));
    d = min(d, sdIonicColumn(p, vec2( 2.60, 18.2), 0.0, 10.25, 0.34));
  }
  return d;
}

// -----------------------------------------------------------------------------
// Roof and pediments
// -----------------------------------------------------------------------------
float roofAndPediment(vec3 p) {
  float env = sdBox(p - vec3(0.0, (ENT_TOP - 0.45 + PED_TOP + 1.2) * 0.5, 0.0),
                    vec3(18.2, (PED_TOP + 1.2 - ENT_TOP + 0.45) * 0.5, 40.0));
  if (env > 0.5) return env;
  float d = 100.0;

  // One solid gable prism. Its triangular end faces are the tympana, sitting
  // directly above the entablature instead of hanging in front of the roof.
  float tri = sdGable2D(vec2(p.x, p.y - ENT_TOP), 16.60, PED_H);
  d = min(d, max(tri, abs(p.z) - PED_Z));

  // Ridge tile along the apex.
  d = min(d, sdBox(p - vec3(0.0, PED_TOP + 0.035, 0.0),
                   vec3(0.20, 0.14, PED_Z - 0.15)));

  // Horizontal geison at the foot of the tympanum, continuous with the
  // entablature cornice below.
  d = min(d, sdBox(p - vec3(0.0, ENT_TOP + 0.01, -35.45), vec3(16.62, 0.16, 0.30)));
  d = min(d, sdBox(p - vec3(0.0, ENT_TOP + 0.01,  35.45), vec3(16.62, 0.16, 0.30)));

  // Raking cornices follow the gable edge and project only far enough to frame
  // the sculpture. They previously sat 2.8 m proud of the roof.
  float slope = atan(PED_H / 16.60);
  d = min(d, sdBoxRotZ(p, vec3(-8.30, ENT_TOP + PED_H * 0.5 + 0.10, -PED_CORNICE_Z),
                       vec3(9.10, 0.30, 0.45), slope));
  d = min(d, sdBoxRotZ(p, vec3( 8.30, ENT_TOP + PED_H * 0.5 + 0.10, -PED_CORNICE_Z),
                       vec3(9.10, 0.30, 0.45), -slope));
  d = min(d, sdBoxRotZ(p, vec3(-8.30, ENT_TOP + PED_H * 0.5 + 0.10,  PED_CORNICE_Z),
                       vec3(9.10, 0.30, 0.45), slope));
  d = min(d, sdBoxRotZ(p, vec3( 8.30, ENT_TOP + PED_H * 0.5 + 0.10,  PED_CORNICE_Z),
                       vec3(9.10, 0.30, 0.45), -slope));
  return d;
}

// -----------------------------------------------------------------------------
// Sculpture: a reusable draped figure and horses for the pediments
// -----------------------------------------------------------------------------

float sdFigure(vec3 p, vec3 c, float scale, float yaw, float pose, float female) {
  vec3 q = rotY(p - c, yaw) / scale;
  bool reclining = pose > 2.5;
  bool reclineRight = pose > 3.5;
  if (reclining) q = rotZ(q, reclineRight ? -1.18 : 1.18);

  bool seated = pose > 0.5 && pose < 1.5;
  bool striding = pose > 1.5 && pose < 2.5;

  // Bare feet, with a suggestion of sandal straps.
  float d = sdEllipsoid(q - vec3(-0.10, 0.035, -0.035), vec3(0.075, 0.038, 0.115));
  d = smin(d, sdEllipsoid(q - vec3(0.10, 0.035, -0.035), vec3(0.075, 0.038, 0.115)), 0.028);
  d = smin(d, sdBox(q - vec3(-0.10, 0.065, -0.03), vec3(0.080, 0.010, 0.050)), 0.028);
  d = smin(d, sdBox(q - vec3( 0.10, 0.065, -0.03), vec3(0.080, 0.010, 0.050)), 0.028);

  // Heroic male legs. A peplos covers the female legs.
  if (female < 0.5) {
    vec3 hipL = vec3(-0.10, 0.55, 0.00);
    vec3 hipR = vec3( 0.10, 0.55, 0.00);
    vec3 kneeL, kneeR, ankleL, ankleR;
    if (seated) {
      kneeL = vec3(-0.11, 0.50, -0.28); kneeR = vec3(0.11, 0.50, -0.28);
      ankleL = vec3(-0.11, 0.08, -0.30); ankleR = vec3(0.11, 0.08, -0.30);
    } else if (striding) {
      kneeL = vec3(-0.12, 0.29, -0.13); kneeR = vec3(0.12, 0.30, 0.11);
      ankleL = vec3(-0.12, 0.05, -0.22); ankleR = vec3(0.12, 0.05, 0.16);
    } else {
      kneeL = vec3(-0.11, 0.29, -0.015); kneeR = vec3(0.11, 0.29, 0.015);
      ankleL = vec3(-0.10, 0.05, -0.02); ankleR = vec3(0.10, 0.05, 0.02);
    }
    d = smin(d, sdCapsule(q, hipL, kneeL, 0.055), 0.028);
    d = smin(d, sdCapsule(q, hipR, kneeR, 0.055), 0.028);
    d = smin(d, sdCapsule(q, kneeL, ankleL, 0.038), 0.028);
    d = smin(d, sdCapsule(q, kneeR, ankleR, 0.038), 0.028);
    d = smin(d, sdEllipsoid(q - kneeL, vec3(0.052, 0.052, 0.052)), 0.028);
    d = smin(d, sdEllipsoid(q - kneeR, vec3(0.052, 0.052, 0.052)), 0.028);
  } else {
    // Chiton: a flared skirt with soft vertical folds and an overfold.
    d = smin(d, sdFrustumY(q, 0.19, 0.125, 0.07, 0.58), 0.028);
    for (int i = 0; i < 8; i++) {
      float a = float(i) * TAU / 8.0;
      vec3 a0 = vec3(cos(a) * 0.180, 0.075, sin(a) * 0.180);
      vec3 a1 = vec3(cos(a) * 0.122, 0.565, sin(a) * 0.122);
      d = smin(d, sdCapsule(q, a0, a1, 0.010), 0.028);
    }
    d = smin(d, sdFrustumY(q, 0.166, 0.142, 0.46, 0.64), 0.028);
    d = smin(d, sdTorusY(q - vec3(0.0, 0.475, 0.0), vec2(0.162, 0.012)), 0.028);
    d = smin(d, sdTorusY(q - vec3(0.0, 0.575, 0.0), vec2(0.130, 0.013)), 0.028);
  }

  // Pelvis and torso. Male chests are broader and flatter; the female torso is
  // belted high under the overfold.
  d = smin(d, sdEllipsoid(q - vec3(0.0, 0.58, 0.0), vec3(0.130, 0.115, 0.100)), 0.028);
  if (female > 0.5) {
    d = smin(d, sdEllipsoid(q - vec3(0.0, 0.70, 0.0), vec3(0.128, 0.145, 0.095)), 0.028);
    d = smin(d, sdEllipsoid(q - vec3(0.0, 0.825, 0.0), vec3(0.168, 0.140, 0.098)), 0.028);
    d = smin(d, sdEllipsoid(q - vec3(-0.070, 0.835, -0.065), vec3(0.076, 0.066, 0.058)), 0.028);
    d = smin(d, sdEllipsoid(q - vec3( 0.070, 0.835, -0.065), vec3(0.076, 0.066, 0.058)), 0.028);
    // The overfold hangs over the belt.
    d = smin(d, sdEllipsoid(q - vec3(0.0, 0.700, 0.015), vec3(0.160, 0.115, 0.112)), 0.028);
  } else {
    d = smin(d, sdEllipsoid(q - vec3(0.0, 0.71, 0.0), vec3(0.142, 0.170, 0.100)), 0.028);
    d = smin(d, sdEllipsoid(q - vec3(0.0, 0.835, 0.0), vec3(0.185, 0.120, 0.102)), 0.028);
    // A himation over the left shoulder and around the hips.
    d = smin(d, sdEllipsoid(q - vec3(-0.075, 0.655, 0.015), vec3(0.170, 0.180, 0.095)), 0.028);
  }
  d = smin(d, sdEllipsoid(q - vec3(-0.170, 0.905, 0.0), vec3(0.072, 0.060, 0.070)), 0.028);
  d = smin(d, sdEllipsoid(q - vec3( 0.170, 0.905, 0.0), vec3(0.072, 0.060, 0.070)), 0.028);
  d = smin(d, sdCapsule(q, vec3(0.0, 0.925, 0.0), vec3(0.0, 1.015, 0.0), 0.045), 0.028);

  // Head, face and hair.
  d = smin(d, sdEllipsoid(q - vec3(0.0, 1.075, -0.012), vec3(0.076, 0.096, 0.078)), 0.028);
  d = smin(d, sdEllipsoid(q - vec3(0.0, 1.140, 0.022), vec3(0.086, 0.055, 0.078)), 0.028);
  d = smin(d, sdCapsule(q, vec3(0.0, 1.070, -0.078), vec3(0.0, 1.042, -0.105), 0.012), 0.028);
  d = smin(d, sdEllipsoid(q - vec3(0.0, 1.020, -0.075), vec3(0.052, 0.032, 0.040)), 0.028);
  if (seated && female < 0.5) {
    // Zeus's beard and long hair.
    d = smin(d, sdEllipsoid(q - vec3(0.0, 0.995, -0.070), vec3(0.060, 0.065, 0.048)), 0.028);
    d = smin(d, sdEllipsoid(q - vec3(0.0, 1.090, 0.075), vec3(0.085, 0.070, 0.065)), 0.028);
  }
  if (striding && female > 0.5) {
    // Athena's low helmet and crest.
    d = smin(d, sdEllipsoid(q - vec3(0.0, 1.100, 0.015), vec3(0.095, 0.080, 0.090)), 0.028);
    d = smin(d, sdCapsule(q, vec3(0.0, 1.145, 0.035), vec3(0.0, 1.235, 0.115), 0.025), 0.028);
    d = smin(d, sdBox(q - vec3(0.0, 1.125, -0.070), vec3(0.060, 0.050, 0.020)), 0.028);
  }

  // Arms, with readable elbows and hands.
  vec3 shoulderL = vec3(-0.180, 0.885, 0.0);
  vec3 shoulderR = vec3( 0.180, 0.885, 0.0);
  vec3 elbowL, elbowR, handL, handR;
  if (seated) {
    elbowL = vec3(-0.245, 0.740, -0.10); elbowR = vec3(0.245, 0.740, -0.10);
    handL  = vec3(-0.205, 0.610, -0.255); handR  = vec3(0.205, 0.610, -0.255);
  } else if (striding) {
    elbowL = vec3(-0.285, 0.735, 0.055); elbowR = vec3(0.270, 0.780, -0.16);
    handL  = vec3(-0.270, 0.620, 0.120); handR  = vec3(0.235, 0.900, -0.300);
  } else if (reclining) {
    elbowL = vec3(-0.255, 0.760, 0.040); elbowR = vec3(0.250, 0.800, -0.060);
    handL  = vec3(-0.245, 0.660, 0.105); handR  = vec3(0.280, 0.700, -0.150);
  } else {
    elbowL = vec3(-0.245, 0.720, 0.0); elbowR = vec3(0.250, 0.720, -0.08);
    handL  = vec3(-0.235, 0.585, 0.02); handR  = vec3(0.230, 0.600, -0.18);
  }
  d = smin(d, sdCapsule(q, shoulderL, elbowL, 0.048), 0.028);
  d = smin(d, sdCapsule(q, shoulderR, elbowR, 0.048), 0.028);
  d = smin(d, sdCapsule(q, elbowL, handL, 0.037), 0.028);
  d = smin(d, sdCapsule(q, elbowR, handR, 0.037), 0.028);
  d = smin(d, sdEllipsoid(q - handL, vec3(0.045, 0.055, 0.040)), 0.028);
  d = smin(d, sdEllipsoid(q - handR, vec3(0.045, 0.055, 0.040)), 0.028);

  // Seated figures sit on a stone bench; a seated Zeus carries a scepter.
  if (seated) d = min(d, sdBox(q - vec3(0.0, 0.30, 0.075), vec3(0.235, 0.055, 0.195)));
  if (seated && female < 0.5) {
    d = smin(d, sdCapsule(q, vec3(0.285, 0.02, 0.045), vec3(0.175, 1.180, 0.025), 0.012), 0.028);
  }
  return d * scale;
}

float sdHorse(vec3 p, vec3 c, float scale, float yaw, float rearing) {
  vec3 q = rotY(p - c, yaw) / scale;

  float d = sdEllipsoid(q - vec3(0.0, 0.66, 0.0), vec3(0.25, 0.24, 0.46));
  d = smin(d, sdEllipsoid(q - vec3(0.0, 0.68, -0.33), vec3(0.24, 0.22, 0.24)), 0.045);
  d = smin(d, sdEllipsoid(q - vec3(0.0, 0.70, 0.31), vec3(0.23, 0.23, 0.24)), 0.045);
  d = smin(d, sdCapsule(q, vec3(0.0, 0.78, -0.34), vec3(0.0, 1.04, -0.64), 0.135), 0.045);
  d = smin(d, sdEllipsoid(q - vec3(0.0, 1.08, -0.71), vec3(0.105, 0.135, 0.190)), 0.045);
  d = smin(d, sdEllipsoid(q - vec3(0.0, 1.045, -0.865), vec3(0.085, 0.090, 0.120)), 0.045);
  d = smin(d, sdCapsule(q, vec3(-0.055, 1.17, -0.67), vec3(-0.075, 1.255, -0.655), 0.022), 0.045);
  d = smin(d, sdCapsule(q, vec3( 0.055, 1.17, -0.67), vec3( 0.075, 1.255, -0.655), 0.022), 0.045);
  // Mane along the neck.
  d = smin(d, sdCapsule(q, vec3(0.0, 1.11, -0.56), vec3(0.0, 0.84, -0.42), 0.040), 0.045);
  d = smin(d, sdCapsule(q, vec3(0.0, 0.78, 0.55), vec3(0.0, 0.48, 0.78), 0.032), 0.045);

  float lift = rearing > 0.5 ? 1.0 : 0.0;
  // Front legs.
  vec3 fKneeL = vec3(-0.13, 0.36 + lift * 0.22, -0.36 - lift * 0.18);
  vec3 fKneeR = vec3( 0.13, 0.36 + lift * 0.22, -0.36 - lift * 0.18);
  vec3 fHoofL = vec3(-0.13, 0.03 + lift * 0.50, -0.39 - lift * 0.34);
  vec3 fHoofR = vec3( 0.13, 0.03 + lift * 0.50, -0.39 - lift * 0.34);
  d = smin(d, sdCapsule(q, vec3(-0.13, 0.58, -0.32), fKneeL, 0.052), 0.045);
  d = smin(d, sdCapsule(q, vec3( 0.13, 0.58, -0.32), fKneeR, 0.052), 0.045);
  d = smin(d, sdCapsule(q, fKneeL, fHoofL, 0.036), 0.045);
  d = smin(d, sdCapsule(q, fKneeR, fHoofR, 0.036), 0.045);
  // Hind legs, always planted.
  d = smin(d, sdCapsule(q, vec3(-0.14, 0.60, 0.30), vec3(-0.14, 0.34, 0.36), 0.060), 0.045);
  d = smin(d, sdCapsule(q, vec3( 0.14, 0.60, 0.30), vec3( 0.14, 0.34, 0.36), 0.060), 0.045);
  d = smin(d, sdCapsule(q, vec3(-0.14, 0.34, 0.36), vec3(-0.14, 0.03, 0.40), 0.038), 0.045);
  d = smin(d, sdCapsule(q, vec3( 0.14, 0.34, 0.36), vec3( 0.14, 0.03, 0.40), 0.038), 0.045);
  // Hooves.
  d = smin(d, sdBox(q - fHoofL, vec3(0.045, 0.030, 0.060)), 0.045);
  d = smin(d, sdBox(q - fHoofR, vec3(0.045, 0.030, 0.060)), 0.045);
  d = smin(d, sdBox(q - vec3(-0.14, 0.035, 0.40), vec3(0.045, 0.030, 0.060)), 0.045);
  d = smin(d, sdBox(q - vec3( 0.14, 0.035, 0.40), vec3(0.045, 0.030, 0.060)), 0.045);
  return d * scale;
}

float pedimentSculpture(vec3 p) {
  // Conservative envelopes for the two tympana. The sculpture group protrudes
  // from the painted face, so a hard "return 100" at the slab boundary used to
  // punch faceted holes along the pediment edge.
  float eastEnv = sdBox(p - vec3(0.0, (ENT_TOP + PED_TOP) * 0.5 + 0.15, -35.60),
                        vec3(15.9, (PED_TOP - ENT_TOP) * 0.5 + 0.75, 1.35));
  float westEnv = sdBox(p - vec3(0.0, (ENT_TOP + PED_TOP) * 0.5 + 0.15,  35.60),
                        vec3(15.9, (PED_TOP - ENT_TOP) * 0.5 + 0.75, 1.35));
  float env = min(eastEnv, westEnv);
  if (env > 0.4) return env;

  bool east = p.z < 0.0;

  float d = 100.0;
  if (east) {
    // Birth of Athena. Zeus enthroned at the centre, Athena springing forward,
    // flanked by seated and standing deities, with reclining figures and the
    // horses of Helios and Selene compressed into the corners.
    d = min(d, sdFigure(p, vec3(-2.25, 13.78, -35.58), 2.70, 0.16, 1.0, 0.0));
    d = min(d, sdFigure(p, vec3( 1.80, 13.78, -35.58), 2.82, -0.20, 2.0, 1.0));
    d = min(d, sdFigure(p, vec3(-6.15, 13.78, -35.54), 2.02, 0.38, 1.0, 1.0));
    d = min(d, sdFigure(p, vec3( 5.75, 13.78, -35.54), 2.00, -0.42, 2.0, 0.0));
    d = min(d, sdFigure(p, vec3(-9.35, 13.77, -35.50), 1.55, 0.50, 3.0, 1.0));
    d = min(d, sdFigure(p, vec3( 9.10, 13.77, -35.50), 1.50, -0.55, 4.0, 0.0));
    d = min(d, sdFigure(p, vec3(-12.20, 13.76, -35.48), 1.12, 0.62, 3.0, 0.0));
    d = min(d, sdFigure(p, vec3( 12.00, 13.76, -35.48), 1.08, -0.65, 4.0, 1.0));
    d = min(d, sdHorse(p, vec3(-14.10, 13.76, -35.46), 0.72, 0.95, 0.0));
    d = min(d, sdHorse(p, vec3( 14.00, 13.76, -35.46), 0.70, -0.95, 0.0));
  } else {
    // The contest of Athena and Poseidon, with rearing horses and the river
    // gods reclining in the corners.
    d = min(d, sdFigure(p, vec3(-1.85, 13.78, 35.58), 2.68, PI - 0.20, 2.0, 1.0));
    d = min(d, sdFigure(p, vec3( 1.85, 13.78, 35.58), 2.68, PI + 0.20, 2.0, 0.0));
    d = min(d, sdHorse(p, vec3(-6.80, 13.78, 35.52), 1.55, 0.35, 1.0));
    d = min(d, sdHorse(p, vec3( 6.90, 13.78, 35.52), 1.55, -0.35, 1.0));
    d = min(d, sdFigure(p, vec3(-9.70, 13.77, 35.49), 1.55, PI + 0.45, 4.0, 1.0));
    d = min(d, sdFigure(p, vec3( 9.60, 13.77, 35.49), 1.50, PI - 0.45, 3.0, 0.0));
    d = min(d, sdFigure(p, vec3(-12.60, 13.76, 35.47), 1.05, PI + 0.60, 3.0, 0.0));
    d = min(d, sdFigure(p, vec3(12.40, 13.76, 35.47), 1.02, PI - 0.60, 4.0, 1.0));
  }

  // Carve the group to the raking line of the tympanum. Otherwise tall heads
  // and helmets pierce the cornice and read as detached white specks above the
  // roof. The factor is cos(rake angle), so the cut remains a conservative
  // distance field rather than a bare vertical clip.
  float rakeY = ENT_TOP + PED_H * (1.0 - abs(p.x) / 16.6);
  d = max(d, (p.y - rakeY) * 0.979);
  return d;
}

float metopeSculpture(vec3 p) {
  float eastEnv = sdBox(p - vec3(0.0, 12.37, -34.98), vec3(15.2, 0.80, 0.62));
  float westEnv = sdBox(p - vec3(0.0, 12.37,  34.98), vec3(15.2, 0.80, 0.62));
  float env = min(eastEnv, westEnv);
  if (env > 0.35) return env;

  bool east = p.z < 0.0;
  bool west = !east;

  float side = east ? 1.0 : 2.0;
  float cell = (p.x + COL_XSIDE) / (COL_SPACING * 0.5);
  float k = floor(cell);
  float center = -COL_XSIDE + (k + 0.5) * (COL_SPACING * 0.5);

  // Conservative per-panel envelope: a hard cut at the metope edge let the
  // marcher step over the protruding warrior and hit the flat frieze behind.
  float panelEnv = sdBox(p - vec3(center, 12.37, east ? -34.95 : 34.95),
                         vec3(0.70, 0.75, 0.62));
  if (panelEnv > 0.28) return panelEnv;

  float h = hash12(vec2(k, side));
  float female = west ? 1.0 : step(0.45, h);
  float yaw = east ? -0.10 + 0.20 * h : PI + 0.10 - 0.20 * h;
  float z = east ? -34.92 : 34.92;
  float d = sdFigure(p, vec3(center, 11.77, z), 0.92, yaw, 2.0, female);
  // A round shield and spear give the battle metopes their martial silhouette.
  vec3 shieldCenter = vec3(center - 0.24, 12.12, z - 0.10);
  d = min(d, sdEllipsoid(p - shieldCenter, vec3(0.22, 0.24, 0.035)));
  d = min(d, sdCapsule(p, vec3(center + 0.30, 11.78, z - 0.04), vec3(center + 0.24, 12.94, z - 0.04), 0.012));
  return d;
}

float acroteria(vec3 p) {
  float env = min(
    sdBox(p - vec3(0.0, PED_TOP + 0.62, -PED_CORNICE_Z), vec3(0.62, 1.25, 0.55)),
    sdBox(p - vec3(0.0, PED_TOP + 0.62,  PED_CORNICE_Z), vec3(0.62, 1.25, 0.55)));
  if (env > 0.3) return env;
  float d = 100.0;
  // Gilded anthemion at the apex and the lower corners.
  for (int end = -1; end <= 1; end += 2) {
    float ze = float(end) * PED_CORNICE_Z;
    if (abs(p.z - ze) < 1.0) {
      d = min(d, sdEllipsoid(p - vec3(0.0, PED_TOP + 0.55, ze), vec3(0.20, 0.52, 0.16)));
      d = min(d, sdEllipsoid(p - vec3(0.0, PED_TOP + 0.95, ze), vec3(0.12, 0.28, 0.10)));
      d = min(d, sdEllipsoid(p - vec3(-0.35, PED_TOP + 0.48, ze), vec3(0.24, 0.16, 0.10)));
      d = min(d, sdEllipsoid(p - vec3( 0.35, PED_TOP + 0.48, ze), vec3(0.24, 0.16, 0.10)));
    }
  }
  return d;
}

// -----------------------------------------------------------------------------
// Athena Parthenos
// -----------------------------------------------------------------------------
float sdTorusXY(vec3 p, vec2 t) {
  vec2 q = vec2(length(p.xy) - t.x, p.z);
  return length(q) - t.y;
}

float athenaParthenos(vec3 p) {
  float env = sdBox(p - vec3(0.0, 5.85, -23.1), vec3(2.9, 5.95, 2.8));
  if (env > 0.4) return env;
  vec3 q = p - vec3(0.0, 0.0, -23.15);
  float d = 100.0;

  // Gilded base with a marble step and the dark reflecting basin in front.
  d = smin(d, sdCappedCylinderY(q, 2.16, 0.00, 0.42), 0.055);
  d = smin(d, sdCappedCylinderY(q, 2.28, 0.38, 0.54), 0.055);
  d = smin(d, sdTorusY(q - vec3(0.0, 0.52, 0.0), vec2(2.22, 0.055)), 0.055);
  d = smin(d, sdCappedCylinderY(q - vec3(0.0, 0.0, -1.55), 1.75, 0.0, 0.035), 0.055);

  // Bare feet on the plinth.
  d = smin(d, sdEllipsoid(q - vec3(-0.38, 0.62, -0.30), vec3(0.29, 0.14, 0.50)), 0.055);
  d = smin(d, sdEllipsoid(q - vec3( 0.38, 0.62, -0.24), vec3(0.29, 0.14, 0.50)), 0.055);
  d = smin(d, sdBox(q - vec3(-0.38, 0.70, -0.42), vec3(0.30, 0.025, 0.10)), 0.055);
  d = smin(d, sdBox(q - vec3( 0.38, 0.70, -0.36), vec3(0.30, 0.025, 0.10)), 0.055);

  // Long peplos with vertical folds and a high overfold at the waist.
  d = smin(d, sdFrustumY(q, 1.02, 0.73, 0.66, 5.75), 0.055);
  for (int i = 0; i < 14; i++) {
    float a = float(i) * TAU / 14.0;
    vec3 a0 = vec3(cos(a) * 1.01, 0.72, sin(a) * 1.01);
    vec3 a1 = vec3(cos(a) * 0.735, 5.65, sin(a) * 0.735);
    d = smin(d, sdCapsule(q, a0, a1, 0.035), 0.055);
  }
  d = smin(d, sdFrustumY(q, 0.84, 0.72, 5.05, 6.16), 0.055);
  d = smin(d, sdTorusY(q - vec3(0.0, 5.06, 0.0), vec2(0.825, 0.040)), 0.055);
  d = smin(d, sdTorusY(q - vec3(0.0, 6.13, 0.0), vec2(0.725, 0.045)), 0.055);

  // Torso and shoulders. The overfold and belt keep the figure close to the
  // Pheidian, column-like silhouette.
  d = smin(d, sdEllipsoid(q - vec3(0.0, 6.55, 0.0), vec3(0.70, 0.76, 0.42)), 0.055);
  d = smin(d, sdEllipsoid(q - vec3(0.0, 7.45, 0.0), vec3(0.80, 0.72, 0.44)), 0.055);
  d = smin(d, sdEllipsoid(q - vec3(-0.32, 7.45, -0.30), vec3(0.32, 0.28, 0.20)), 0.055);
  d = smin(d, sdEllipsoid(q - vec3( 0.32, 7.45, -0.30), vec3(0.32, 0.28, 0.20)), 0.055);
  d = smin(d, sdEllipsoid(q - vec3(-0.76, 7.92, 0.0), vec3(0.22, 0.17, 0.20)), 0.055);
  d = smin(d, sdEllipsoid(q - vec3( 0.76, 7.92, 0.0), vec3(0.22, 0.17, 0.20)), 0.055);
  d = smin(d, sdCappedCylinderY(q - vec3(0.0, 8.15, 0.0), 0.23, 8.0, 8.60), 0.055);

  // The aegis, a rounded gilded mantle over the chest with the gorgoneion.
  d = smin(d, sdEllipsoid(q - vec3(0.0, 7.62, -0.38), vec3(0.88, 0.82, 0.16)), 0.055);
  d = smin(d, sdEllipsoid(q - vec3(0.0, 7.56, -0.53), vec3(0.23, 0.23, 0.06)), 0.055);
  d = smin(d, sdTorusXY(q - vec3(0.0, 7.56, -0.54), vec2(0.23, 0.025)), 0.055);
  for (int i = 0; i < 6; i++) {
    float a = float(i) * TAU / 6.0;
    d = min(d, sdCapsule(q, vec3(cos(a) * 0.82, 7.0 + sin(a) * 0.55, -0.42),
                         vec3(cos(a) * 0.92, 6.82 + sin(a) * 0.62, -0.40), 0.018));
  }

  // Head, face and hair.
  d = smin(d, sdEllipsoid(q - vec3(0.0, 8.95, -0.02), vec3(0.42, 0.50, 0.40)), 0.055);
  d = smin(d, sdEllipsoid(q - vec3(0.0, 9.02, 0.10), vec3(0.47, 0.48, 0.38)), 0.055);
  d = smin(d, sdCapsule(q, vec3(0.0, 8.92, -0.36), vec3(0.0, 8.83, -0.48), 0.045), 0.055);
  d = smin(d, sdEllipsoid(q - vec3(0.0, 8.72, -0.35), vec3(0.22, 0.14, 0.16)), 0.055);
  d = smin(d, sdCapsule(q, vec3(-0.20, 8.98, -0.32), vec3(-0.20, 8.95, -0.38), 0.035), 0.055);
  d = smin(d, sdCapsule(q, vec3( 0.20, 8.98, -0.32), vec3( 0.20, 8.95, -0.38), 0.035), 0.055);

  // Attic helmet: dome, cheek guards, tall crest, sphinx and side griffins.
  d = smin(d, sdEllipsoid(q - vec3(0.0, 9.31, 0.02), vec3(0.55, 0.36, 0.49)), 0.055);
  // Brow band and cheek guards, leaving the ivory face exposed.
  d = smin(d, sdBox(q - vec3(0.0, 9.22, -0.35), vec3(0.42, 0.075, 0.075)), 0.055);
  d = smin(d, sdBox(q - vec3(-0.46, 8.92, -0.12), vec3(0.09, 0.26, 0.30)), 0.055);
  d = smin(d, sdBox(q - vec3( 0.46, 8.92, -0.12), vec3(0.09, 0.26, 0.30)), 0.055);
  d = smin(d, sdEllipsoid(q - vec3(0.0, 9.58, 0.10), vec3(0.10, 0.60, 0.34)), 0.055);
  d = smin(d, sdCapsule(q, vec3(0.0, 9.55, -0.10), vec3(0.0, 9.32, 0.40), 0.075), 0.055);
  // Tall front-to-back crest and a fan at the crown.
  d = smin(d, sdCapsule(q, vec3(0.0, 9.40, -0.38), vec3(0.0, 10.14, 0.20), 0.090), 0.055);
  d = smin(d, sdEllipsoid(q - vec3(0.0, 10.08, 0.04), vec3(0.11, 0.48, 0.34)), 0.055);
  // Simple facial planes: nose, lips and brow.
  d = smin(d, sdCapsule(q, vec3(0.0, 9.00, -0.36), vec3(0.0, 8.88, -0.43), 0.032), 0.055);
  d = smin(d, sdEllipsoid(q - vec3(0.0, 8.83, -0.37), vec3(0.11, 0.035, 0.045)), 0.055);
  d = smin(d, sdCapsule(q, vec3(-0.18, 9.03, -0.33), vec3(-0.05, 9.03, -0.37), 0.022), 0.055);
  d = smin(d, sdCapsule(q, vec3( 0.18, 9.03, -0.33), vec3( 0.05, 9.03, -0.37), 0.022), 0.055);
  // Sphinx at the crest.
  vec3 sph = q - vec3(0.0, 10.05, 0.02);
  d = smin(d, sdEllipsoid(sph, vec3(0.18, 0.22, 0.30)), 0.055);
  d = smin(d, sdEllipsoid(sph - vec3(0.0, 0.18, -0.20), vec3(0.10, 0.11, 0.10)), 0.055);
  d = smin(d, sdEllipsoid(sph - vec3(-0.13, 0.10, 0.04), vec3(0.20, 0.07, 0.05)), 0.055);
  d = smin(d, sdEllipsoid(sph - vec3( 0.13, 0.10, 0.04), vec3(0.20, 0.07, 0.05)), 0.055);
  // Griffin heads on the bowl of the helmet.
  d = smin(d, sdEllipsoid(q - vec3(-0.48, 9.22, -0.12), vec3(0.13, 0.17, 0.20)), 0.055);
  d = smin(d, sdEllipsoid(q - vec3( 0.48, 9.22, -0.12), vec3(0.13, 0.17, 0.20)), 0.055);

  // Right arm extended, holding Nike. Left arm lowered with the spear.
  d = smin(d, sdCapsule(q, vec3(0.73, 7.92, 0.0), vec3(1.18, 7.62, -0.34), 0.18), 0.055);
  d = smin(d, sdCapsule(q, vec3(1.18, 7.62, -0.34), vec3(1.36, 8.02, -0.78), 0.135), 0.055);
  d = smin(d, sdCapsule(q, vec3(-0.73, 7.92, 0.0), vec3(-1.14, 6.72, -0.10), 0.18), 0.055);
  d = smin(d, sdCapsule(q, vec3(-1.14, 6.72, -0.10), vec3(-1.30, 5.82, -0.22), 0.13), 0.055);
  d = smin(d, sdEllipsoid(q - vec3(1.40, 8.10, -0.86), vec3(0.13, 0.16, 0.12)), 0.055);
  d = smin(d, sdEllipsoid(q - vec3(-1.34, 5.72, -0.24), vec3(0.12, 0.16, 0.12)), 0.055);

  // Nike in the right hand: a small winged victory in a chiton.
  d = smin(d, sdFrustumY(q - vec3(1.42, 8.0, -1.02), 0.18, 0.10, 0.0, 0.55), 0.055);
  d = smin(d, sdEllipsoid(q - vec3(1.42, 8.50, -1.07), vec3(0.17, 0.19, 0.14)), 0.055);
  d = smin(d, sdEllipsoid(q - vec3(1.42, 8.78, -1.10), vec3(0.09, 0.10, 0.09)), 0.055);
  d = smin(d, sdEllipsoid(q - vec3(1.24, 8.66, -1.02), vec3(0.16, 0.34, 0.05)), 0.055);
  d = smin(d, sdEllipsoid(q - vec3(1.60, 8.66, -1.02), vec3(0.16, 0.34, 0.05)), 0.055);

  // The great shield at her left, with a raised rim and central boss.
  vec3 sc = q - vec3(-1.38, 2.72, -0.12);
  d = smin(d, sdEllipsoid(sc, vec3(1.34, 1.44, 0.13)), 0.055);
  d = smin(d, sdTorusXY(sc, vec2(1.34, 0.075)), 0.055);
  d = smin(d, sdEllipsoid(sc - vec3(0.0, 0.0, -0.10), vec3(0.25, 0.27, 0.08)), 0.055);
  // Painted/relief rings of the Amazonomachy.
  d = smin(d, sdTorusXY(sc, vec2(0.82, 0.025)), 0.055);
  d = smin(d, sdTorusXY(sc, vec2(0.46, 0.020)), 0.055);

  // Spear and serpents.
  d = smin(d, sdCapsule(q, vec3(-1.62, 0.66, -0.18), vec3(-1.58, 10.25, -0.18), 0.026), 0.055);
  d = smin(d, sdEllipsoid(q - vec3(-1.58, 10.40, -0.18), vec3(0.055, 0.25, 0.055)), 0.055);
  d = smin(d, sdTorusY(q - vec3(-1.55, 1.25, 0.10), vec2(0.62, 0.065)), 0.055);
  d = smin(d, sdTorusY(q - vec3(-1.55, 1.25, 0.10), vec2(0.42, 0.055)), 0.055);
  d = smin(d, sdEllipsoid(q - vec3(-0.92, 1.30, 0.10), vec3(0.12, 0.16, 0.12)), 0.055);
  return d;
}

// -----------------------------------------------------------------------------
// Scene composition
// -----------------------------------------------------------------------------
float mapScene(vec3 p) {
  float d = p.y - GROUND_Y;

  // The architecture only needs evaluation inside a generous envelope.
  // Must contain all architecture, including the raking cornices (z ~ +/-39.1)
  // and the apex acroteria (y ~ 18.3). A too-tight envelope let rays skip the
  // cornice and roof edges, which showed up as dotted, jagged outlines.
  float envelope = sdBox(p - vec3(0.0, 8.4, 0.0), vec3(18.0, 10.2, 39.4));
  if (envelope > 2.0) {
    return min(d, envelope);
  }

  d = min(d, platform(p));
  d = min(d, cellaShell(p));
  d = min(d, entablature(p));
  d = min(d, roofAndPediment(p));
  d = min(d, exteriorColumns(p));
  d = min(d, pronaosColumns(p));

  if (p.y < 12.9 && abs(p.x) < 8.9 && p.z > -28.8 && p.z < 2.8) {
    d = min(d, interiorOrder(p));
    d = min(d, athenaParthenos(p));
    // The east chamber's rear wall gives the cult image an architectural
    // backdrop and closes the long view through the naos. Keep it continuous
    // for the same reason as the cross-wall.
    d = min(d, sdBox(p - vec3(0.0, 6.25, -20.6), vec3(8.65, 6.25, 0.35)));
    // A solid, plain ceiling closes the visible top of the east chamber and
    // stops stray views into the roof/cella voids.
    d = min(d, sdBox(p - vec3(0.0, 11.88, -13.0), vec3(9.35, 0.42, 15.80)));
    // A dark ceremonial aedicula frames the cult image and gives the close
    // statue views a clean architectural backdrop.
    d = min(d, sdBox(p - vec3(0.0, 5.55, -21.25), vec3(3.55, 5.55, 0.18)));
    d = min(d, sdBox(p - vec3(0.0, 10.92, -23.60), vec3(3.65, 0.22, 2.55)));
    d = min(d, sdBox(p - vec3(-3.58, 5.55, -23.60), vec3(0.18, 5.55, 2.55)));
    d = min(d, sdBox(p - vec3( 3.58, 5.55, -23.60), vec3(0.18, 5.55, 2.55)));
  }
  d = min(d, metopeSculpture(p));
  d = min(d, pedimentSculpture(p));
  d = min(d, acroteria(p));
  return d * 0.65;
}

float mapShadow(vec3 p) {
  float d = p.y - GROUND_Y;
  d = min(d, sdBox(p - vec3(0.0, -1.125, 0.0), vec3(17.1, 0.225, 36.65)));
  d = min(d, sdBox(p - vec3(0.0, -0.675, 0.0), vec3(16.35, 0.225, 35.9)));
  d = min(d, sdBox(p - vec3(0.0, -0.225, 0.0), vec3(15.55, 0.225, 36.78)));

  // Cella massing.
  d = min(d, sdBox(p - vec3(0.0, CELLA_TOP * 0.5, 0.0), vec3(CELLA_HX, CELLA_TOP * 0.5, CELLA_HZ)));

  // Entablature and roof as solid architectural masses.
  d = min(d, sdBox(p - vec3(0.0, (ENT_Y + ARCH_Y1) * 0.5, 0.0),
                   vec3(ENT_HX, (ARCH_Y1 - ENT_Y) * 0.5, ENT_HZ)));
  d = min(d, sdBox(p - vec3(0.0, (ARCH_Y1 + FRIEZE_Y1) * 0.5, 0.0),
                   vec3(ENT_HX, (FRIEZE_Y1 - ARCH_Y1) * 0.5, ENT_HZ)));
  d = min(d, sdBox(p - vec3(0.0, (FRIEZE_Y1 + ENT_TOP) * 0.5, 0.0),
                   vec3(16.6, (ENT_TOP - FRIEZE_Y1) * 0.5, 35.2)));

  // Solid gable roof.
  float tri = sdGable2D(vec2(p.x, p.y - ENT_TOP), 16.55, PED_H);
  d = min(d, max(tri, abs(p.z) - PED_Z));

  // Outer columns: unfluted massing with a slight capital.
  if (p.y < COL_H + 0.5 && abs(p.x) < 16.0 && abs(p.z) < 34.4) {
    for (int i = 0; i < 8; i++) {
      float x = (float(i) - 3.5) * COL_SPACING;
      d = min(d, sdCappedCylinderY(p - vec3(x, 0.0, -COL_Z0), 0.95, 0.0, COL_H - 0.25));
      d = min(d, sdCappedCylinderY(p - vec3(x, 0.0,  COL_Z0), 0.95, 0.0, COL_H - 0.25));
    }
    for (int j = 1; j < 16; j++) {
      float z = -COL_Z0 + float(j) * COL_SPACING;
      d = min(d, sdCappedCylinderY(p - vec3(-COL_XSIDE, 0.0, z), 0.95, 0.0, COL_H - 0.25));
      d = min(d, sdCappedCylinderY(p - vec3( COL_XSIDE, 0.0, z), 0.95, 0.0, COL_H - 0.25));
    }
  }

  // The front and rear porches have their own inner order.
  if (p.y < COL_H && abs(p.x) < 9.2) {
    for (int i = 0; i < 6; i++) {
      float x = (float(i) - 2.5) * 2.94;
      d = min(d, sdCappedCylinderY(p - vec3(x, 0.0, -31.4), 0.76, 0.0, COL_H - 0.25));
      d = min(d, sdCappedCylinderY(p - vec3(x, 0.0,  31.4), 0.76, 0.0, COL_H - 0.25));
    }
  }
  return d * 0.88;
}

// -----------------------------------------------------------------------------
// Sky, atmosphere and materials
// -----------------------------------------------------------------------------
vec3 skyColor(vec3 rd) {
  float up = clamp(rd.y, 0.0, 1.0);
  vec3 col = mix(uSkyHorizon, uSkyZenith, pow(up, 0.48));

  float sunAmount = max(dot(rd, uSunDir), 0.0);
  col += uSunColor * pow(sunAmount, 12.0) * 0.10;
  col += uSunColor * pow(sunAmount, 420.0) * 1.7;

  // Fine Mediterranean cirrus.
  if (rd.y > 0.025) {
    vec2 skyUv = rd.xz / (rd.y + 0.24);
    float cloud = fbm(vec3(skyUv * 1.5, 2.4), 4);
    cloud = smoothstep(0.58, 0.80, cloud) * smoothstep(0.025, 0.20, rd.y);
    col = mix(col, vec3(0.64, 0.68, 0.70) + uSunColor * 0.07, cloud * 0.24);
  }

  // A low, hazy Attic ridge just above the horizon.
  if (rd.y > -0.01 && rd.y < 0.20) {
    float azimuth = atan(rd.z, rd.x);
    float ridge = 0.035 + 0.018 * sin(azimuth * 2.1) + 0.010 * sin(azimuth * 5.3 + 1.2)
                + 0.008 * vnoise(vec3(azimuth * 3.0, 1.7, 0.0));
    float mask = smoothstep(ridge, ridge + 0.018, rd.y);
    vec3 hill = mix(uSkyHorizon * 0.82, vec3(0.31, 0.34, 0.30), 0.45);
    col = mix(hill, col, mask);
  }
  return col;
}

vec3 pentelic(vec3 p) {
  float broad = fbm(vec3(p.x * 0.9, p.y * 1.1, p.z * 0.9), 4);
  float grain = fbm(p * 18.0, 3);
  float vein = smoothstep(0.55, 0.78, fbm(vec3(p.x * 2.2, p.y * 0.55, p.z * 2.2) + 4.0, 4));
  vec3 c = mix(vec3(0.67, 0.645, 0.585), vec3(0.55, 0.545, 0.515), broad * 0.52);
  c = mix(c, vec3(0.49, 0.505, 0.50), vein * 0.20);
  c *= 0.95 + 0.075 * grain;
  // Warm iron-oxide weathering, weak at first but visible in the sun.
  float stain = smoothstep(0.60, 0.82, fbm(vec3(p.x * 1.1, p.y * 0.22, p.z * 1.1) + 8.0, 4));
  c = mix(c, c * vec3(1.08, 0.92, 0.78), stain * 0.12);
  return c;
}

vec3 limestoneGround(vec3 p) {
  float n = fbm(p * 0.22, 4);
  vec3 c = mix(vec3(0.315, 0.285, 0.235), vec3(0.48, 0.44, 0.36), n);
  c = mix(c, vec3(0.28, 0.31, 0.22), smoothstep(0.55, 0.78, fbm(p * 0.55 + 5.0, 3)) * 0.35);
  c *= 0.88 + 0.20 * vnoise(p * 3.5);
  return c;
}

vec3 goldColor(vec3 p) {
  return GOLD * (0.84 + 0.16 * fbm(p * 3.0, 2));
}

vec3 ivoryColor(vec3 p) {
  return mix(IVORY * 0.84, IVORY * 1.08, fbm(p * 4.0 + 3.0, 3));
}

// Frieze panel coordinates: triglyphs centred over columns and intercolumniations.
float friezeDistanceToTriglyph(vec3 p, vec3 n, out float panelIndex) {
  bool frontFace = abs(n.z) >= abs(n.x);
  float u = frontFace ? p.x : p.z;
  float origin = frontFace ? COL_XSIDE : COL_Z0;
  float cell = (u + origin) / (COL_SPACING * 0.5);
  float nearest = floor(cell + 0.5);
  panelIndex = floor(cell);
  return abs(cell - nearest) * (COL_SPACING * 0.5);
}

vec3 metopeFigure(vec2 uv, float motif) {
  // UV is the panel interior in [-1,1]. A small repertory of carved bodies:
  // centaurs, Amazon warriors, and fallen Greeks.
  float d = 100.0;
  float head = length(uv - vec2(-0.10, 0.28)) - 0.13;
  float torso = sdEllipse2D(uv - vec2(-0.10, -0.02), vec2(0.18, 0.30));
  float shield = length(uv - vec2(0.38, 0.02)) - 0.28;
  float spear = abs(uv.x - 0.62) - 0.025;
  d = min(head, min(torso, min(shield, spear)));

  if (motif > 1.5) {
    // Horse-bodied centaur: a heavier barrel and four legs.
    float barrel = sdEllipse2D(uv - vec2(0.12, -0.20), vec2(0.42, 0.18));
    float neck = sdCapsule(vec3(uv, 0.0), vec3(0.28, 0.05, 0.0), vec3(0.38, 0.42, 0.0), 0.08);
    float legA = sdCapsule(vec3(uv, 0.0), vec3(-0.12, -0.18, 0.0), vec3(-0.22, -0.58, 0.0), 0.055);
    float legB = sdCapsule(vec3(uv, 0.0), vec3(0.24, -0.18, 0.0), vec3(0.34, -0.58, 0.0), 0.055);
    d = min(d, min(barrel, min(neck, min(legA, legB))));
  } else if (motif > 0.5) {
    // Amazon with a bow and a crescent shield.
    float bow = abs(length(uv - vec2(-0.26, 0.02)) - 0.30) - 0.023;
    float limb = sdCapsule(vec3(uv, 0.0), vec3(-0.22, -0.06, 0.0), vec3(-0.52, 0.24, 0.0), 0.045);
    d = min(d, min(bow, limb));
  } else {
    // Fallen warrior: one arm thrown back, a round shield on the ground.
    float arm = sdCapsule(vec3(uv, 0.0), vec3(-0.18, -0.10, 0.0), vec3(-0.50, -0.34, 0.0), 0.05);
    float leg = sdCapsule(vec3(uv, 0.0), vec3(0.04, -0.32, 0.0), vec3(-0.16, -0.64, 0.0), 0.06);
    d = min(d, min(arm, leg));
  }
  return vec3(d, d, d);
}

vec3 friezeColor(vec3 p, vec3 n, out bool isMetope, out float relief) {
  float panelIndex;
  float dist = friezeDistanceToTriglyph(p, n, panelIndex);
  float v = clamp((p.y - ARCH_Y1) / (FRIEZE_Y1 - ARCH_Y1), 0.0, 1.0);
  isMetope = false;
  relief = 0.0;
  if (dist < 0.32) {
    // The blue triglyph, with three dark channels cut into it.
    float groove = smoothstep(0.045, 0.0, abs(fract((dist + 0.32) / 0.213) - 0.5) * 0.213 - 0.025);
    return mix(PAINT_BLUE * 0.70, PAINT_BLUE * 1.25, groove);
  }

  bool frontFace = abs(n.z) >= abs(n.x);
  float panelWidth = COL_SPACING * 0.5 - 0.66;
  float u = (frontFace ? p.x : p.z);
  float cell = (u + (frontFace ? COL_XSIDE : COL_Z0)) / (COL_SPACING * 0.5);
  float panelU = (fract(cell + 0.5) - 0.5) * (COL_SPACING * 0.5) / max(panelWidth * 0.5, 0.1);
  vec2 uv = vec2(panelU * 1.45, (v - 0.5) * 2.55);
  float motif = hash12(vec2(panelIndex, frontFace ? 3.0 : 7.0)) * 3.0;
  vec3 figure = metopeFigure(uv, motif);
  float body = figure.x;
  // A shallow recessed background with a white marble body.
  float fig = smoothstep(0.025, -0.035, body);
  isMetope = true;
  relief = fig;
  vec3 bg = mix(PAINT_RED * 0.72, PAINT_RED * 0.95, v) * (0.78 + 0.12 * fbm(p * 5.0, 2));
  return mix(bg, pentelic(p) * 1.02, fig);
}

float metopeRelief(vec3 p, vec3 n) {
  float panelIndex;
  float dist = friezeDistanceToTriglyph(p, n, panelIndex);
  float v = clamp((p.y - ARCH_Y1) / (FRIEZE_Y1 - ARCH_Y1), 0.0, 1.0);
  if (dist < 0.32) {
    float g = abs(fract((dist + 0.32) / 0.213) - 0.5);
    return 0.035 + 0.006 * smoothstep(0.18, 0.48, g);
  }
  bool frontFace = abs(n.z) >= abs(n.x);
  float panelWidth = COL_SPACING * 0.5 - 0.66;
  float u = frontFace ? p.x : p.z;
  float cell = (u + (frontFace ? COL_XSIDE : COL_Z0)) / (COL_SPACING * 0.5);
  float panelU = (fract(cell + 0.5) - 0.5) * (COL_SPACING * 0.5) / max(panelWidth * 0.5, 0.1);
  vec2 uv = vec2(panelU * 1.45, (v - 0.5) * 2.55);
  float motif = hash12(vec2(panelIndex, frontFace ? 3.0 : 7.0)) * 3.0;
  float body = metopeFigure(uv, motif).x;
  return 0.008 + smoothstep(0.055, -0.02, body) * 0.055;
}

// -----------------------------------------------------------------------------
// Lighting and shading
// -----------------------------------------------------------------------------
float softShadow(vec3 ro, vec3 rd, float tmin, float tmax, float k) {
  float result = 1.0;
  float t = tmin;
  for (int i = 0; i < SHADOW_STEPS; i++) {
    vec3 p = ro + rd * t;
    float h = mapShadow(p);
    if (h < 0.0018) return 0.0;
    result = min(result, k * h / max(t, 0.1));
    t += clamp(h * 0.78, 0.018, 0.95);
    if (result < 0.002 || t > tmax) break;
  }
  return clamp(result, 0.0, 1.0);
}

float ambientOcclusion(vec3 p, vec3 n) {
  float occ = 0.0;
  float weight = 1.0;
  for (int i = 1; i <= 4; i++) {
    float h = 0.03 + 0.18 * float(i * i) / 16.0;
    float dist = mapScene(p + n * h);
    occ += (h - dist) * weight;
    weight *= 0.72;
  }
  return clamp(1.0 - 1.55 * occ, 0.0, 1.0);
}

vec3 calcNormal(vec3 p, float t) {
  float e = max(0.0030, t * 0.00055);
  vec2 k = vec2(1.0, -1.0);
  vec3 grad =
    k.xyy * mapScene(p + k.xyy * e) +
    k.yyx * mapScene(p + k.yyx * e) +
    k.yxy * mapScene(p + k.yxy * e) +
    k.xxx * mapScene(p + k.xxx * e);
  float len = length(grad);
  return len > 1e-6 ? grad / len : vec3(0.0, 1.0, 0.0);
}

bool nearExteriorColumn(vec3 p, out vec2 center) {
  center = vec2(0.0);
  if (p.y < -0.1 || p.y > COL_H + 0.45 || abs(p.x) > 16.2 || abs(p.z) > 34.3) return false;
  float best = 1e5;
  for (int i = 0; i < 8; i++) {
    float x = (float(i) - 3.5) * COL_SPACING;
    float d = length(p.xz - vec2(x, -COL_Z0));
    if (d < best) { best = d; center = vec2(x, -COL_Z0); }
    d = length(p.xz - vec2(x, COL_Z0));
    if (d < best) { best = d; center = vec2(x, COL_Z0); }
  }
  for (int j = 1; j < 16; j++) {
    float z = -COL_Z0 + float(j) * COL_SPACING;
    float d = length(p.xz - vec2(-COL_XSIDE, z));
    if (d < best) { best = d; center = vec2(-COL_XSIDE, z); }
    d = length(p.xz - vec2(COL_XSIDE, z));
    if (d < best) { best = d; center = vec2(COL_XSIDE, z); }
  }
  return best < COL_R * 1.32;
}

void materialAt(vec3 p, vec3 n, out vec3 albedo, out float roughness, out float metalness, out bool interior) {
  float r = length(p.xz);
  interior = false;
  roughness = 0.66;
  metalness = 0.0;

  bool insideCella = p.y > 0.0 && p.y < 12.9 &&
                     abs(p.x) < CELLA_HX - 0.9 && abs(p.z) < CELLA_HZ - 0.9;

  if (p.y > ENT_TOP && p.y < PED_TOP + 0.3 && abs(abs(p.z) - PED_Z) < 0.07) {
    albedo = mix(vec3(0.012, 0.030, 0.095), vec3(0.035, 0.065, 0.145), fbm(p * 2.2, 3));
    roughness = 0.8;
    return;
  }

  // Gilded apex acroterion, sitting on the raking cornice.
  if (p.y > PED_TOP + 0.28 && abs(p.x) < 1.1 &&
      abs(abs(p.z) - PED_CORNICE_Z) < 0.55) {
    albedo = goldColor(p);
    metalness = 0.72;
    roughness = 0.32;
    return;
  }

  // The peristyle soffits are painted ceilings, not black voids. Keep the
  // paint low-frequency so the grazing view does not alias into moiré.
  if ((abs(p.y - ENT_TOP) < 0.30 && abs(p.x) < 16.6 && abs(p.z) < 35.4 && n.y < -0.15) ||
      (abs(p.y - ENT_Y) < 0.26 && abs(p.x) < 16.2 && abs(p.z) < 35.0 && n.y < -0.15)) {
    albedo = mix(vec3(0.075, 0.105, 0.170), vec3(0.135, 0.125, 0.100),
                 0.35 + 0.30 * fbm(p * 0.16, 2));
    roughness = 0.88;
    return;
  }

  if (p.z > -21.2 && p.z < -20.0 && abs(p.x) < 8.8 && p.y > 0.4 && p.y < 12.6) {
    albedo = mix(vec3(0.34, 0.31, 0.255), vec3(0.47, 0.43, 0.36),
                 0.30 + 0.25 * fbm(p * 0.32, 2));
    roughness = 0.64;
    return;
  }

  // The Panathenaic frieze runs around the top of the cella wall.
  bool cellaBand = p.y > 10.10 && p.y < 11.42 &&
    ((abs(p.x) > 9.20 && abs(p.x) < 10.20 && abs(p.z) < 29.9) ||
     (abs(p.z) > 29.05 && abs(p.z) < 30.20 && abs(p.x) < 10.2));
  if (cellaBand) {
    float along = abs(p.x) > 9.20 ? p.z : p.x;
    float meander = smoothstep(0.86, 0.97, 0.5 + 0.5 * sin(along * 12.0));
    albedo = mix(pentelic(p) * 0.96, vec3(0.045, 0.10, 0.22), 0.36);
    albedo = mix(albedo, vec3(0.34, 0.24, 0.10), meander * 0.25);
    roughness = 0.64;
    return;
  }

  if (p.y > 11.40 && p.y < 12.35 && abs(p.x) < 9.6 && p.z > -29.0 && p.z < 3.0) {
    albedo = mix(vec3(0.105, 0.120, 0.145), vec3(0.18, 0.16, 0.13),
                 0.30 + 0.20 * fbm(p * 0.20, 2));
    roughness = 0.88;
    return;
  }

  bool shrineBack = p.z > -21.55 && p.z < -20.95 && abs(p.x) < 3.8 && p.y > 0.3 && p.y < 11.2;
  bool shrineCeil = p.y > 10.55 && p.y < 11.30 && abs(p.x) < 3.9 && p.z > -25.9 && p.z < -20.9;
  bool shrineSide = abs(p.x) > 3.15 && abs(p.x) < 3.95 && p.y > 0.3 && p.y < 11.2 && p.z > -25.9 && p.z < -20.9;
  if (shrineBack || shrineCeil || shrineSide) {
    albedo = mix(vec3(0.075, 0.115, 0.185), vec3(0.20, 0.155, 0.085),
                 0.28 + 0.25 * fbm(p * 0.35, 2));
    float trim = smoothstep(0.075, 0.0, abs(p.y - 0.55)) +
                 smoothstep(0.075, 0.0, abs(p.y - 10.35)) +
                 smoothstep(0.075, 0.0, abs(abs(p.x) - 3.28));
    albedo = mix(albedo, goldColor(p) * 0.52, min(trim, 1.0) * 0.45);
    roughness = 0.78;
    metalness = min(trim, 1.0) * 0.30;
    return;
  }

  // Ground and steps.
  if (p.y < 0.08) {
    albedo = p.y > -0.12 ? pentelic(p) : limestoneGround(p);
    roughness = p.y > -0.12 ? 0.55 : 0.92;
    return;
  }

  // Athena and the bronze doors.
  if (p.z > -25.9 && p.z < -20.3 && abs(p.x) < 2.9 && p.y < 11.6) {
    interior = true;
    vec3 q = p - vec3(0.0, 0.0, -23.15);

    // Gilded plinth and marble step.
    if (q.y < 0.62) {
      albedo = mix(vec3(0.30, 0.255, 0.18), goldColor(p) * 0.55,
                   smoothstep(0.10, 0.55, q.y));
      roughness = 0.40;
      metalness = 0.28;
      return;
    }

    // Ivory flesh: face, neck, forearms, hands, feet and the tiny Nike.
    float skin = 0.0;
    if (q.y > 8.35 && q.y < 9.62 && abs(q.x) < 0.58 && q.z < 0.16) skin = 1.0;
    if (q.y > 8.05 && q.y < 8.55 && abs(q.x) < 0.30) skin = 1.0;
    if (q.y > 6.05 && q.y < 8.25 && abs(q.x) > 0.66 && abs(q.x) < 1.52 && q.z < 0.22) skin = 0.8;
    if (q.y < 0.97 && q.z < 0.18) skin = 1.0;
    if (q.x > 1.15 && q.y > 8.15 && q.y < 8.95 && q.z < -0.82) skin = 0.8;

    if (skin > 0.5) {
      albedo = vec3(0.57, 0.46, 0.33) * (0.92 + 0.08 * fbm(p * 4.0, 2));
      roughness = 0.40;
      metalness = 0.0;
      return;
    }

    // The shield is bronze with gilded and ivory relief.
    if (q.x < -0.15 && q.y > 1.2 && q.y < 4.35) {
      vec2 sh = q.xy - vec2(-1.38, 2.72);
      float radius = length(sh);
      float ring = smoothstep(0.10, 0.0, abs(radius - 1.05)) +
                   smoothstep(0.08, 0.0, abs(radius - 0.62));
      float angle = atan(sh.y, sh.x);
      float figures = smoothstep(0.42, 0.62, 0.5 + 0.5 * sin(angle * 9.0 + 1.3)) *
                      smoothstep(0.20, 0.08, abs(radius - 0.78));
      albedo = mix(vec3(0.18, 0.115, 0.055), vec3(0.50, 0.40, 0.28), min(ring, 1.0) * 0.55);
      albedo = mix(albedo, vec3(0.42, 0.34, 0.24), figures * 0.35);
      albedo = mix(albedo, goldColor(p) * 0.38, 0.25);
      if (radius < 0.22) albedo = vec3(0.47, 0.39, 0.28);
      roughness = 0.34;
      metalness = 0.48;
      return;
    }

    // Gorgoneion on the aegis, and the dark painted eyes of the ivory face.
    if (length(q - vec3(0.0, 7.56, -0.58)) < 0.23) {
      albedo = vec3(0.53, 0.44, 0.32);
      roughness = 0.38;
      metalness = 0.0;
      return;
    }
    if (q.y > 8.93 && q.y < 9.035 && abs(q.x) > 0.115 && abs(q.x) < 0.245 && q.z < -0.33) {
      albedo = vec3(0.16, 0.12, 0.085);
      roughness = 0.48;
      return;
    }

    // Gold drapery, helmet, aegis and attributes, broken up by soft patina.
    float goldPatina = 0.78 + 0.22 * fbm(p * 1.7 + 2.0, 3);
    albedo = goldColor(p) * (q.y > 9.15 ? 0.78 : 0.68) * goldPatina;
    roughness = q.y > 9.15 ? 0.30 : (0.34 + 0.08 * fbm(p * 2.4, 2));
    metalness = 0.30;
    return;
  }

  bool inDoorVolume = p.z > -CELLA_HZ && p.z < -CELLA_HZ + 1.8 &&
                      p.y < 7.35 && abs(p.x) < 2.2;
  if (inDoorVolume) {
    albedo = BRONZE;
    roughness = 0.48;
    metalness = 0.42;
    return;
  }

  // Interior floor, ceiling, walls and painted frieze.
  if (insideCella) {
    interior = true;
    if (p.y < 0.22) {
      albedo = pentelic(p) * 0.82;
      albedo = mix(albedo, vec3(0.38, 0.35, 0.30), smoothstep(0.0, 0.16, p.y) * 0.35);
      roughness = 0.34;
      return;
    }
    if (p.y > 12.25) {
      albedo = mix(vec3(0.040, 0.060, 0.095), vec3(0.075, 0.070, 0.055),
                   0.35 + 0.30 * fbm(p * 0.22, 2));
      roughness = 0.88;
      metalness = 0.0;
      return;
    }
    if (p.y > 5.3 && p.y < 6.0 && abs(p.x) > 5.8 && abs(p.x) < 8.3) {
      albedo = pentelic(p) * 0.86;
      roughness = 0.6;
      return;
    }
    albedo = mix(vec3(0.43, 0.40, 0.34), vec3(0.54, 0.50, 0.42),
                 0.35 + 0.25 * fbm(p * 0.45, 2));
    roughness = 0.52;
    return;
  }

  // Entablature, frieze and tympanum.
  bool outerEntablature = abs(p.z) > 34.20 || abs(p.x) > 15.25;
  if (p.y > ARCH_Y1 - 0.2 && p.y < ENT_TOP + 0.3 && abs(p.x) < 17.0 && abs(p.z) < 35.7) {
    if (outerEntablature && p.y > ARCH_Y1 - 0.02 && p.y < FRIEZE_Y1) {
      if (abs(p.z) > 34.74 && abs(p.x) < 15.0) {
        albedo = pentelic(p) * 1.04;
        roughness = 0.62;
        return;
      }
      bool isMetope;
      float relief;
      albedo = friezeColor(p, n, isMetope, relief);
      roughness = isMetope ? 0.68 : 0.56;
      return;
    }
    albedo = pentelic(p) * 0.93;
    roughness = 0.54;
    return;
  }

  // Pediment sculpture, gable and roof.
  if (p.y > ENT_TOP - 0.1) {
    if (abs(p.z) > 34.6 && p.y < PED_TOP + 0.2) {
      // Pale marble sculpture and raking cornice in front of the dark tympanum.
      if (p.y > PED_TOP - 0.35 && n.y > 0.4) {
        albedo = goldColor(p);
        metalness = 0.72;
        roughness = 0.32;
        return;
      }
      albedo = pentelic(p) * 1.02;
      roughness = 0.62;
      return;
    }
    // Marble roof tiles, with shallow joints and a quiet warm patina.
    // Keep the roof to broad marble mottling only. A 1.18 m tile grid
    // aliased into a spray of bright/dark specks when the low roof was seen
    // at a grazing angle, which read as ray-marching noise above the pediment.
    albedo = mix(pentelic(p) * 0.86, vec3(0.46, 0.44, 0.40), 0.25);
    roughness = 0.64;
    return;
  }

  // Columns, porches, cella and walls.
  albedo = pentelic(p);
  vec2 fluteCenterMat;
  if (p.y > 0.4 && p.y < COL_H - 0.55 && nearExteriorColumn(p, fluteCenterMat)) {
    float fa = atan(p.z - fluteCenterMat.y, p.x - fluteCenterMat.x);
    float phase = fa * 20.0;
    float aa = 1.0 - smoothstep(0.8, 1.9, fwidth(phase));
    float flute = 0.5 + 0.5 * cos(phase);
    albedo *= mix(1.0, 0.94 + 0.06 * flute, aa);
  }
  roughness = 0.54;
}

vec3 shadeSurface(vec3 p, vec3 n, vec3 ro, vec3 rd, float t, float insideCamera) {
  vec3 albedo;
  float roughness;
  float metalness;
  bool interior;
  materialAt(p, n, albedo, roughness, metalness, interior);

  vec3 geometricNormal = n;

  // Snap the large planar orders to exact normals.
  if (!interior) {
    if (abs(p.z) > 34.40 && abs(p.z) < 34.78 && p.y > ENT_Y - 0.2 && p.y < ENT_TOP + 0.2) {
      n = vec3(0.0, 0.0, p.z < 0.0 ? -1.0 : 1.0);
    }
    if (abs(p.x) > 15.7 && abs(p.x) < 16.1 && p.y > ENT_Y - 0.2 && p.y < ENT_TOP + 0.2) {
      n = vec3(p.x < 0.0 ? -1.0 : 1.0, 0.0, 0.0);
    }
    // Entablature faces, cornice soffits and the cella walls are planar.
    if (p.y > ENT_Y - 0.2 && p.y < ENT_TOP + 0.2 && abs(p.z) > 34.20 && abs(p.z) < 35.60 && abs(n.z) > 0.30) {
      n = vec3(0.0, 0.0, p.z < 0.0 ? -1.0 : 1.0);
    }
    if (p.y > ENT_Y - 0.2 && p.y < ENT_TOP + 0.2 && abs(p.x) > 15.25 && abs(p.x) < 16.65 && abs(n.x) > 0.30) {
      n = vec3(p.x < 0.0 ? -1.0 : 1.0, 0.0, 0.0);
    }
    if (abs(p.y - ENT_TOP) < 0.30 && abs(p.x) < 16.6 && abs(p.z) < 35.5 && n.y < -0.20) {
      n = vec3(0.0, -1.0, 0.0);
    }
    if (abs(p.y - ENT_Y) < 0.24 && abs(p.x) < 16.2 && abs(p.z) < 35.0 && n.y < -0.20) {
      n = vec3(0.0, -1.0, 0.0);
    }
    if (p.y > 0.2 && p.y < CELLA_TOP - 0.1) {
      if (abs(abs(p.z) - CELLA_HZ) < 0.35 && abs(p.x) < CELLA_HX) {
        n = vec3(0.0, 0.0, p.z < 0.0 ? -1.0 : 1.0);
      }
      if (abs(abs(p.x) - CELLA_HX) < 0.35 && abs(p.z) < CELLA_HZ) {
        n = vec3(p.x < 0.0 ? -1.0 : 1.0, 0.0, 0.0);
      }
    }

    // The tympanum is the flat painted gable end between the raking cornices.
    if (p.y > ENT_TOP && p.y < PED_TOP && abs(abs(p.z) - PED_Z) < 0.08 &&
        abs(p.x) < 15.9) {
      n = vec3(0.0, 0.0, p.z < 0.0 ? -1.0 : 1.0);
    }

    // Exterior colonnade shafts: snap the radial normal, then add the shallow
    // twenty-flute relief tangentially. fwidth fades the pattern before it can
    // alias into fan-shaped moiré at the silhouettes.
    vec2 shaftCenter;
    if (p.y > 0.4 && p.y < COL_H - 0.55 && nearExteriorColumn(p, shaftCenter)) {
      vec3 radial = vec3(p.x - shaftCenter.x, 0.0, p.z - shaftCenter.y);
      n = normalize(radial);
      float fa = atan(radial.z, radial.x);
      float phase = fa * 20.0;
      float aa = 1.0 - smoothstep(0.9, 2.0, fwidth(phase));
      vec3 tangent = normalize(vec3(-radial.z, 0.0, radial.x));
      n = normalize(n + tangent * cos(phase) * 0.095 * aa);
    }
  }

  float viewDistance = length(p - uCameraPos);
  float bumpFade = 1.0 - smoothstep(30.0, 90.0, viewDistance);
  // Keep the order's planar marble calm; only the distant ground and the
  // statue receive high-frequency surface detail.
  if (metalness < 0.5 && p.y < 0.25) {
    n = detailNormal(n, p, 22.0, 0.0018 * bumpFade);
  }

  vec3 V = -rd;
  vec3 L = uSunDir;
  float NdotL = max(dot(n, L), 0.0);
  float NdotV = max(dot(n, V), 0.0);

  float shadow;
  if (NdotL > 0.001) {
    // The open peristyle is kept as a smooth, sunlit order. Tracing its dense
    // roof and colonnade produced a black facade at low sun; the ground still
    // receives true raymarched shadows.
    bool peristyle = !interior && p.y > 0.2 && p.y < ENT_TOP &&
                     abs(p.x) < 16.4 && abs(p.z) < 35.2;
    bool highOrder = !interior && p.y >= ENT_TOP;
    if (peristyle) {
      float depthShade = smoothstep(-34.7, -25.0, p.z);
      shadow = mix(1.0, 0.20, depthShade);
      if (abs(p.x) < 10.3 && abs(p.z) < 30.2) shadow *= 0.46;
      if (abs(p.z) < 32.2 && abs(p.x) < 9.8) shadow *= 0.55;
    } else if (highOrder) {
      shadow = 1.0;
    } else {
      shadow = softShadow(p + geometricNormal * 0.055 + L * 0.018, L, 0.02, 58.0, 5.5);
      if (interior) shadow *= smoothstep(0.0, 0.6, max(dot(n, normalize(vec3(0.0, 0.1, -1.0))), 0.0));
    }
  } else {
    shadow = 0.0;
  }

  vec2 fillColumn;
  bool columnFill = !interior && nearExteriorColumn(p, fillColumn);
  float columnDepth = smoothstep(-34.2, -10.0, p.z);
  if (columnFill) shadow = mix(1.0, 0.24, columnDepth);

  float ao = 1.0;
  if (interior) {
    ao = ambientOcclusion(p, geometricNormal);
    ao = mix(0.58, 1.0, ao);
  }

  vec3 sunRadiance = uSunColor * uSunStrength;
  vec3 diffuse = albedo * (1.0 - metalness) * NdotL * shadow * sunRadiance;

  vec3 H = normalize(L + V);
  float NdotH = max(dot(n, H), 0.0);
  float shininess = mix(220.0, 8.0, roughness);
  float specularTerm = pow(NdotH, shininess) * (0.05 + 0.40 * pow(1.0 - NdotV, 5.0));
  vec3 F0 = mix(vec3(0.04), albedo, metalness);
  float specularWeight = max(smoothstep(0.80, 0.24, roughness), step(0.5, metalness));
  vec3 specular = F0 * specularTerm * NdotL * shadow * sunRadiance * 2.6 * specularWeight;

  vec3 skyAmbient = mix(uGroundColor * 0.38,
                        mix(uSkyHorizon, uSkyZenith, 0.52),
                        clamp(n.y * 0.5 + 0.5, 0.0, 1.0));
  vec3 ambient = albedo * skyAmbient * ao * uAmbientStrength;

  if (interior) {
    // Cool daylight from the doors, a warm bounce from the marble floor.
    vec3 doorDir = normalize(vec3(0.0, 0.10, -1.0));
    float fromDoor = max(dot(n, doorDir), 0.0);
    ambient += albedo * vec3(0.30, 0.26, 0.20) * ao * 0.80;
    ambient += albedo * vec3(0.20, 0.17, 0.12) * fromDoor * ao * 0.70;
    ambient += albedo * vec3(0.055, 0.075, 0.10) * clamp(n.y, 0.0, 1.0) * ao;
  } else {
    // The white marble takes a slight warm bounce from the Acropolis rock.
    ambient += albedo * vec3(0.10, 0.075, 0.045) * ao * 0.10;
    // The deep cornice and pediment soffits catch strong bounce from the
    // stylobate; without it they read as black gaps between the orders.
    if (n.y < -0.08 && p.y > ENT_Y - 0.4 && p.y < PED_TOP + 1.2 && abs(p.z) > 33.8) {
      ambient += albedo * vec3(0.36, 0.33, 0.27) * ao * 0.45;
    }
  }

  vec3 color = diffuse + specular + ambient;

  if (metalness > 0.55) {
    vec3 R = reflect(-V, n);
    vec3 env = skyColor(R);
    float fresnel = pow(1.0 - NdotV, 4.0);
    color += env * (metalness * 0.28 + fresnel * 0.06) * ao;
  }

  if (columnFill) color += albedo * vec3(0.26, 0.225, 0.185) * ao * (1.0 - 0.55 * columnDepth);

  // Atmospheric haze outside.
  if (!interior) {
    float fog = 1.0 - exp(-pow(t * 0.0048, 2.1));
    vec3 haze = mix(uSkyHorizon, vec3(0.61, 0.68, 0.74), 0.35) * 0.85;
    color = mix(color, haze, clamp(fog, 0.0, 0.42));
  }

  return color;
}

// -----------------------------------------------------------------------------
// Ray marching
// -----------------------------------------------------------------------------
void traceScene(vec3 ro, vec3 rd, out float tHit, out bool hit) {
  tHit = 0.0;
  hit = false;
  float t = 0.02;
  const float maxDist = 240.0;

  for (int i = 0; i < TRACE_STEPS; i++) {
    vec3 p = ro + rd * t;
    float d = mapScene(p);
    float eps = 0.0009 + t * 0.00026;
    if (d < eps) {
      tHit = t;
      hit = true;
      return;
    }
    float nearSurface = 1.0 - smoothstep(0.03, 0.55, d);
    float advance = mix(0.74, 0.46, nearSurface);
    t += max(d * advance, 0.003);
    if (t > maxDist) break;
  }
  tHit = min(t, maxDist);
}

void main() {
  vec2 jitter = uJitter / uResolution;
  vec2 screen = (gl_FragCoord.xy + jitter * 2.0) / uResolution * 2.0 - 1.0;
  screen.x *= uResolution.x / uResolution.y;
  vec3 rd = normalize(uCameraForward + uCameraRight * screen.x * uTanHalfFov + uCameraUp * screen.y * uTanHalfFov);
  vec3 ro = uCameraPos;

  float insideCamera = step(abs(ro.x), CELLA_HX - 0.6) *
                       step(abs(ro.z), CELLA_HZ - 0.6) *
                       step(0.4, ro.y) * step(ro.y, CELLA_TOP - 0.4);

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
  }

  if (brokenColor(color)) color = vec3(0.20, 0.19, 0.16);
  fragColor = vec4(clamp(color, 0.0, 120.0), 1.0);
}
