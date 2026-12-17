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

// Runtime loop bound derived from a uniform so the driver keeps compact loops
// instead of unrolling large sculpture/column bodies into enormous shaders.
int loopCount(float n) {
  return int(n + min(uResolution.x, 0.0));
}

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
  int nFront = loopCount(8.0);
  for (int i = 0; i < nFront; i++) {
    float x = (float(i) - 3.5) * COL_SPACING;
    d = min(d, sdDoricColumn(p, vec2(x, -COL_Z0), 0.0, COL_H, COL_R, COL_RTOP));
    d = min(d, sdDoricColumn(p, vec2(x,  COL_Z0), 0.0, COL_H, COL_R, COL_RTOP));
  }
  int nFlank = loopCount(15.0);
  for (int j = 0; j < nFlank; j++) {
    float z = -COL_Z0 + float(j + 1) * COL_SPACING;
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
  int innerCount = loopCount(6.0);
  if (eastEnv < 0.4) {
    for (int i = 0; i < innerCount; i++) {
      float x = (float(i) - 2.5) * 2.94;
      d = min(d, sdDoricColumn(p, vec2(x, -31.4), 0.0, COL_H, 0.73, 0.58));
    }
  }
  if (westEnv < 0.4) {
    for (int i = 0; i < innerCount; i++) {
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
  int nOrder = loopCount(6.0);
  for (int j = 0; j < nOrder; j++) {
    float z = -26.0 + float(j) * 4.55;
    d = min(d, sdDoricColumn(p, vec2(-7.05, z), 0.0, 5.05, 0.46, 0.39));
    d = min(d, sdDoricColumn(p, vec2( 7.05, z), 0.0, 5.05, 0.46, 0.39));
  }
  for (int j = 0; j < nOrder; j++) {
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
    int folds = loopCount(8.0);
    for (int i = 0; i < folds; i++) {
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

// Pediment groups: east birth of Athena (0..7), west contest (8..13).
const vec3 PED_POS[14] = vec3[14](
  vec3(-2.25, 13.78, -35.58), vec3(1.80, 13.78, -35.58),
  vec3(-6.15, 13.78, -35.54), vec3(5.75, 13.78, -35.54),
  vec3(-9.35, 13.77, -35.50), vec3(9.10, 13.77, -35.50),
  vec3(-12.20, 13.76, -35.48), vec3(12.00, 13.76, -35.48),
  vec3(-1.85, 13.78, 35.58), vec3(1.85, 13.78, 35.58),
  vec3(-9.70, 13.77, 35.49), vec3(9.60, 13.77, 35.49),
  vec3(-12.60, 13.76, 35.47), vec3(12.40, 13.76, 35.47)
);
const vec4 PED_PAR[14] = vec4[14](
  vec4(2.70, 0.16, 1.0, 0.0), vec4(2.82, -0.20, 2.0, 1.0),
  vec4(2.02, 0.38, 1.0, 1.0), vec4(2.00, -0.42, 2.0, 0.0),
  vec4(1.55, 0.50, 3.0, 1.0), vec4(1.50, -0.55, 4.0, 0.0),
  vec4(1.12, 0.62, 3.0, 0.0), vec4(1.08, -0.65, 4.0, 1.0),
  vec4(2.68, PI - 0.20, 2.0, 1.0), vec4(2.68, PI + 0.20, 2.0, 0.0),
  vec4(1.55, PI + 0.45, 4.0, 1.0), vec4(1.50, PI - 0.45, 3.0, 0.0),
  vec4(1.05, PI + 0.60, 3.0, 0.0), vec4(1.02, PI - 0.60, 4.0, 1.0)
);
const vec3 PED_HORSE_POS[4] = vec3[4](
  vec3(-14.10, 13.76, -35.46), vec3(14.00, 13.76, -35.46),
  vec3(-6.80, 13.78, 35.52), vec3(6.90, 13.78, 35.52)
);
const vec4 PED_HORSE_PAR[4] = vec4[4](
  vec4(0.72, 0.95, 0.0, 0.0), vec4(0.70, -0.95, 0.0, 0.0),
  vec4(1.55, 0.35, 1.0, 0.0), vec4(1.55, -0.35, 1.0, 0.0)
);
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
  // Birth of Athena (east, 8 figures) and the contest with Poseidon (west, 6),
  // with corner horses. Tables and runtime loop bounds keep sdFigure/sdHorse
  // compiled once rather than expanded at every figure call site.
  int figBase = east ? 0 : 8;
  int figCount = east ? 8 : 6;
  for (int i = 0; i < figCount; i++) {
    int j = figBase + i;
    vec4 par = PED_PAR[j];
    d = min(d, sdFigure(p, PED_POS[j], par.x, par.y, par.z, par.w));
  }
  int horseBase = east ? 0 : 2;
  int horseCount = 2;
  for (int i = 0; i < horseCount; i++) {
    int j = horseBase + i;
    vec4 hp = PED_HORSE_PAR[j];
    d = min(d, sdHorse(p, PED_HORSE_POS[j], hp.x, hp.y, hp.z));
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
  int nFolds = loopCount(14.0);
  for (int i = 0; i < nFolds; i++) {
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
  int nGorgon = loopCount(6.0);
  for (int i = 0; i < nGorgon; i++) {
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
// -----------------------------------------------------------------------------
// Acropolis plateau, cliffs, monuments and Athens below
// -----------------------------------------------------------------------------
const float CITY_Y = -72.0;
const float CITY_CELL = 14.0;

vec2 cityRot(vec2 p) {
  return vec2(0.9778 * p.x - 0.2096 * p.y, 0.2096 * p.x + 0.9778 * p.y);
}
vec2 cityUnrot(vec2 p) {
  return vec2(0.9778 * p.x + 0.2096 * p.y, -0.2096 * p.x + 0.9778 * p.y);
}
float acropolisOutline(vec2 xz) {
  return sdBox2(xz - vec2(0.0, 8.0), vec2(52.0, 72.0)) - 28.0;
}
float acropolisWiden(float drop) {
  return drop * 0.58;
}
float acropolisSDF(vec3 p) {
  float drop = max(GROUND_Y - p.y, 0.0);
  return max(acropolisOutline(p.xz) - acropolisWiden(drop), p.y - GROUND_Y) * 0.72;
}
float cityCell(vec2 cell, out vec2 ctr, out vec2 hsz, out float h) {
  ctr = (cell + 0.5) * CITY_CELL + (vec2(hash12(cell + 2.3), hash12(cell + 8.7)) - 0.5) * 3.2;
  hsz = vec2(mix(3.8, 5.5, hash12(cell + 5.3)), mix(3.4, 5.0, hash12(cell + 9.1)));
  h = mix(5.5, 12.0, hash12(cell + 12.7));
  if (acropolisOutline(cityUnrot(ctr)) < 14.0 + max(hsz.x, hsz.y)) return 0.0;
  return step(hash12(cell + 17.3), 0.93);
}
float citySDF(vec3 p) {
  if (p.y > CITY_Y + 11.0) return p.y - CITY_Y - 11.0 + 0.8;
  vec2 c = cityRot(p.xz) / CITY_CELL;
  vec2 cell = floor(c);
  vec2 f = fract(c);
  float d = min(min(f.x, 1.0 - f.x), min(f.y, 1.0 - f.y)) * CITY_CELL;
  vec2 ctr; vec2 hsz; float h;
  if (cityCell(cell, ctr, hsz, h) > 0.5) {
    vec3 q = vec3((c.x - cell.x) * CITY_CELL - (ctr.x - (cell.x + 0.5) * CITY_CELL), p.y - CITY_Y,
                  (c.y - cell.y) * CITY_CELL - (ctr.y - (cell.y + 0.5) * CITY_CELL));
    d = min(d, sdBox(q - vec3(0.0, h * 0.5, 0.0), vec3(hsz.x, h * 0.5, hsz.y)));
  }
  return min(d * 0.82, 9.0);
}
float landscapeSDF(vec3 p) {
  return min(acropolisSDF(p), min((p.y - CITY_Y) * 0.86, citySDF(p)));
}

float sdPlainColumn(vec3 p, vec2 xz, float bY, float h, float r0, float r1) {
  vec3 q = p - vec3(xz.x, bY, xz.y);
  float env = max(max(-q.y - 0.2, q.y - h - 0.2), length(q.xz) - r0 * 1.7);
  if (env > 0.4) return env;
  float d = sdCappedConeY(q, 0.0, h - 0.30, r0, r1 * 0.92);
  d = min(d, sdBox(q - vec3(0.0, h - 0.14, 0.0), vec3(r1 * 1.25, 0.15, r1 * 1.25)));
  return min(d, sdCappedCylinderY(q, r0 * 1.14, 0.0, 0.13));
}
const int N_OLIVES = 6;
const vec4 OLIVES[6] = vec4[6](
  vec4(-58.0, 6.0, 1.05, 0.3), vec4(-60.0, 34.0, 0.95, 2.4),
  vec4(-22.0, 52.0, 0.92, 2.9), vec4(52.0, 42.0, 1.00, 1.2),
  vec4(62.0, 16.0, 1.12, 3.3), vec4(56.0, -36.0, 0.94, 5.0)
);
float oliveSDF(vec3 p) {
  float ob = max(max(abs(p.x - 3.0) - 68.0, abs(p.z - 8.0) - 48.0),
                 max((GROUND_Y - 0.3) - p.y, p.y - (GROUND_Y + 8.0)));
  if (ob > 1.0) return ob * 0.82;
  float best = 1e5; vec4 o = OLIVES[0];
  int nOlive = loopCount(float(N_OLIVES));
  for (int i = 0; i < nOlive; i++) {
    vec2 dd = p.xz - OLIVES[i].xy;
    float d2 = dot(dd, dd) / (OLIVES[i].z * OLIVES[i].z);
    if (d2 < best) { best = d2; o = OLIVES[i]; }
  }
  vec2 dxz = p.xz - o.xy; float sc = o.z;
  float bound = max(length(dxz) - 5.2 * sc, max((GROUND_Y - 0.2) - p.y, p.y - (GROUND_Y + 7.4 * sc)));
  if (bound > 1.2) return bound * 0.82;
  vec3 q = vec3(dxz.x, p.y - GROUND_Y, dxz.y) / sc;
  float tr = sdCapsule(q, vec3(0.0, -0.05, 0.0), vec3(0.28, 1.05, 0.1), 0.36);
  tr = min(tr, sdCapsule(q, vec3(0.28, 1.05, 0.1), vec3(-0.14, 2.15, 0.26), 0.26));
  tr = min(tr, sdCapsule(q, vec3(-0.14, 2.15, 0.26), vec3(0.16, 2.8, -0.06), 0.20));
  tr = min(tr, min(sdCapsule(q, vec3(0.08, 1.8, 0.12), vec3(-0.95, 2.5, 0.42), 0.12),
                  sdCapsule(q, vec3(0.08, 1.85, 0.12), vec3(0.95, 2.45, -0.48), 0.12)));
  float can = sdEllipsoid(q - vec3(0.10, 3.85, 0.0), vec3(2.05, 1.25, 1.85));
  can = min(can, sdEllipsoid(q - vec3(-1.30, 3.55, 0.45), vec3(1.35, 1.00, 1.25)));
  can = min(can, sdEllipsoid(q - vec3(1.40, 3.65, -0.35), vec3(1.30, 1.00, 1.20)));
  can = min(can, sdEllipsoid(q - vec3(0.15, 4.65, -0.15), vec3(1.25, 0.95, 1.15)));
  can = min(can, sdEllipsoid(q - vec3(0.20, 3.60, 1.15), vec3(1.20, 0.85, 1.05)));
  return min(tr * 0.9, can * 0.86) * sc * 0.88;
}
float propylaeaSDF(vec3 p) {
  float bb = sdBox(p - vec3(0.0, 5.6, 80.0), vec3(23.8, 7.4, 15.4));
  if (bb > 2.0) return bb * 0.85;
  float d = min(sdBox(p - vec3(0.0, -1.02, 80.0), vec3(23.0, 0.33, 14.2)),
                sdBox(p - vec3(0.0, -0.36, 80.0), vec3(21.8, 0.36, 13.2)));
  d = min(d, min(sdBox(p - vec3(-8.35, 4.7, 80.0), vec3(0.62, 4.7, 11.2)),
                sdBox(p - vec3( 8.35, 4.7, 80.0), vec3(0.62, 4.7, 11.2))));
  if (p.z > 89.2 && p.z < 91.2 && abs(p.x) < 8.2 && p.y < 5.3) {
    float ci = clamp(floor((p.x + 7.2) / 3.6 + 0.5), 0.0, 4.0);
    d = min(d, sdBox(p - vec3(-7.2 + ci * 3.6, 2.55, 90.2), vec3(0.85, 2.55, 0.55)));
  }
  d = min(d, sdBox(p - vec3(0.0, 7.20, 90.2), vec3(8.9, 2.20, 0.55)));
  d = min(d, sdBox(p - vec3(0.0, 9.05, 80.0), vec3(9.25, 0.50, 12.65)));
  d = min(d, max(sdGable2D(vec2(p.x, p.y - 9.45), 9.55, 2.35), abs(p.z - 80.0) - 12.35) * 0.9);
  for (int s = -1; s <= 1; s += 2) {
    float cx = float(s) * 16.1;
    d = min(d, sdBox(p - vec3(cx, 2.75, 82.2), vec3(6.2, 2.75, 8.1)));
    d = min(d, sdBox(p - vec3(cx, 5.82, 82.0), vec3(6.55, 0.34, 8.55)));
  }
  if (p.z < 70.5 || p.z > 89.5) {
    float ci = clamp(floor(p.x / 2.96 + 3.0), 0.0, 5.0);
    float colx = (ci - 2.5) * 2.96;
    d = min(d, sdPlainColumn(p, vec2(colx, 67.6), 0.0, 8.55, 0.78, 0.62));
    d = min(d, sdPlainColumn(p, vec2(colx, 92.4), 0.0, 8.55, 0.78, 0.62));
  }
  return d * 0.86;
}
float erechtheionSDF(vec3 p) {
  float bb = sdBox(p - vec3(40.0, 5.0, -6.0), vec3(11.5, 7.5, 15.5));
  if (bb > 2.0) return bb * 0.85;
  float d = min(sdBox(p - vec3(40.0, -1.02, -6.0), vec3(10.2, 0.33, 13.2)),
                sdBox(p - vec3(40.0, -0.345, -6.0), vec3(9.4, 0.345, 12.5)));
  d = min(d, sdBox(p - vec3(40.0, 4.0, -6.0), vec3(5.2, 4.0, 9.2)));
  d = min(d, sdBox(p - vec3(40.0, 8.18, -6.0), vec3(5.5, 0.36, 9.5)));
  d = min(d, max(sdGable2D(vec2(p.x - 40.0, p.y - 8.5), 5.65, 1.95), abs(p.z + 6.0) - 9.7) * 0.9);
  d = min(d, min(sdBox(p - vec3(40.0, 8.15, -15.4), vec3(4.9, 0.35, 1.7)),
                min(sdBox(p - vec3(46.7, 7.12, -6.0), vec3(2.3, 0.31, 5.25)),
                    sdBox(p - vec3(45.5, 7.50, -6.0), vec3(3.5, 0.16, 5.6)))));
  if (p.z < -14.4) {
    float ci = clamp(floor((p.x - 40.0) / 2.75 + 2.0), 0.0, 3.0);
    d = min(d, sdPlainColumn(p, vec2(40.0 + (ci - 1.5) * 2.75, -16.1), 0.0, 7.9, 0.40, 0.34));
  }
  if (p.x > 45.4) {
    float ci = clamp(floor((p.z + 6.0) / 2.55 + 2.0), 0.0, 3.0);
    d = min(d, sdPlainColumn(p, vec2(47.6, -6.0 + (ci - 1.5) * 2.55), 0.0, 6.85, 0.38, 0.32));
  }
  if (p.x < 36.0 && p.x > 30.4 && p.z > -13.6 && p.z < -4.4 && p.y < 3.3) {
    d = min(d, min(sdBox(p - vec3(33.25, 0.15, -9.0), vec3(1.85, 0.15, 4.3)),
                  sdBox(p - vec3(32.6, 2.82, -9.0), vec3(1.95, 0.36, 4.35))));
    float cj = clamp(floor((p.z + 12.90) / 1.30), 0.0, 5.0);
    vec3 q = p - vec3(32.45, 0.30, -12.25 + cj * 1.30);
    float fig = min(sdCapsule(q, vec3(0.0, 0.0, 0.0), vec3(0.0, 1.85, 0.0), 0.28),
                    sdEllipsoid(q - vec3(0.0, 2.12, 0.0), vec3(0.13, 0.16, 0.12)));
    d = min(d, min(fig, sdCapsule(q, vec3(0.0, 1.75, 0.0), vec3(0.0, 2.42, 0.0), 0.14)));
  }
  return d * 0.85;
}
float nikeSDF(vec3 p) {
  float bb = sdBox(p - vec3(-33.0, 3.0, 67.5), vec3(9.4, 5.6, 9.6));
  if (bb > 2.0) return bb * 0.85;
  float d = min(sdBox(p - vec3(-33.0, -0.45, 67.5), vec3(8.4, 0.90, 8.4)),
                sdBox(p - vec3(-33.0, 0.44, 67.5), vec3(8.65, 0.14, 8.65)));
  d = min(d, min(sdBox(p - vec3(-33.0, 0.55, 67.5), vec3(6.4, 0.12, 7.2)),
                sdBox(p - vec3(-33.0, 2.75, 67.5), vec3(2.55, 2.10, 4.1))));
  d = min(d, sdBox(p - vec3(-33.0, 5.02, 67.5), vec3(3.62, 0.33, 5.55)));
  d = min(d, max(sdGable2D(vec2(p.x + 33.0, p.y - 5.35), 3.58, 1.25), abs(p.z - 67.5) - 5.5) * 0.9);
  if (p.z < 63.8 || p.z > 71.2) {
    float ci = clamp(floor((p.x + 33.0) / 1.90 + 2.0), 0.0, 3.0);
    float colx = -33.0 + (ci - 1.5) * 1.90;
    d = min(d, sdPlainColumn(p, vec2(colx, 62.55), 0.62, 4.15, 0.34, 0.29));
    d = min(d, sdPlainColumn(p, vec2(colx, 72.45), 0.62, 4.15, 0.34, 0.29));
  }
  return d * 0.85;
}
float acropolisStructuresSDF(vec3 p) {
  float ob = sdBox(p - vec3(3.0, 6.0, 28.0), vec3(69.0, 8.2, 70.0));
  if (ob > 2.0) return ob * 0.80;
  return min(min(propylaeaSDF(p), erechtheionSDF(p)), min(nikeSDF(p), oliveSDF(p)));
}

float mapScene(vec3 p) {
  float d = landscapeSDF(p);

  // The architecture only needs evaluation inside a generous envelope.
  // Must contain all architecture, including the raking cornices (z ~ +/-39.1)
  // and the apex acroteria (y ~ 18.3). A too-tight envelope let rays skip the
  // cornice and roof edges, which showed up as dotted, jagged outlines.
  float envelope = sdBox(p - vec3(0.0, 8.4, 0.0), vec3(18.0, 10.2, 39.4));
  if (envelope > 2.0) {
    d = min(d, acropolisStructuresSDF(p));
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
  // The plateau shadow plane is finite: points on the cliff or the city
  // below must not start "inside" the ground and lose the sun.
  float d = acropolisOutline(p.xz) < 0.0 ? p.y - GROUND_Y : 60.0;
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
  // Simplified massing for the temple is shared with the main field; loops use
  // runtime bounds so they stay compact during shader compilation.
  if (p.y < COL_H + 0.5 && abs(p.x) < 16.0 && abs(p.z) < 34.4) {
    int nFront = loopCount(8.0);
    for (int i = 0; i < nFront; i++) {
      float x = (float(i) - 3.5) * COL_SPACING;
      d = min(d, sdCappedCylinderY(p - vec3(x, 0.0, -COL_Z0), 0.95, 0.0, COL_H - 0.25));
      d = min(d, sdCappedCylinderY(p - vec3(x, 0.0,  COL_Z0), 0.95, 0.0, COL_H - 0.25));
    }
    int nFlank = loopCount(15.0);
    for (int j = 0; j < nFlank; j++) {
      float z = -COL_Z0 + float(j + 1) * COL_SPACING;
      d = min(d, sdCappedCylinderY(p - vec3(-COL_XSIDE, 0.0, z), 0.95, 0.0, COL_H - 0.25));
      d = min(d, sdCappedCylinderY(p - vec3( COL_XSIDE, 0.0, z), 0.95, 0.0, COL_H - 0.25));
    }
  }

  // The front and rear porches have their own inner order.
  if (p.y < COL_H && abs(p.x) < 9.2) {
    int innerCount = loopCount(6.0);
    for (int i = 0; i < innerCount; i++) {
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
  float hz = 1.0 - smoothstep(0.0, 0.24, up);
  vec3 warm = mix(uSkyHorizon, vec3(0.99, 0.80, 0.58), 0.38);
  col = mix(col, warm, hz * 0.36);
  float sunAmount = max(dot(rd, uSunDir), 0.0);
  col += uSunColor * (pow(sunAmount, 8.0) * 0.10 + pow(sunAmount, 48.0) * 0.24
                    + pow(sunAmount, 650.0) * 2.2 + pow(sunAmount, 2800.0) * 10.0);
  if (rd.y > 0.015) {
    vec2 skyUv = rd.xz / (rd.y + 0.22);
    float base = fbm(vec3(skyUv * 1.35, 2.4), 3);
    float detail = fbm(vec3(skyUv * 3.6 + 2.0, 6.8), 2);
    float cloud = smoothstep(0.54, 0.68, base + detail * 0.24 - 0.02) * smoothstep(0.02, 0.16, rd.y);
    if (cloud > 0.002) {
      vec2 sunUv = normalize(uSunDir.xz + vec2(1e-4)) * 0.11;
      float lit = clamp(0.56 + (base - fbm(vec3((skyUv + sunUv) * 1.35, 2.4), 2)) * 4.0, 0.10, 1.0);
      vec3 ccol = mix(mix(uSkyZenith * 1.15, vec3(0.55, 0.55, 0.57), 0.65),
                      uSunColor * 0.94 + vec3(0.32, 0.22, 0.13), lit);
      col = mix(col, mix(ccol, warm, 0.20 * (1.0 - up)), cloud * 0.80);
    }
  }
  if (rd.y > -0.02 && rd.y < 0.25) {
    float az = atan(rd.z, rd.x);
    float r1 = 0.078 + 0.032 * sin(az * 1.4 + 0.6) + 0.020 * sin(az * 3.7 + 1.2) + 0.010 * sin(az * 9.0 + 0.3);
    float r2 = 0.044 + 0.022 * sin(az * 2.1 + 2.4) + 0.014 * sin(az * 5.3 + 0.7) + 0.008 * sin(az * 12.0 + 1.1);
    float r3 = 0.021 + 0.011 * sin(az * 3.3 + 0.9) + 0.008 * sin(az * 7.7 + 2.2);
    col = mix(mix(uSkyHorizon, vec3(0.38, 0.46, 0.55), 0.48), col, smoothstep(r1, r1 + 0.006, rd.y));
    col = mix(mix(uSkyHorizon, vec3(0.27, 0.34, 0.32), 0.58), col, smoothstep(r2, r2 + 0.006, rd.y));
    col = mix(mix(uSkyHorizon, vec3(0.21, 0.26, 0.18), 0.62), col, smoothstep(r3, r3 + 0.005, rd.y));
  }
  if (rd.y < 0.0) {
    float az = atan(rd.z, rd.x);
    vec3 land = mix(vec3(0.145, 0.150, 0.098), uSkyHorizon, 0.16);
    land *= 0.80 + 0.38 * vnoise(vec3(az * 6.0, rd.y * 80.0, 3.0));
    col = mix(land, col, smoothstep(-0.055, 0.0, rd.y));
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


// -----------------------------------------------------------------------------
// Lighting and shading
// -----------------------------------------------------------------------------
float softShadow(vec3 ro, vec3 rd, float tmin, float tmax, float k) {
  float result = 1.0;
  float t = tmin;
  for (int i = 0; i < 32; i++) {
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

// -----------------------------------------------------------------------------
// Acropolis monuments, landscape and Athens materials
// -----------------------------------------------------------------------------
bool acropolisStructuresMaterial(vec3 p, vec3 n, out vec3 albedo, out float roughness, out float metalness) {
  albedo = vec3(0.45); roughness = 0.60; metalness = 0.0;
  bool propy = p.z > 65.0 && p.z < 95.5 && abs(p.x) < 23.9 && p.y > GROUND_Y - 0.05 && p.y < 12.7;
  bool erech = p.x > 30.0 && p.x < 51.2 && p.z > -20.2 && p.z < 8.2 && p.y > GROUND_Y - 0.05 && p.y < 11.6;
  bool nike = p.x > -41.9 && p.x < -24.1 && p.z > 58.4 && p.z < 76.6 && p.y > GROUND_Y - 0.05 && p.y < 7.6;
  if (!(propy || erech || nike)) return false;
  vec3 c = pentelic(p) * 0.86;
  c *= 0.80 + 0.30 * fbm(p * 0.55 + 3.0, 2) - 0.28 * (1.0 - smoothstep(GROUND_Y, 1.6, p.y));
  float coord = abs(n.x) > abs(n.z) ? p.z : p.x;
  bool frieze = (propy && ((abs(p.x) < 9.9 && abs(p.z - 80.0) < 12.9 && p.y > 8.56 && p.y < 9.36) ||
                           (abs(p.x) > 9.8 && abs(p.x) < 22.8 && p.z > 73.0 && p.z < 91.0 && p.y > 5.52 && p.y < 6.04))) ||
                (erech && p.y > 7.76 && p.y < 8.24 && abs(p.x - 40.0) < 5.65 && abs(p.z + 6.0) < 9.65) ||
                (nike && p.y > 4.68 && p.y < 5.16 && abs(p.x + 33.0) < 3.7 && abs(p.z - 67.5) < 5.65);
  frieze = frieze && abs(n.y) < 0.65;
  if (frieze) {
    float cell = fract(coord / 1.45 + 0.5);
    float trig = smoothstep(0.28, 0.36, cell) * smoothstep(0.72, 0.64, cell);
    c = mix(mix(vec3(0.032, 0.075, 0.170), vec3(0.185, 0.048, 0.033), trig), vec3(0.06, 0.09, 0.14), erech ? 0.35 : 0.0);
    roughness = 0.66;
  } else if ((propy && (abs(p.z - 67.85) < 0.55 || abs(p.z - 92.15) < 0.55) && abs(p.x) < 9.4 && p.y > 9.5 && p.y < 11.7 && abs(n.z) > 0.35) ||
             (nike && (abs(p.z - 62.0) < 0.45 || abs(p.z - 73.0) < 0.45) && abs(p.x + 33.0) < 3.45 && p.y > 5.38 && p.y < 6.7 && abs(n.z) > 0.3)) {
    c = mix(vec3(0.030, 0.058, 0.130), vec3(0.46, 0.43, 0.37), 0.28);
  } else if (nike && p.y < 0.74) {
    vec2 bs = vec2(p.x + p.z * 0.34 + 40.0, p.y + 2.0);
    float row = floor(bs.y / 0.46); bs.x += 0.55 * mod(row, 2.0);
    vec2 f2 = fract(bs / vec2(1.25, 0.46));
    c = mix(c * vec3(0.79, 0.77, 0.71), c, 0.42 + 0.58 * (1.0 - max(smoothstep(0.90, 0.99, f2.x), smoothstep(0.88, 0.97, f2.y))));
  }
  albedo = c;
  return true;
}

bool oliveMaterial(vec3 p, vec3 n, out vec3 albedo, out float roughness, out float metalness) {
  albedo = vec3(0.1); roughness = 0.88; metalness = 0.0;
  if (p.y < GROUND_Y - 0.2) return false;
  float best = 18.49; vec4 o = OLIVES[0];
  int nOlive = loopCount(float(N_OLIVES));
  for (int i = 0; i < nOlive; i++) {
    vec2 dd = p.xz - OLIVES[i].xy;
    float d2 = dot(dd, dd) / (OLIVES[i].z * OLIVES[i].z);
    if (d2 < best) { best = d2; o = OLIVES[i]; }
  }
  if (best >= 18.49) return false;
  vec2 dxz = p.xz - o.xy; float sc = o.z;
  vec3 q = vec3(dxz.x, p.y - GROUND_Y, dxz.y) / sc;
  if (length((q - vec3(0.15, 3.95, 0.0)) / vec3(2.85, 2.05, 2.55)) < 1.08) {
    vec3 leaf = mix(vec3(0.034, 0.052, 0.028), vec3(0.165, 0.192, 0.112), fbm(q * 2.4 + 3.0, 2) * 0.70 + vnoise(q * 6.5) * 0.30);
    albedo = mix(leaf, vec3(0.235, 0.262, 0.185), smoothstep(0.64, 0.88, vnoise(q * 9.0)) * 0.30);
    roughness = 0.90; return true;
  }
  if (length(q.xz) < 1.25 && q.y < 3.85) {
    float twist = 0.5 + 0.5 * sin(atan(q.z, q.x) * 3.0 + q.y * 2.4);
    albedo = mix(vec3(0.095, 0.082, 0.066), vec3(0.225, 0.195, 0.150), twist * 0.6 + 0.25 * vnoise(q * 3.0));
    roughness = 0.90; return true;
  }
  return false;
}

bool landscapeMaterial(vec3 p, vec3 n, out vec3 albedo, out float roughness, out float metalness) {
  albedo = vec3(0.3); roughness = 0.9; metalness = 0.0;
  if (p.y < GROUND_Y + 0.12) {
    float drop = max(GROUND_Y - p.y, 0.0);
    if (acropolisOutline(p.xz) - acropolisWiden(drop) < 1.5) {
      if (p.y > -0.13) return false;
      if (abs(p.x) < 17.2 && abs(p.z) < 36.8 && p.y > GROUND_Y - 0.08) {
        albedo = limestoneGround(p); roughness = 0.92; return true;
      }
      if (p.y > GROUND_Y - 0.30) {
        vec3 rock = mix(vec3(0.195, 0.172, 0.138), vec3(0.40, 0.358, 0.285), fbm(p * 0.34, 2));
        rock *= 0.78 + 0.38 * vnoise(p * 1.15);
        rock = mix(rock, rock * vec3(0.78, 0.78, 0.74), smoothstep(0.55, 0.82, fbm(p * 0.8 + 2.0, 2)) * 0.4);
        vec3 dirt = mix(vec3(0.125, 0.094, 0.060), vec3(0.255, 0.198, 0.125), vnoise(p * 0.35));
        vec3 col = mix(rock, dirt, smoothstep(0.38, 0.68, fbm(vec3(p.xz * 0.075, 5.0), 2)) * 0.78);
        float grass = smoothstep(0.43, 0.66, fbm(vec3(p.xz * 0.10, 9.0), 2)) * smoothstep(0.15, 0.55, n.y);
        col = mix(col, mix(vec3(0.078, 0.110, 0.040), vec3(0.185, 0.205, 0.072), vnoise(p * 0.7)), grass * 0.72);
        float nearT = 1.0 - smoothstep(12.0, 25.0, max(abs(p.x) - 15.0, abs(p.z) - 36.0));
        vec3 pave = mix(vec3(0.36, 0.335, 0.285), vec3(0.57, 0.53, 0.445), fbm(p * 0.6, 2));
        vec2 pj = abs(fract(p.xz / vec2(2.6, 2.1)) - 0.5);
        pave = mix(pave * 0.72, pave, 1.0 - smoothstep(0.43, 0.485, max(pj.x, pj.y)) * 0.55);
        col = mix(col, pave, nearT * 0.82);
        float way = (1.0 - smoothstep(4.2, 6.8, abs(p.x))) * smoothstep(38.0, 44.0, p.z) * (1.0 - smoothstep(64.0, 72.0, p.z));
        albedo = mix(col, vec3(0.40, 0.37, 0.31) * (0.84 + 0.30 * vnoise(p * 0.9)), way * 0.68);
      } else {
        float strata = 0.5 + 0.5 * sin(p.y * 0.52 + fbm(p * 0.10, 2) * 4.2);
        vec3 rock = mix(vec3(0.105, 0.088, 0.068), vec3(0.455, 0.388, 0.278), strata * 0.74 + 0.14);
        rock *= 0.56 + 0.76 * fbm(vec3(p.x * 0.5, p.y * 0.66, p.z * 0.5), 2);
        float veg = smoothstep(0.28, 0.72, n.y) * smoothstep(0.30, 0.62, fbm(p * 0.13 + 7.0, 2));
        albedo = mix(rock, mix(vec3(0.052, 0.082, 0.038), vec3(0.160, 0.180, 0.078), vnoise(p * 0.45)), veg * 0.85);
      }
      roughness = 0.90; return true;
    }
  }
  if (p.y > CITY_Y - 2.2 && p.y < CITY_Y + 13.0) {
    if (p.y < CITY_Y + 0.36) {
      vec3 earth = mix(vec3(0.225, 0.205, 0.165), vec3(0.370, 0.330, 0.260), fbm(p * 0.07, 2));
      earth *= 0.84 + 0.30 * vnoise(p * 0.55);
      float green = smoothstep(0.54, 0.80, fbm(vec3(p.xz * 0.032, 3.0), 2));
      albedo = mix(earth, vec3(0.14, 0.17, 0.08), green * 0.55);
      roughness = 0.92; return true;
    }
    vec2 xzr = cityRot(p.xz);
    vec2 cell = floor(xzr / CITY_CELL);
    vec2 ctr; vec2 hsz; float h;
    if (cityCell(cell, ctr, hsz, h) > 0.5) {
      vec2 loc = xzr - ctr;
      if (abs(loc.x) <= hsz.x + 0.45 && abs(loc.y) <= hsz.y + 0.45 && p.y < CITY_Y + h + 0.6) {
        if (n.y > 0.5) {
          vec3 tile = mix(vec3(0.30, 0.115, 0.055), vec3(0.52, 0.235, 0.105), hash12(cell + 31.1));
          tile *= 0.84 + 0.26 * vnoise(p * 0.8);
          if (hash12(cell + 23.9) > 0.72) tile = mix(vec3(0.45, 0.43, 0.38), vec3(0.63, 0.59, 0.51), vnoise(p * 0.6));
          albedo = tile; roughness = 0.86; return true;
        }
        vec2 nr = cityRot(n.xz);
        float u = abs(nr.x) > abs(nr.y) ? loc.y : loc.x;
        vec3 wall = mix(vec3(0.43, 0.405, 0.35), vec3(0.66, 0.61, 0.51), hash12(cell + 41.0) * 0.4 + 0.2 * vnoise(p * 0.4));
        float fx = abs(fract(u / 2.6) - 0.5), fy = fract((p.y - CITY_Y - 0.8) / 3.0);
        float win = step(fx, 0.19) * step(0.24, fy) * step(fy, 0.66) * step(0.55, p.y - CITY_Y);
        wall = mix(wall, vec3(0.055, 0.065, 0.075), win * 0.82);
        wall *= 0.76 + 0.30 * smoothstep(0.0, 3.0, p.y - CITY_Y);
        albedo = wall; roughness = 0.88; return true;
      }
    }
    albedo = mix(vec3(0.24, 0.22, 0.18), vec3(0.36, 0.32, 0.26), vnoise(p * 0.2));
    roughness = 0.92; return true;
  }
  return false;
}

void materialAt(vec3 p, vec3 n, out vec3 albedo, out float roughness, out float metalness, out bool interior) {
  float r = length(p.xz);
  interior = false;
  roughness = 0.66;
  metalness = 0.0;

  {
    vec3 envc;
    float envr;
    float envm;
    if (acropolisStructuresMaterial(p, n, envc, envr, envm)) {
      albedo = envc;
      roughness = envr;
      metalness = envm;
      return;
    }
    if (oliveMaterial(p, n, envc, envr, envm)) {
      albedo = envc;
      roughness = envr;
      metalness = envm;
      return;
    }
    if (landscapeMaterial(p, n, envc, envr, envm)) {
      albedo = envc;
      roughness = envr;
      metalness = envm;
      return;
    }
  }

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
    // Sky fill and warm bounce from the Acropolis rock keep shaded marble,
    // metopes and column shafts legible on the north and west sides.
    float upF = clamp(n.y * 0.5 + 0.5, 0.0, 1.0);
    ambient += albedo * mix(vec3(0.235, 0.19, 0.135), vec3(0.125, 0.14, 0.17), upF)
             * (0.45 + 0.55 * (1.0 - shadow)) * ao * 0.84;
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
    float fog = 1.0 - exp(-pow(t * 0.0042, 2.1));
    vec3 haze = mix(uSkyHorizon, vec3(0.46, 0.45, 0.38), 0.58) * 0.80;
    color = mix(color, haze, clamp(fog, 0.0, 0.34));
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
  const float maxDist = 520.0;

  for (int i = 0; i < 360; i++) {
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

  if (any(isnan(color)) || any(isinf(color))) color = vec3(0.20, 0.19, 0.16);
  fragColor = vec4(clamp(color, 0.0, 120.0), 1.0);
}
