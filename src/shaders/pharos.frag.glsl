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
// Pharos of Alexandria — dimensions in metres
// A three-tier Hellenistic lighthouse on a rocky island: a battered square
// limestone tower, an octagonal gallery and a colonnaded lantern with a fire.
// -----------------------------------------------------------------------------
const float WATER_Y = 0.0;
const float BASE_Y = 3.2;
const float SQ_TOP = 35.2;
const float OCT_TOP = 63.2;
const float CYL_TOP = 79.2;
const float LANTERN_TOP = 88.4;
const float ROOF_TOP = 92.8;
const float STATUE_TOP = 102.8;
const float SQ_HW0 = 14.2;
const float SQ_HW1 = 12.5;
const float OCT_R0 = 10.6;
const float OCT_R1 = 9.3;
const float CYL_R0 = 6.5;
const float CYL_R1 = 5.8;
const float CAUSEWAY_TOP = 3.2;

// -----------------------------------------------------------------------------
// Noise and distance helpers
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

vec3 rotY(vec3 p, float a) {
  float cs = cos(a);
  float sn = sin(a);
  return vec3(cs * p.x + sn * p.z, p.y, -sn * p.x + cs * p.z);
}

float sdArch2D(vec2 q, float halfWidth, float spring, float radius) {
  float top = spring + sqrt(max(0.0, radius * radius - q.x * q.x));
  return max(abs(q.x) - halfWidth, q.y - top);
}

// An octagonal prism: the intersection of two squares, one rotated 45 degrees.
float sdOctPrism(vec3 p, float hw, float y0, float y1) {
  vec2 q = abs(p.xz);
  float d1 = max(q.x, q.y) - hw;
  vec2 qr = abs(vec2(p.x + p.z, p.z - p.x)) * 0.70710678;
  float d2 = max(qr.x, qr.y) - hw;
  return max(max(d1, d2), max(y0 - p.y, p.y - y1));
}

float sdSquareRing(vec3 p, float halfSize, float thick, float y0, float y1) {
  vec2 q = abs(p.xz);
  float d = abs(max(q.x, q.y) - halfSize) - thick;
  return max(max(d, y0 - p.y), p.y - y1);
}

float sdCylRing(vec3 p, float radius, float thick, float y0, float y1) {
  float d = abs(length(p.xz) - radius) - thick;
  return max(max(d, y0 - p.y), p.y - y1);
}

float hwAt(float y) {
  float t = clamp((y - BASE_Y) / (SQ_TOP - BASE_Y), 0.0, 1.0);
  return mix(SQ_HW0, SQ_HW1, t);
}

float octRAt(float y) {
  float t = clamp((y - SQ_TOP) / (OCT_TOP - SQ_TOP), 0.0, 1.0);
  return mix(OCT_R0, OCT_R1, t);
}

float cylRAt(float y) {
  float t = clamp((y - OCT_TOP) / (CYL_TOP - OCT_TOP), 0.0, 1.0);
  return mix(CYL_R0, CYL_R1, t);
}

float palmBaseY(vec2 xz) {
  return length(xz) < 36.0 ? 3.2 : 2.35;
}

// -----------------------------------------------------------------------------
// Island, sea and shore
// -----------------------------------------------------------------------------
float islandHeight(vec2 xz) {
  float r = length(xz);
  float n = fbm(vec3(xz * 0.085, 1.0), 3);
  float h = -3.4 + 0.45 * n;
  // Low rocky apron around a raised limestone precinct at 3.2 m.
  float apron = smoothstep(48.0, 31.0, r);
  float shelf = mix(-3.2, 1.9 + 0.9 * n, apron);
  h = max(h, shelf);
  float plateau = smoothstep(31.5, 28.6, r + (n - 0.5) * 1.4);
  h = max(h, mix(-0.6, 3.2, plateau));
  // The low Alexandrian shore, with the city terrace behind it.
  float shore = smoothstep(86.0, 102.0, xz.y);
  float sh = mix(-3.0, 2.35, shore);
  sh += (n - 0.5) * 0.30 * shore;
  h = max(h, sh);
  return h;
}

float terrainSDF(vec3 p) {
  return (p.y - islandHeight(p.xz)) * 0.55;
}

float waterSDF(vec3 p) {
  float h = islandHeight(p.xz);
  return max(p.y - WATER_Y, h + 0.06);
}

// -----------------------------------------------------------------------------
// The lighthouse
// -----------------------------------------------------------------------------
float squareTierSDF(vec3 p) {
  float y = p.y;
  float bb = sdBox(p - vec3(0.0, (BASE_Y + SQ_TOP) * 0.5, 0.0), vec3(15.6, (SQ_TOP - BASE_Y) * 0.5 + 1.4, 15.6));
  if (bb > 1.0) return bb * 0.94;
  float d = 1e5;
  // Eight courses with a slight batter.
  for (int i = 0; i < 8; i++) {
    float f0 = float(i) / 8.0;
    float f1 = float(i + 1) / 8.0;
    float y0 = BASE_Y + f0 * (SQ_TOP - BASE_Y);
    float y1 = BASE_Y + f1 * (SQ_TOP - BASE_Y);
    float hw = mix(SQ_HW0, SQ_HW1, f0);
    d = min(d, sdBox(p - vec3(0.0, (y0 + y1) * 0.5, 0.0), vec3(hw, (y1 - y0) * 0.5 + 0.01, hw)));
    if (i < 7) d = min(d, sdBox(p - vec3(0.0, y1, 0.0), vec3(hw + 0.16, 0.09, hw + 0.16)));
  }
  // Plinth and top cornice.
  d = min(d, sdBox(p - vec3(0.0, BASE_Y + 0.32, 0.0), vec3(SQ_HW0 + 0.55, 0.32, SQ_HW0 + 0.55)));
  d = min(d, sdBox(p - vec3(0.0, SQ_TOP + 0.22, 0.0), vec3(SQ_HW1 + 0.62, 0.22, SQ_HW1 + 0.62)));

  // Corner pilasters, following the batter in three stacked blocks.
  for (int s = 0; s < 4; s++) {
    float sx = (s == 0 || s == 3) ? -1.0 : 1.0;
    float sz = (s < 2) ? -1.0 : 1.0;
    for (int j = 0; j < 3; j++) {
      float y0 = BASE_Y + float(j) * 10.0;
      float y1 = min(y0 + 10.0, SQ_TOP);
      float hw = mix(SQ_HW0, SQ_HW1, (y0 - BASE_Y) / (SQ_TOP - BASE_Y));
      vec3 c = vec3(sx * (hw - 0.55), (y0 + y1) * 0.5, sz * (hw - 0.55));
      d = min(d, sdBox(p - c, vec3(1.15, (y1 - y0) * 0.5, 1.15)));
      d = min(d, sdBox(p - vec3(c.x, y1, c.z), vec3(1.35, 0.14, 1.35)));
    }
  }

  // Entrance door on the +Z face, facing the mole.
  float door = sdArch2D(vec2(p.x, p.y - BASE_Y), 2.1, 4.6, 2.1);
  float doorCut = max(door, (SQ_HW1 - 1.35) - p.z);
  doorCut = max(doorCut, abs(p.x) - 3.4);
  d = max(d, -doorCut);

  // Two rows of blind arched windows on each face.
  if (d < 1.2) {
    vec2 aq = abs(p.xz);
    float face = max(aq.x, aq.y);
    float u = (aq.x > aq.y) ? p.z : p.x;
    float hw = hwAt(p.y);
    if (abs(u) < hw - 2.2) {
      float w1 = sdArch2D(vec2(u, p.y - 11.8), 1.05, 2.4, 1.05);
      float w2 = sdArch2D(vec2(u, p.y - 24.2), 1.05, 2.4, 1.05);
      float cut = min(w1, w2);
      cut = max(cut, (hw - 0.55) - face);
      d = max(d, -cut);
    }
  }
  return d * 0.94;
}

float octagonTierSDF(vec3 p) {
  float bb = sdBox(p - vec3(0.0, (SQ_TOP + OCT_TOP) * 0.5, 0.0), vec3(12.0, (OCT_TOP - SQ_TOP) * 0.5 + 1.2, 12.0));
  if (bb > 1.0) return bb * 0.94;
  float d = 1e5;
  for (int i = 0; i < 6; i++) {
    float f0 = float(i) / 6.0;
    float f1 = float(i + 1) / 6.0;
    float y0 = SQ_TOP + f0 * (OCT_TOP - SQ_TOP);
    float y1 = SQ_TOP + f1 * (OCT_TOP - SQ_TOP);
    float hw = mix(OCT_R0, OCT_R1, f0);
    d = min(d, sdOctPrism(p, hw, y0, y1));
    if (i < 5) d = min(d, sdOctPrism(p, hw + 0.14, y1 - 0.08, y1 + 0.08));
  }
  d = min(d, sdOctPrism(p, OCT_R0 + 0.5, SQ_TOP - 0.28, SQ_TOP + 0.28));
  d = min(d, sdOctPrism(p, OCT_R1 + 0.55, OCT_TOP - 0.22, OCT_TOP + 0.28));

  // Windows on each of the eight faces.
  if (d < 1.0) {
    float ang = atan(p.z, p.x);
    float sec = TAU / 8.0;
    float u = (fract(ang / sec + 0.5) - 0.5) * sec * length(p.xz);
    float ap = octRAt(p.y);
    float w1 = sdArch2D(vec2(u, p.y - 40.5), 0.85, 2.0, 0.85);
    float w2 = sdArch2D(vec2(u, p.y - 51.5), 0.85, 2.0, 0.85);
    float cut = min(w1, w2);
    cut = max(cut, (ap - 0.5) - length(p.xz));
    d = max(d, -cut);
  }
  return d * 0.94;
}

float cylinderTierSDF(vec3 p) {
  float bb = sdBox(p - vec3(0.0, (OCT_TOP + CYL_TOP) * 0.5, 0.0), vec3(7.6, (CYL_TOP - OCT_TOP) * 0.5 + 1.4, 7.6));
  if (bb > 1.0) return bb * 0.94;
  float d = sdCappedConeY(p, OCT_TOP, CYL_TOP, CYL_R0, CYL_R1);
  d = min(d, sdCappedCylinderY(p, CYL_R0 + 0.55, OCT_TOP - 0.28, OCT_TOP + 0.28));
  d = min(d, sdCappedCylinderY(p, CYL_R1 + 0.6, CYL_TOP - 0.22, CYL_TOP + 0.3));

  // Eight tall windows.
  if (d < 0.9) {
    float ang = atan(p.z, p.x);
    float sec = TAU / 8.0;
    float u = (fract(ang / sec + 0.5) - 0.5) * sec * length(p.xz);
    float w1 = sdArch2D(vec2(u, p.y - 66.8), 0.8, 2.4, 0.8);
    float w2 = sdArch2D(vec2(u, p.y - 74.2), 0.8, 2.0, 0.8);
    float cut = min(w1, w2);
    cut = max(cut, (cylRAt(p.y) - 0.45) - length(p.xz));
    d = max(d, -cut);
  }

  // Sixteen shallow fluting ribs.
  for (int i = 0; i < 16; i++) {
    float a = float(i) * TAU / 16.0;
    vec2 dir = vec2(cos(a), sin(a));
    float tt = dot(p.xz, vec2(-dir.y, dir.x));
    if (abs(tt) < 0.24 && p.y > OCT_TOP + 0.5 && p.y < CYL_TOP - 0.5) {
      vec3 a0 = vec3(dir.x * (cylRAt(OCT_TOP) + 0.04), OCT_TOP + 0.2, dir.y * (cylRAt(OCT_TOP) + 0.04));
      vec3 a1 = vec3(dir.x * (cylRAt(CYL_TOP) + 0.04), CYL_TOP - 0.2, dir.y * (cylRAt(CYL_TOP) + 0.04));
      d = min(d, sdCapsule(p, a0, a1, 0.15));
    }
  }
  return d * 0.94;
}

float lanternSDF(vec3 p) {
  float bb = sdBox(p - vec3(0.0, (CYL_TOP + ROOF_TOP) * 0.5, 0.0), vec3(7.6, (ROOF_TOP - CYL_TOP) * 0.5 + 1.6, 7.6));
  if (bb > 1.0) return bb * 0.92;
  float d = 1e5;
  // Gallery floor.
  d = min(d, sdCappedCylinderY(p, 7.0, CYL_TOP - 0.2, CYL_TOP + 0.3));

  // Eight columns.
  for (int i = 0; i < 8; i++) {
    float a = float(i) * TAU / 8.0 + 0.3927;
    vec2 c = vec2(cos(a), sin(a)) * 4.9;
    d = min(d, sdCappedCylinderY(p - vec3(c.x, 0.0, c.y), 0.3, CYL_TOP + 0.3, LANTERN_TOP));
    d = min(d, sdBox(p - vec3(c.x, CYL_TOP + 0.5, c.y), vec3(0.55, 0.2, 0.55)));
    d = min(d, sdBox(p - vec3(c.x, LANTERN_TOP - 0.3, c.y), vec3(0.6, 0.25, 0.6)));
  }

  // Entablature and pyramidal roof.
  d = min(d, sdCappedCylinderY(p, 5.7, LANTERN_TOP - 0.2, LANTERN_TOP + 0.9));
  d = min(d, sdCappedConeY(p, LANTERN_TOP + 0.9, ROOF_TOP, 5.5, 0.45));
  d = min(d, sdCappedConeY(p, ROOF_TOP, ROOF_TOP + 1.2, 0.35, 0.04));

  // Bronze brazier and fire.
  d = min(d, sdCappedConeY(p, 84.6, 85.8, 1.5, 0.95));
  d = min(d, sdEllipsoid(p - vec3(0.0, 86.7, 0.0), vec3(0.9, 1.5, 0.9)));
  return d * 0.92;
}

float statueSDF(vec3 p) {
  vec3 q = p - vec3(0.0, ROOF_TOP, 0.0);
  float bb = sdBox(q - vec3(0.0, 5.1, 0.0), vec3(2.0, 5.4, 2.0));
  if (bb > 1.0) return bb * 0.9;
  float d = sdBox(q - vec3(0.0, 0.45, 0.0), vec3(1.15, 0.45, 1.15));
  // Robed body.
  d = min(d, sdCappedConeY(q, 0.9, 5.1, 1.05, 0.62));
  d = smin(d, sdEllipsoid(q - vec3(0.0, 5.9, 0.0), vec3(0.62, 0.95, 0.45)), 0.25);
  d = min(d, sdEllipsoid(q - vec3(0.0, 6.9, 0.0), vec3(0.30, 0.38, 0.30)));
  // Right arm raised with a torch, left arm lowered.
  d = min(d, sdCapsule(q, vec3(0.52, 6.25, 0.0), vec3(1.05, 8.2, 0.0), 0.18));
  d = min(d, sdCapsule(q, vec3(1.05, 8.2, 0.0), vec3(0.92, 9.2, 0.0), 0.13));
  d = min(d, sdCapsule(q, vec3(-0.52, 6.25, 0.0), vec3(-0.95, 4.9, 0.1), 0.17));
  // Torch and flame.
  d = min(d, sdCappedConeY(q - vec3(0.92, 9.35, 0.0), 0.0, 0.9, 0.16, 0.05));
  d = min(d, sdEllipsoid(q - vec3(0.92, 9.7, 0.0), vec3(0.16, 0.32, 0.16)));
  // Rayed crown, springing from the brow of the head.
  for (int i = 0; i < 7; i++) {
    float a = float(i) * TAU / 7.0;
    vec3 c = vec3(cos(a) * 0.20, 7.24, sin(a) * 0.20);
    vec3 tip = vec3(cos(a) * 0.92, 7.92, sin(a) * 0.92);
    d = min(d, sdCapsule(q, c, tip, 0.055));
  }
  return d * 0.9;
}

float towerSDF(vec3 p) {
  float env = sdBox(p - vec3(0.0, 52.0, 0.0), vec3(20.0, 52.5, 20.0));
  if (env > 1.5) return env;
  float d = 1e5;
  d = min(d, squareTierSDF(p));
  d = min(d, octagonTierSDF(p));
  d = min(d, cylinderTierSDF(p));
  d = min(d, lanternSDF(p));
  d = min(d, statueSDF(p));
  return d;
}

// -----------------------------------------------------------------------------
// Fortifications, mole and harbour
// -----------------------------------------------------------------------------
float fortSDF(vec3 p) {
  float r = length(p.xz);
  float bound = max(max(r - 32.6, 26.0 - r), max(2.3 - p.y, p.y - 8.2));
  // Keep the early-out above the raymarch epsilon so the bounding shell is
  // never mistaken for a surface.
  if (bound > 0.06) return bound + 0.2;
  // Low limestone precinct wall, so the base tier stays visible from the mole.
  float d = sdCylRing(p, 29.6, 0.9, 2.3, 4.65);
  float ang = atan(p.z, p.x);
  float mf = fract(ang * 26.0 / TAU);
  float merlon = step(0.24, mf) * step(mf, 0.76);
  d = min(d, sdCylRing(p, 29.6, 0.96, 4.65, 4.65 + 0.55 * merlon));
  // Gate toward the mole on the +Z side.
  float gate = sdBox(p - vec3(0.0, 4.0, 29.6), vec3(3.2, 2.5, 2.2));
  d = max(d, -gate);
  // Three low round bastions around the landward arc.
  for (int i = 0; i < 3; i++) {
    float a = PI + float(i) * PI * 0.5;
    vec2 c = vec2(cos(a), sin(a)) * 29.6;
    d = min(d, sdCappedCylinderY(p - vec3(c.x, 0.0, c.y), 2.0, 2.3, 5.5));
    d = min(d, sdCappedConeY(p - vec3(c.x, 0.0, c.y), 5.5, 6.45, 2.25, 0.35));
  }
  return d * 0.9;
}

float causewaySDF(vec3 p) {
  float bb = sdBox(p - vec3(0.0, 1.55, 63.0), vec3(4.8, 2.7, 36.2));
  if (bb > 0.5) return bb * 0.9;
  float d = sdBox(p - vec3(0.0, CAUSEWAY_TOP - 0.15, 63.0), vec3(4.4, 0.15, 36.0));
  d = min(d, sdBox(p - vec3(-4.25, CAUSEWAY_TOP + 0.4, 63.0), vec3(0.22, 0.4, 36.0)));
  d = min(d, sdBox(p - vec3( 4.25, CAUSEWAY_TOP + 0.4, 63.0), vec3(0.22, 0.4, 36.0)));
  // Arched spandrel wall below the deck.
  float wall = sdBox(p - vec3(0.0, 1.1, 63.0), vec3(3.9, 2.0, 35.5));
  float az = abs(mod(p.z - 31.0, 16.0) - 8.0);
  float archR = 5.4;
  float topA = -1.0 + sqrt(max(0.0, archR * archR - az * az));
  float cut = max(az - archR, p.y - topA);
  wall = max(wall, -cut);
  d = min(d, wall);
  return d * 0.9;
}

float quaySDF(vec3 p) {
  float bb = sdBox(p - vec3(0.0, 1.55, 95.0), vec3(201.0, 1.8, 7.0));
  if (bb > 0.5) return bb * 0.9;
  float d = sdBox(p - vec3(0.0, 1.55, 96.0), vec3(200.0, 1.65, 5.5));
  d = min(d, sdBox(p - vec3(0.0, 0.45, 90.6), vec3(200.0, 0.45, 1.2)));
  d = min(d, sdBox(p - vec3(0.0, 0.15, 89.5), vec3(200.0, 0.15, 1.0)));
  return d * 0.9;
}

float rocksSDF(vec3 p) {
  float r = length(p.xz);
  float bb = max(max(r - 50.0, 32.0 - r), max(-2.5 - p.y, p.y - 5.5));
  if (bb > 0.2) return bb * 0.72;
  float d = 1e5;
  for (int i = 0; i < 10; i++) {
    float fi = float(i);
    float a = fi * 2.39996;
    float rr = 34.0 + 5.0 * fract(sin(fi * 7.7) * 437.5);
    vec2 c = vec2(cos(a), sin(a)) * rr;
    float s = 1.1 + 1.4 * fract(sin(fi * 3.3) * 125.5);
    d = min(d, sdEllipsoid(p - vec3(c.x, -0.5 + 0.7 * fract(sin(fi * 9.1) * 43.0), c.y), vec3(s * 1.7, s, s * 1.3)));
  }
  return d * 0.72;
}

// -----------------------------------------------------------------------------
// Alexandria along the shore
// -----------------------------------------------------------------------------
const float CITY_CELL = 15.0;

float citySDF(vec3 p) {
  float bbc = sdBox(p - vec3(0.0, 7.0, 175.0), vec3(203.0, 6.5, 76.0));
  if (bbc > 1.0) return bbc * 0.8;
  vec2 cell0 = floor(p.xz / CITY_CELL);
  float d = 1e5;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 cell = cell0 + vec2(float(i), float(j));
      if (hash12(cell + 2.7) > 0.76) continue;
      vec2 ctr = (cell + 0.5) * CITY_CELL + (vec2(hash12(cell + 7.1), hash12(cell + 11.3)) - 0.5) * 3.0;
      if (ctr.y < 104.0 || abs(ctr.x) < 9.0) continue;
      vec2 hsz = mix(vec2(4.2), vec2(6.8), hash12(cell + 13.7));
      float ground = 2.35;
      float top = ground + mix(3.0, 8.5, hash12(cell + 17.9));
      vec3 q = vec3(p.x - ctr.x, p.y, p.z - ctr.y);
      d = min(d, sdBox(q - vec3(0.0, (ground + top) * 0.5, 0.0), vec3(hsz.x, (top - ground) * 0.5, hsz.y)));
      d = min(d, sdBox(q - vec3(0.0, top + 0.12, 0.0), vec3(hsz.x + 0.25, 0.12, hsz.y + 0.25)));
      if (hash12(cell + 23.1) > 0.80) {
        d = min(d, sdEllipsoid(q - vec3(0.0, top, 0.0), vec3(hsz.x * 0.62, 1.6, hsz.y * 0.62)));
      }
    }
  }
  return d * 0.8;
}

// -----------------------------------------------------------------------------
// Boats in the harbour
// -----------------------------------------------------------------------------
const int N_BOATS = 5;
const vec4 BOATS[5] = vec4[5](
  vec4( 34.0, 48.0,  0.55, 1.00),
  vec4( 64.0, 58.0,  2.10, 0.90),
  vec4(-38.0, 58.0, -1.20, 1.10),
  vec4( 28.0, 84.0,  3.20, 0.85),
  vec4(-56.0, 80.0,  0.20, 0.95)
);

float boatOne(vec3 p, int idx) {
  vec4 bd = BOATS[idx];
  vec3 q = rotY(p - vec3(bd.x, WATER_Y, bd.y), bd.z) / bd.w;
  float bound = sdBox(q - vec3(0.0, 3.6, 0.0), vec3(6.4, 4.6, 2.4));
  if (bound > 1.0) return bound * bd.w;
  float d = 1e5;
  // Hull, cut open at the gunwale.
  float hull = sdEllipsoid(q - vec3(0.0, 0.55, 0.0), vec3(5.2, 1.05, 1.65));
  hull = max(hull, q.y - 1.28);
  float well = sdBox(q - vec3(0.0, 1.16, 0.0), vec3(3.9, 0.16, 1.05));
  hull = max(hull, -well);
  d = min(d, hull);
  d = min(d, sdBox(q - vec3(0.0, 1.18, 0.0), vec3(4.0, 0.07, 1.12)));
  d = min(d, sdBox(q - vec3(-3.4, 1.7, 0.0), vec3(1.1, 0.55, 1.0)));
  // Mast and yard.
  d = min(d, sdCapsule(q, vec3(0.0, 1.1, 0.0), vec3(0.0, 7.8, 0.0), 0.11));
  d = min(d, sdCapsule(q, vec3(-2.8, 6.9, 0.0), vec3(2.8, 6.9, 0.0), 0.07));
  // Bellied square sail.
  if (abs(q.x) < 2.9 && q.y > 2.2 && q.y < 6.9) {
    float billow = 0.45 * sin((q.x + 2.9) / 5.8 * PI) * sin((q.y - 2.2) / 4.7 * PI);
    d = min(d, sdBox(vec3(q.x, q.y - 4.55, q.z - billow), vec3(2.75, 2.3, 0.045)));
  }
  // Steering oar.
  d = min(d, sdCapsule(q, vec3(-4.4, 1.3, 0.7), vec3(-6.2, -0.3, 1.4), 0.07));
  return d * bd.w;
}

float boatField(vec3 p) {
  int best = 0;
  float bd = 1e5;
  for (int i = 0; i < N_BOATS; i++) {
    float dd = length(p.xz - BOATS[i].xy);
    if (dd < bd) { bd = dd; best = i; }
  }
  if (bd > 8.0) return bd - 6.0;
  return boatOne(p, best);
}

float boatShadowField(vec3 p) {
  float d = 1e5;
  for (int i = 0; i < N_BOATS; i++) {
    vec4 bd = BOATS[i];
    vec3 q = rotY(p - vec3(bd.x, WATER_Y, bd.y), bd.z) / bd.w;
    float hull = sdEllipsoid(q - vec3(0.0, 0.55, 0.0), vec3(5.2, 1.05, 1.65));
    hull = max(hull, q.y - 1.28);
    float sail = sdBox(q - vec3(0.0, 4.55, 0.0), vec3(2.75, 2.3, 0.05));
    d = min(d, min(hull, min(sail, sdCapsule(q, vec3(0.0, 1.1, 0.0), vec3(0.0, 7.8, 0.0), 0.11))));
  }
  return d;
}

// -----------------------------------------------------------------------------
// Date palms
// -----------------------------------------------------------------------------
const int N_PALMS = 10;
const vec4 PALMS[10] = vec4[10](
  vec4( 19.0,  17.0,  9.8, 0.3), vec4(-17.0,  21.0, 10.6, 1.7),
  vec4( 22.0, -17.0,  9.4, 2.4), vec4(-20.0, -19.0, 10.2, 4.1),
  vec4( 28.0, 118.0, 10.8, 0.8), vec4(-34.0, 132.0,  9.6, 3.3),
  vec4( 56.0, 112.0, 11.0, 5.0), vec4(-72.0, 148.0, 10.2, 2.9),
  vec4( 84.0, 166.0, 11.4, 1.1), vec4(-112.0, 126.0, 10.8, 4.7)
);

vec2 palmLean(float ph) {
  float a = ph * 2.31;
  return vec2(cos(a), sin(a)) * (0.5 + 0.35 * sin(ph * 2.7));
}

float frondSDF(vec3 f, float len, float s0, float s1, float toothPhase) {
  float u = clamp(f.x / len, 0.0, 1.0);
  float C = (s1 + s0) / 1.5;
  float B = -s0 - 0.75 * C;
  float yc = 0.22 + len * (s0 * u + B * u * u + C * u * u * u);
  float slope = s0 + 2.0 * B * u + 3.0 * C * u * u;
  float invs = inversesqrt(1.0 + slope * slope);
  float vdist = abs(f.y - yc) * invs;
  float env = sin(u * PI);
  float saw = abs(fract(f.x * 3.05 + toothPhase) - 0.5) * 2.0;
  float teeth = 0.55 + 0.45 * smoothstep(0.10, 0.50, saw);
  float w = (0.12 + 0.35 * pow(max(env, 0.0), 0.40)) * mix(1.0, 0.58, smoothstep(0.55, 1.0, u)) * teeth;
  float th = 0.105 * (0.35 + 0.65 * env);
  float d = max(vdist - th, abs(f.z) - w);
  d = max(d, max(-f.x, f.x - len));
  d = max(d, (abs(f.z) - w) * 1.15);
  return d * 0.72;
}

float palmOne(vec3 p, int idx) {
  vec4 pd = PALMS[idx];
  float base = palmBaseY(pd.xy);
  vec3 q = p - vec3(pd.x, base, pd.y);
  float h = pd.z;
  float ph = pd.w;
  vec2 lean = palmLean(ph);
  float t = clamp(q.y / h, 0.0, 1.0);
  vec2 off = lean * t * t * 2.3;
  vec2 tq = q.xz - off;
  float bound = max(length(tq) - 7.6, max(-q.y - 0.4, q.y - (h + 5.2)));
  if (bound > 1.0) return bound;

  float d = sdCappedConeY(vec3(tq.x, q.y, tq.y), -0.1, h, 0.48, 0.26);
  d = smin(d, sdCappedConeY(vec3(tq.x, q.y, tq.y), -0.25, 0.9, 0.80, 0.48), 0.16);

  vec2 crown = lean * 2.3;
  vec3 c = vec3(q.x - crown.x, q.y - h, q.z - crown.y);
  float crownD = 1e5;
  for (int i = 0; i < 14; i++) {
    float fi = float(i);
    float rnd = fract(sin(fi * 12.9898 + ph * 31.7) * 43758.5453);
    float rnd2 = fract(sin(fi * 78.233 + ph * 9.1) * 12543.853);
    float ring = clamp(fi / 13.0, 0.0, 1.0);
    float a = fi * 2.39996 + ph * 3.0 + rnd2 * 0.28;
    float s0 = mix(2.40, 0.52, smoothstep(0.0, 1.0, ring)) + (rnd - 0.5) * 0.30;
    float s1 = mix(-0.15, -2.45, pow(ring, 1.2)) + (rnd2 - 0.5) * 0.25;
    float len = mix(3.3, 4.7, rnd);
    vec3 f = rotY(c, -a);
    crownD = min(crownD, frondSDF(f, len, s0, s1, ph * 3.0 + fi * 1.7));
  }
  crownD = min(crownD, sdEllipsoid(c - vec3(0.0, 0.10, 0.0), vec3(0.40, 0.42, 0.40)));
  return min(d * 0.95, crownD * 0.90);
}

float palmField(vec3 p) {
  int best = 0;
  float bd = 1e5;
  for (int i = 0; i < N_PALMS; i++) {
    float dd = length(p.xz - PALMS[i].xy);
    if (dd < bd) { bd = dd; best = i; }
  }
  if (bd > 8.0) return bd - 7.0;
  return palmOne(p, best);
}

float palmShadowField(vec3 p) {
  float d = 1e5;
  for (int i = 0; i < N_PALMS; i++) {
    vec4 pd = PALMS[i];
    float base = palmBaseY(pd.xy);
    vec2 lean = palmLean(pd.w) * 2.3;
    vec2 cc = pd.xy + lean;
    vec3 c = vec3(p.x - cc.x, p.y - (base + pd.z + 0.2), p.z - cc.y);
    float canopy = sdEllipsoid(c - vec3(0.0, 0.6, 0.0), vec3(3.4, 1.55, 3.4));
    float trunk = sdCapsule(p, vec3(pd.x, base, pd.y), vec3(cc.x, base + pd.z, cc.y), 0.38);
    d = min(d, min(canopy, trunk));
  }
  return d;
}

// -----------------------------------------------------------------------------
// Figures on the mole and the quay
// -----------------------------------------------------------------------------
const int N_PEOPLE = 6;
const vec4 PEOPLE[6] = vec4[6](
  vec4( 1.2, 3.20, 44.0,  0.40),
  vec4(-1.4, 3.20, 52.0, -0.50),
  vec4( 2.2, 3.20, 66.0,  0.20),
  vec4(-2.0, 3.20, 74.0,  0.70),
  vec4( 6.0, 3.20, 18.0, -0.30),
  vec4(-7.0, 3.20, 21.0,  0.60)
);

float personScale(int idx) {
  return 0.92 + 0.16 * fract(sin(float(idx) * 12.3 + 1.7) * 43.7);
}

float personOne(vec3 p, int idx) {
  vec4 pp = PEOPLE[idx];
  float s = personScale(idx);
  vec3 q = rotY(p - vec3(pp.x, pp.y, pp.z), pp.w) / s;
  float bound = sdBox(q - vec3(0.0, 0.95, 0.0), vec3(0.60, 1.15, 0.60));
  if (bound > 0.5) return bound * s;
  float d = sdCappedConeY(q, 0.04, 1.18, 0.285, 0.175);
  d = smin(d, sdEllipsoid(q - vec3(0.0, 0.75, -0.03), vec3(0.24, 0.52, 0.22)), 0.08);
  d = smin(d, sdEllipsoid(q - vec3(0.0, 1.30, 0.0), vec3(0.245, 0.20, 0.155)), 0.06);
  d = min(d, sdEllipsoid(q - vec3(0.0, 1.62, 0.015), vec3(0.108, 0.135, 0.115)));
  float cap = hash12(vec2(float(idx), 4.4));
  if (cap > 0.25) {
    d = smin(d, sdEllipsoid(q - vec3(0.0, 1.695, -0.02), vec3(0.132, 0.095, 0.136)), 0.035);
  }
  float swing = sin(float(idx) * 2.1) * 0.22;
  d = smin(d, sdCapsule(q, vec3(-0.23, 1.40, 0.0), vec3(-0.285, 0.92, swing), 0.060), 0.04);
  d = smin(d, sdCapsule(q, vec3( 0.23, 1.40, 0.0), vec3( 0.285, 0.92, -swing), 0.060), 0.04);
  return d * s * 0.85;
}

float peopleField(vec3 p) {
  int best = 0;
  float bd = 1e5;
  for (int i = 0; i < N_PEOPLE; i++) {
    vec3 c = vec3(PEOPLE[i].x, PEOPLE[i].y + 1.0, PEOPLE[i].z);
    float dd = length(p - c);
    if (dd < bd) { bd = dd; best = i; }
  }
  if (bd > 3.2) return bd - 1.25;
  return personOne(p, best);
}

// -----------------------------------------------------------------------------
// Scene composition
// -----------------------------------------------------------------------------
float environmentSDF(vec3 p) {
  float d = terrainSDF(p);
  d = min(d, waterSDF(p));
  d = min(d, fortSDF(p));
  d = min(d, causewaySDF(p));
  d = min(d, quaySDF(p));
  d = min(d, rocksSDF(p));
  d = min(d, citySDF(p));
  d = min(d, palmField(p));
  d = min(d, boatField(p));
  d = min(d, peopleField(p));
  return d;
}

float mapScene(vec3 p) {
  return min(environmentSDF(p), towerSDF(p));
}

float mapShadow(vec3 p) {
  float d = 1e5;
  d = min(d, fortSDF(p));
  d = min(d, causewaySDF(p));
  d = min(d, quaySDF(p));
  d = min(d, rocksSDF(p));
  d = min(d, citySDF(p));
  d = min(d, palmShadowField(p));
  d = min(d, towerSDF(p));
  return d;
}

// -----------------------------------------------------------------------------
// Mediterranean sky and sea haze
// -----------------------------------------------------------------------------
vec3 skyColor(vec3 rd) {
  float up = clamp(rd.y, 0.0, 1.0);
  vec3 col = mix(uSkyHorizon, uSkyZenith, pow(up, 0.46));

  float sunAmount = max(dot(rd, uSunDir), 0.0);
  col += uSunColor * pow(sunAmount, 8.0) * 0.15;
  col += uSunColor * pow(sunAmount, 90.0) * 0.48;
  col += uSunColor * pow(sunAmount, 1600.0) * 18.0;

  // A bright, salty haze along the sea horizon.
  float horizon = 1.0 - smoothstep(0.0, 0.14, up);
  col = mix(col, mix(uSkyHorizon, vec3(0.66, 0.72, 0.74), 0.36), horizon * 0.30);

  // Fair-weather cumulus, carried in from the sea.
  if (rd.y > 0.01) {
    vec2 cuv = rd.xz / (rd.y + 0.18) * 0.50 + vec2(2.1, 1.3);
    float base = fbm(vec3(cuv, 3.7), 4);
    float detail = fbm(vec3(cuv * 2.6 + 5.0, 7.1), 3);
    float dens = base + detail * 0.26 - 0.045;
    float cloud = smoothstep(0.505, 0.615, dens);
    cloud *= smoothstep(0.01, 0.10, rd.y);
    if (cloud > 0.002) {
      vec2 sunUv = normalize(uSunDir.xz + vec2(1e-4)) * 0.12;
      float litSample = fbm(vec3(cuv + sunUv, 3.7), 3);
      float lit = clamp(0.55 + (base - litSample) * 5.0, 0.08, 1.0);
      vec3 cloudDark = mix(uSkyZenith * 1.10, uSkyHorizon * 0.55, 0.35) * 0.85 + vec3(0.03);
      vec3 cloudLit = uSunColor * 1.18 + uSkyHorizon * 0.50 + vec3(0.12);
      vec3 ccol = mix(cloudDark, cloudLit, lit);
      ccol = mix(ccol, uSkyHorizon, 0.20 * (1.0 - up));
      col = mix(col, ccol, cloud * 0.92);
    }
  }
  return col;
}

vec3 hazeColor(vec3 rd) {
  vec3 h = mix(uSkyHorizon, uSkyZenith, 0.12);
  float s = max(dot(rd, uSunDir), 0.0);
  vec3 sea = vec3(0.44, 0.53, 0.56);
  return mix(h, sea, 0.30) * 0.94 + uSunColor * (0.04 + 0.09 * pow(s, 6.0));
}

// -----------------------------------------------------------------------------
// Procedural masonry helpers
// -----------------------------------------------------------------------------
vec3 brickInfo(vec2 uv, vec2 size) {
  vec2 bp = uv / size;
  float row = floor(bp.y);
  bp.x += 0.5 * mod(row, 2.0);
  vec2 id = floor(bp);
  vec2 f = fract(bp);
  vec2 fw = fwidth(bp);
  vec2 w = vec2(0.04, 0.06) + fw * 1.25;
  float faceX = smoothstep(0.0, w.x, f.x) * smoothstep(0.0, w.x, 1.0 - f.x);
  float faceY = smoothstep(0.0, w.y, f.y) * smoothstep(0.0, w.y, 1.0 - f.y);
  float face = faceX * faceY;
  float fade = clamp(1.0 - 2.2 * max(fw.x, fw.y), 0.0, 1.0);
  float tone = mix(0.5, hash12(id + 3.1), fade);
  float tone2 = mix(0.5, hash12(id + 17.3), fade);
  return vec3(tone, 1.0 - face, tone2);
}

float brickFaceAt(vec2 uv, vec2 size, vec2 w) {
  vec2 bp = uv / size;
  float row = floor(bp.y);
  bp.x += 0.5 * mod(row, 2.0);
  vec2 f = fract(bp);
  float fx = smoothstep(0.0, w.x, f.x) * smoothstep(0.0, w.x, 1.0 - f.x);
  float fy = smoothstep(0.0, w.y, f.y) * smoothstep(0.0, w.y, 1.0 - f.y);
  return fx * fy;
}

vec3 brickBump(vec3 n, vec2 uv, vec2 size, vec3 T, vec3 B, float strength) {
  vec2 bp = uv / size;
  vec2 fw = fwidth(bp);
  vec2 w = vec2(0.04, 0.06) + fw * 1.25;
  float e = 0.008;
  float h0 = brickFaceAt(uv, size, w);
  float hu = brickFaceAt(uv + vec2(e, 0.0), size, w);
  float hv = brickFaceAt(uv + vec2(0.0, e), size, w);
  float gx = (hu - h0) / e;
  float gy = (hv - h0) / e;
  float fade = clamp(1.0 - 2.0 * max(fw.x, fw.y), 0.0, 1.0);
  vec3 g = T * gx + B * gy;
  g -= n * dot(g, n);
  return normalize(n - g * strength * fade);
}

vec3 detailNormal(vec3 n, vec3 p, float frequency, float strength) {
  const float e = 0.04;
  float h0 = vnoise(p * frequency);
  vec3 grad = vec3(
    vnoise((p + vec3(e, 0.0, 0.0)) * frequency) - h0,
    vnoise((p + vec3(0.0, e, 0.0)) * frequency) - h0,
    vnoise((p + vec3(0.0, 0.0, e)) * frequency) - h0
  ) / e;
  grad -= n * dot(grad, n);
  return normalize(n - grad * strength);
}

// -----------------------------------------------------------------------------
// Materials
// -----------------------------------------------------------------------------
const vec3 STONE_A = vec3(0.330, 0.292, 0.215);
const vec3 STONE_B = vec3(0.545, 0.486, 0.365);
const vec3 GRANITE_A = vec3(0.270, 0.235, 0.215);
const vec3 GRANITE_B = vec3(0.470, 0.405, 0.360);
const vec3 BRONZE_A = vec3(0.360, 0.225, 0.070);
const vec3 BRONZE_B = vec3(0.140, 0.180, 0.115);
const vec3 CEDAR = vec3(0.085, 0.045, 0.020);

void tangentFrame(vec3 n, out vec3 T, out vec3 B) {
  vec3 up = abs(n.y) > 0.9 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0);
  T = normalize(cross(up, n));
  B = cross(n, T);
}

vec3 stoneColor(vec3 p, vec3 n, vec2 uv, vec2 size, vec3 ca, vec3 cb, inout vec3 nOut, float bump) {
  vec3 bi = brickInfo(uv, size);
  vec3 c = mix(ca, cb, bi.x);
  c *= 0.84 + 0.24 * fbm(p * 1.6 + 3.0, 3);
  c = mix(c, ca * 0.64, bi.y * 0.64);
  float streak = fbm(vec3(uv.x * 0.45, p.y * 0.08, 2.0), 3);
  c = mix(c, c * vec3(0.80, 0.84, 0.82), smoothstep(0.55, 0.9, streak) * 0.28);
  vec3 T, B;
  tangentFrame(n, T, B);
  nOut = brickBump(n, uv, size, T, B, bump);
  return c;
}

void materialAt(vec3 p, vec3 n, out vec3 albedo, out float roughness, out float metalness, out float glaze, out bool water, out bool foliage, out bool wood, out float emission) {
  albedo = STONE_A;
  roughness = 0.85;
  metalness = 0.0;
  glaze = 0.0;
  water = false;
  foliage = false;
  wood = false;
  emission = 0.0;

  float r = length(p.xz);
  float theta = atan(p.z, p.x);

  // Boats, checked before the waterline so their hulls read as timber.
  if (p.y > -1.0 && p.y < 10.0) {
    int bb = 0;
    float bbd = 1e5;
    for (int i = 0; i < N_BOATS; i++) {
      float dd = length(p.xz - BOATS[i].xy);
      if (dd < bbd) { bbd = dd; bb = i; }
    }
    if (bbd < 9.0) {
      vec4 bd = BOATS[bb];
      vec3 q = rotY(p - vec3(bd.x, WATER_Y, bd.y), bd.z) / bd.w;
      // Bellied square sail.
      if (q.y > 2.1 && q.y < 6.95 && abs(q.x) < 2.85) {
        float billow = 0.45 * sin((q.x + 2.9) / 5.8 * PI) * sin((q.y - 2.2) / 4.7 * PI);
        if (abs(q.z - billow) < 0.14) {
          float weave = 0.5 + 0.5 * sin(q.x * 18.0 + q.y * 12.0);
          albedo = mix(vec3(0.46, 0.40, 0.28), vec3(0.64, 0.57, 0.42), weave);
          albedo *= 0.85 + 0.20 * fbm(p * 2.0, 2);
          roughness = 0.9;
          return;
        }
      }
      // Mast, yard and steering oar.
      if (q.y > 1.0 && abs(q.x) < 0.22 && abs(q.z) < 0.22) {
        albedo = CEDAR * (0.9 + 0.2 * fbm(p * 4.0, 2));
        roughness = 0.8;
        wood = true;
        return;
      }
      // Hull, deck and stern cabin.
      if (q.y < 1.6) {
        float stripe = smoothstep(1.08, 0.98, q.y) * smoothstep(0.58, 0.68, q.y);
        vec3 wc = mix(vec3(0.075, 0.040, 0.018), vec3(0.180, 0.098, 0.042), fbm(p * 3.0, 2));
        wc = mix(wc, vec3(0.13, 0.032, 0.020), stripe * 0.7);
        // Painted eye near the bow.
        vec2 eye = vec2(q.x - 4.0, q.y - 0.82);
        if (length(eye) < 0.30 && abs(q.z) > 1.30) {
          wc = vec3(0.035, 0.050, 0.085);
        }
        albedo = wc;
        roughness = 0.72;
        wood = true;
        return;
      }
      albedo = vec3(0.10, 0.06, 0.03);
      roughness = 0.8;
      wood = true;
      return;
    }
  }

  // The sea.
  if (abs(p.y - WATER_Y) < 0.09 && islandHeight(p.xz) < -0.02) {
    water = true;
    return;
  }

  // The lighthouse (the square tier's corners reach r = 20.9).
  float boxR = max(abs(p.x), abs(p.z));
  bool inTower = r < 20.0 || (p.y < SQ_TOP + 1.2 && boxR < 15.4);
  if (p.y > BASE_Y - 0.6 && p.y < STATUE_TOP + 1.2 && inTower) {
    // Fire and bronze brazier.
    if (p.y > 84.2 && p.y < 88.9 && r < 2.1) {
      if (p.y > 85.9) {
        float fire = fbm(vec3(p.x * 2.4, p.y * 1.7, p.z * 2.4) + 1.0, 3);
        float core = clamp((p.y - 85.9) / 2.3, 0.0, 1.0);
        float tongue = smoothstep(0.25, 0.80, fire + 0.30 * core - 0.15 * length(p.xz));
        albedo = mix(vec3(2.6, 0.42, 0.04), vec3(4.6, 2.05, 0.42), tongue);
        emission = 1.0;
        roughness = 0.55;
        return;
      }
      float pat = fbm(p * 3.0, 2);
      albedo = mix(vec3(0.16, 0.09, 0.035), vec3(0.42, 0.26, 0.10), pat);
      metalness = 0.8;
      roughness = 0.32;
      return;
    }

    // Gilded Helios.
    if (p.y > ROOF_TOP - 0.3) {
      if (p.y > ROOF_TOP + 9.25 && r < 1.5) {
        albedo = vec3(3.2, 0.9, 0.15);
        emission = 1.0;
        return;
      }
      float pat = fbm(p * 2.0 + 3.0, 3);
      albedo = mix(BRONZE_A, BRONZE_B, smoothstep(0.42, 0.78, pat) * 0.62);
      metalness = 0.86;
      roughness = 0.30;
      return;
    }

    // Terracotta roof.
    if (p.y > LANTERN_TOP + 0.55) {
      vec3 tc = mix(vec3(0.225, 0.075, 0.038), vec3(0.360, 0.140, 0.065), fbm(p * 2.5, 3));
      float ridge = 0.5 + 0.5 * sin(theta * 8.0);
      tc *= 0.85 + 0.20 * ridge;
      albedo = tc;
      roughness = 0.72;
      return;
    }

    // Lantern columns and entablature.
    if (p.y > CYL_TOP - 0.4) {
      vec2 uv = vec2(theta * 5.0, p.y);
      albedo = stoneColor(p, n, uv, vec2(0.9, 0.5), STONE_A, STONE_B, n, 0.004);
      roughness = 0.80;
      return;
    }

    // Cylindrical top tier.
    if (p.y > OCT_TOP - 0.3) {
      vec2 uv = vec2(theta * 6.0, p.y);
      albedo = stoneColor(p, n, uv, vec2(1.0, 0.55), STONE_A, STONE_B, n, 0.004);
      albedo *= 0.93 + 0.07 * sin(theta * 16.0);
      roughness = 0.82;
      return;
    }

    // Octagonal middle tier.
    if (p.y > SQ_TOP - 0.3) {
      vec2 uv = vec2(theta * 9.5, p.y);
      albedo = stoneColor(p, n, uv, vec2(1.15, 0.58), STONE_A, STONE_B, n, 0.004);
      roughness = 0.82;
      return;
    }

    // Square base tier, with pink granite quoins and a damp base.
    {
      float hw = hwAt(p.y);
      vec2 uv = abs(n.x) > abs(n.z) ? vec2(p.z, p.y) : vec2(p.x, p.y);
      float corner = smoothstep(hw - 1.65, hw - 1.15, min(abs(p.x), abs(p.z)));
      albedo = stoneColor(p, n, uv, vec2(1.25, 0.62), STONE_A, STONE_B, n, 0.005);
      if (corner > 0.02) {
        vec3 qc = stoneColor(p, n, uv, vec2(0.62, 0.44), GRANITE_A, GRANITE_B, n, 0.004);
        albedo = mix(albedo, qc, corner * 0.75);
      }
      float damp = smoothstep(10.0, 3.2, p.y);
      albedo = mix(albedo, vec3(0.14, 0.135, 0.10), damp * 0.42);
      roughness = 0.85;
      return;
    }
  }

  // Palms.
  if (p.y > 2.0 && p.y < 16.0) {
    int best = 0;
    float bd = 1e5;
    for (int i = 0; i < N_PALMS; i++) {
      float dd = length(p.xz - PALMS[i].xy);
      if (dd < bd) { bd = dd; best = i; }
    }
    if (bd < 8.0 && palmOne(p, best) < 0.24) {
      vec4 pd = PALMS[best];
      float base = palmBaseY(pd.xy);
      vec3 q = p - vec3(pd.x, base, pd.y);
      vec2 lean = palmLean(pd.w);
      float t = clamp(q.y / pd.z, 0.0, 1.0);
      vec2 tq = q.xz - lean * t * t * 2.3;
      if (length(tq) < 0.85 && q.y < pd.z + 0.35) {
        float ring = fract(q.y * 2.1);
        albedo = mix(vec3(0.13, 0.09, 0.05), vec3(0.22, 0.16, 0.09), ring * 0.7);
        roughness = 0.9;
        wood = true;
        return;
      }
      albedo = mix(vec3(0.045, 0.085, 0.025), vec3(0.10, 0.15, 0.045), fbm(p * 4.0, 2));
      albedo *= 0.85 + 0.25 * vnoise(p * 6.0);
      roughness = 0.82;
      foliage = true;
      return;
    }
  }

  // Figures on the mole and the terrace.
  if (p.y > 2.6 && p.y < 5.6) {
    int pb = 0;
    float pbd = 1e5;
    for (int i = 0; i < N_PEOPLE; i++) {
      vec3 pc = vec3(PEOPLE[i].x, PEOPLE[i].y + 1.0, PEOPLE[i].z);
      float dd = length(p - pc);
      if (dd < pbd) { pbd = dd; pb = i; }
    }
    if (pbd < 1.6) {
      vec4 pp = PEOPLE[pb];
      float ps = personScale(pb);
      vec3 q = rotY(p - vec3(pp.x, pp.y, pp.z), pp.w) / ps;
      float rad = length(q.xz);
      if (q.y > 0.03 && q.y < 1.95 && rad < 0.52) {
        float capH = hash12(vec2(float(pb), 4.4));
        if (q.y > 1.50) {
          if (capH > 0.25 && (q.y > 1.655 || q.z < -0.015)) {
            float ch = hash12(vec2(float(pb), 6.1));
            vec3 hc = ch < 0.4 ? vec3(0.30, 0.245, 0.16) : (ch < 0.72 ? vec3(0.09, 0.115, 0.20) : vec3(0.28, 0.16, 0.08));
            albedo = hc * (0.82 + 0.24 * fbm(p * 8.0, 2));
            roughness = 0.86;
          } else {
            albedo = vec3(0.22, 0.118, 0.060) * (0.88 + 0.20 * fbm(p * 7.0, 2));
            roughness = 0.62;
          }
          return;
        }
        float hue = hash12(vec2(float(pb), 8.8));
        vec3 cl;
        if (hue < 0.38) cl = vec3(0.330, 0.300, 0.235);
        else if (hue < 0.62) cl = vec3(0.270, 0.070, 0.045);
        else if (hue < 0.82) cl = vec3(0.070, 0.095, 0.185);
        else cl = vec3(0.300, 0.220, 0.090);
        float folds = 0.5 + 0.5 * sin(atan(q.z, q.x) * 11.0 + q.y * 2.0);
        cl *= 0.80 + 0.28 * folds;
        float belt = smoothstep(0.045, 0.015, abs(q.y - 1.01));
        cl = mix(cl, vec3(0.095, 0.060, 0.032), belt * 0.70);
        albedo = cl;
        roughness = 0.86;
        return;
      }
    }
  }

  // Causeway masonry.
  if (p.z > 26.0 && p.z < 100.0 && abs(p.x) < 6.5 && p.y < 4.8) {
    vec2 uv = vec2(p.z, p.y);
    albedo = stoneColor(p, n, uv, vec2(1.4, 0.55), vec3(0.385, 0.335, 0.245), vec3(0.545, 0.475, 0.350), n, 0.005);
    albedo = mix(albedo, vec3(0.14, 0.145, 0.115), smoothstep(1.6, 0.0, p.y) * 0.45);
    roughness = 0.86;
    return;
  }

  // The city quay.
  if (p.z > 89.0 && p.z < 102.0 && abs(p.x) < 200.0 && p.y < 4.2) {
    vec2 uv = abs(n.y) > 0.5 ? p.xz : (abs(n.x) > abs(n.z) ? vec2(p.z, p.y) : vec2(p.x, p.y));
    albedo = stoneColor(p, n, uv, vec2(1.6, 0.8), vec3(0.405, 0.360, 0.275), vec3(0.565, 0.500, 0.380), n, 0.004);
    albedo = mix(albedo, vec3(0.15, 0.155, 0.12), smoothstep(1.8, 0.0, p.y) * 0.42);
    roughness = 0.84;
    return;
  }

  // Alexandria: whitewashed houses, dark windows and terracotta roofs.
  if (p.z > 100.0 && p.z < 250.0 && abs(p.x) < 195.0 && p.y > 2.6) {
    if (n.y > 0.55) {
      albedo = mix(vec3(0.20, 0.07, 0.035), vec3(0.34, 0.13, 0.06), fbm(p * 1.5, 3));
      roughness = 0.82;
      return;
    }
    vec2 uv = abs(n.x) > abs(n.z) ? vec2(p.z, p.y) : vec2(p.x, p.y);
    vec3 st = mix(vec3(0.42, 0.37, 0.28), vec3(0.62, 0.56, 0.43), fbm(p * 1.2, 3));
    float wx = abs(fract(uv.x / 3.2) - 0.5);
    float wy = abs(fract(uv.y / 3.0) - 0.5);
    float win = smoothstep(0.20, 0.16, wx) * smoothstep(0.28, 0.22, wy);
    st = mix(st, vec3(0.035, 0.045, 0.055), win * 0.75);
    float door = smoothstep(0.22, 0.17, wx) * smoothstep(1.9, 1.6, uv.y);
    st = mix(st, vec3(0.10, 0.055, 0.03), door * 0.6);
    albedo = st;
    roughness = 0.86;
    return;
  }

  // Fort wall, rocks and the island precinct.
  if (p.y < 9.0) {
    if (r > 27.0 && r < 31.8 && p.y > 2.8) {
      vec2 uv = vec2(theta * 30.0, p.y * 1.1);
      albedo = stoneColor(p, n, uv, vec2(1.2, 0.58), vec3(0.400, 0.352, 0.260), vec3(0.585, 0.515, 0.385), n, 0.0045);
      albedo = mix(albedo, vec3(0.16, 0.16, 0.125), smoothstep(3.9, 2.9, p.y) * 0.32);
      roughness = 0.85;
      return;
    }
    if (r >= 31.0 && r < 50.0 && p.y < 3.9) {
      float wet = smoothstep(1.45, 0.05, p.y);
      float rn = fbm(p * 0.55, 3);
      vec3 rc = mix(vec3(0.275, 0.245, 0.190), vec3(0.495, 0.440, 0.345), rn);
      rc *= 0.86 + 0.26 * fbm(p * 2.3 + 4.0, 2);
      float lichen = smoothstep(0.62, 0.84, fbm(p * 1.7 + 9.0, 2));
      rc = mix(rc, vec3(0.330, 0.335, 0.235), lichen * 0.20);
      rc = mix(rc, vec3(0.135, 0.135, 0.110), wet * 0.42);
      albedo = rc;
      roughness = 0.76;
      return;
    }
    if (r < 31.6 && p.y < 4.0) {
      float n2 = fbm(vec3(p.xz * 0.4, 2.0), 3);
      vec3 ground = mix(vec3(0.330, 0.295, 0.215), vec3(0.520, 0.460, 0.350), n2);
      float scrub = smoothstep(0.60, 0.80, fbm(vec3(p.xz * 0.9, 4.0), 2));
      ground = mix(ground, vec3(0.155, 0.170, 0.085), scrub * 0.32);
      albedo = ground;
      roughness = 0.9;
      return;
    }
  }

  // Shore sand and city streets.
  if (p.z > 84.0 && p.y < 3.0) {
    vec3 sand = mix(vec3(0.22, 0.19, 0.13), vec3(0.34, 0.29, 0.20), fbm(p * 1.5, 3));
    if (p.z > 100.0) sand = mix(sand, vec3(0.20, 0.18, 0.14), 0.5);
    albedo = sand;
    roughness = 0.9;
    return;
  }

  // Island rock, sea floor and general ground.
  vec3 rc = mix(vec3(0.235, 0.215, 0.170), vec3(0.415, 0.375, 0.300), fbm(p * 1.6, 3));
  float wet = smoothstep(1.5, 0.0, p.y);
  rc = mix(rc, vec3(0.115, 0.115, 0.092), wet * 0.45);
  albedo = rc;
  roughness = 0.8;
}

// -----------------------------------------------------------------------------
// Lighting and surface shading
// -----------------------------------------------------------------------------
float softShadow(vec3 ro, vec3 rd, float tmin, float tmax, float k) {
  float result = 1.0;
  float t = tmin;
  for (int i = 0; i < 34; i++) {
    vec3 p = ro + rd * t;
    float h = mapShadow(p);
    if (h < 0.0016) return 0.0;
    result = min(result, k * h / max(t, 0.1));
    t += clamp(h * 0.82, 0.018, 1.6);
    if (result < 0.002 || t > tmax) break;
  }
  return clamp(result, 0.0, 1.0);
}

float ambientOcclusion(vec3 p, vec3 n) {
  float occ = 0.0;
  float weight = 1.0;
  for (int i = 1; i <= 5; i++) {
    float fi = float(i);
    float h = 0.06 + 0.42 * fi * fi / 25.0;
    float dist = mapScene(p + n * h);
    occ += max(h - dist, 0.0) * weight;
    weight *= 0.72;
  }
  return clamp(1.0 - 1.45 * occ, 0.0, 1.0);
}

vec3 seaNormal(vec2 xz, float dist) {
  float e = 0.42;
  float h0 = fbm(vec3(xz * 0.20, 0.0), 3) + 0.10 * sin(xz.x * 0.75 + xz.y * 1.05);
  float hx = fbm(vec3((xz + vec2(e, 0.0)) * 0.20, 0.0), 3) + 0.10 * sin((xz.x + e) * 0.75 + xz.y * 1.05);
  float hz = fbm(vec3((xz + vec2(0.0, e)) * 0.20, 0.0), 3) + 0.10 * sin(xz.x * 0.75 + (xz.y + e) * 1.05);
  float fade = 1.0 - smoothstep(60.0, 220.0, dist);
  vec2 slope = vec2((hx - h0) / e, (hz - h0) / e) * 0.34 * fade;
  // Fine capillary ripples close to the viewer.
  float rf = 1.0 - smoothstep(6.0, 44.0, dist);
  float rp = xz.x * 1.35 + xz.y * 1.95 + 0.65 * sin(xz.y * 0.45 + xz.x * 0.2);
  slope += vec2(cos(rp) * 1.35, cos(rp) * 1.95) * 0.020 * rf;
  return normalize(vec3(-slope.x, 1.0, -slope.y));
}

vec3 calcNormalQuick(vec3 p, float t);

bool isWaterPoint(vec3 p) {
  return abs(p.y - WATER_Y) < 0.09 && islandHeight(p.xz) < -0.02;
}

void traceReflection(vec3 ro, vec3 rd, out float tHit, out bool hit) {
  tHit = 0.0;
  hit = false;
  float t = 0.08;
  for (int i = 0; i < 100; i++) {
    vec3 p = ro + rd * t;
    float d = mapScene(p);
    if (d < 0.0015 + t * 0.0007) {
      tHit = t;
      hit = true;
      return;
    }
    t += max(d * 0.7, 0.012);
    if (t > 260.0) break;
  }
}

vec3 shadeOpaque(vec3 p, vec3 n, vec3 ro, vec3 rd, float t, bool reflected) {
  vec3 albedo;
  float roughness;
  float metalness;
  float glaze;
  bool water;
  bool foliage;
  bool wood;
  float emission;
  materialAt(p, n, albedo, roughness, metalness, glaze, water, foliage, wood, emission);

  vec3 geometricNormal = n;
  if (water) return skyColor(reflect(rd, vec3(0.0, 1.0, 0.0)));
  if (emission > 0.5) return albedo * 1.35;

  float shadow = 0.0;
  float NdotL = max(dot(n, uSunDir), 0.0);
  if (foliage) NdotL = max((dot(n, uSunDir) + 0.22) / 1.22, 0.0);
  if (NdotL > 0.001) {
    if (reflected) {
      shadow = 0.65 + 0.35 * smoothstep(-0.25, 0.35, n.y);
    } else {
      shadow = softShadow(p + geometricNormal * 0.09 + uSunDir * 0.03, uSunDir, 0.03, 260.0, 5.2);
    }
  }

  float ao = reflected ? 0.78 : ambientOcclusion(p, geometricNormal);
  ao = mix(0.45, 1.0, ao);

  vec3 V = -rd;
  vec3 L = uSunDir;
  float NdotV = max(dot(n, V), 0.0);
  vec3 sunRadiance = uSunColor * uSunStrength * 0.94;

  // Diffuse with a little warm bounce from the sea and the limestone.
  vec3 diffuse = albedo * (1.0 - metalness) * NdotL * shadow * sunRadiance;
  float bounce = max(0.35 - n.y * 0.45, 0.0);
  float warmFill = (1.0 - shadow) * max(1.0 - n.y, 0.0);
  vec3 sunBounce = albedo * vec3(0.34, 0.30, 0.235) * bounce * ao * (0.55 + 0.45 * shadow);
  sunBounce += albedo * vec3(0.32, 0.265, 0.180) * warmFill * ao * 0.78;

  // Specular lobe.
  vec3 H = normalize(L + V);
  float NdotH = max(dot(n, H), 0.0);
  float shininess = mix(420.0, 7.0, sqrt(roughness));
  float specTerm = pow(NdotH, shininess) * (0.045 + 0.46 * pow(1.0 - NdotV, 5.0));
  vec3 F0 = mix(vec3(0.04), albedo, metalness);
  float specWeight = max(smoothstep(0.70, 0.12, roughness), step(0.5, metalness));
  vec3 specular = F0 * specTerm * NdotL * shadow * sunRadiance * 2.8 * specWeight;

  // Sky dome ambient.
  vec3 skyAmbient = mix(uGroundColor * 0.42,
                        mix(uSkyHorizon, uSkyZenith, 0.50),
                        clamp(n.y * 0.5 + 0.5, 0.0, 1.0));
  vec3 ambient = albedo * skyAmbient * ao * uAmbientStrength * 1.85;
  // Cool sky fill so surfaces turned away from the sun keep their carving.
  ambient += albedo * vec3(0.30, 0.40, 0.52) * max(0.15 + 0.55 * (1.0 - NdotL), 0.0) * ao * (0.55 + 0.45 * shadow);

  // Warm bounce from the sunlit stone and the sea.
  ambient += albedo * vec3(0.30, 0.255, 0.185) * max(0.45 - n.y * 0.55, 0.0) * ao * 0.26;

  // Damp stone at the foot of the tower.
  float baseDamp = smoothstep(6.0, 0.9, p.y) * smoothstep(10.0, 20.0, length(p.xz));
  ambient *= mix(1.0, 0.70, baseDamp * 0.45);

  if (foliage) {
    // Sunlight glowing through the thin fronds.
    float back = max(dot(-rd, uSunDir), 0.0);
    diffuse += albedo * uSunColor * uSunStrength * vec3(0.9, 1.0, 0.45) * back * 0.35;
    ambient *= 1.18;
  }
  vec3 color = diffuse + specular + ambient + sunBounce;

  // Gilded and glazed surfaces pick up the sky.
  if (glaze > 0.5 || metalness > 0.25) {
    vec3 R = reflect(-V, n);
    R.y = abs(R.y);
    vec3 env = skyColor(normalize(R));
    float fres = 0.04 + 0.96 * pow(1.0 - NdotV, 5.0);
    float gloss = 1.0 - roughness;
    color += env * F0 * (0.30 + 0.70 * fres) * gloss * ao * 1.5;
  }

  // Marine haze: thicker at sea level, thinner at the top of the tower.
  float heightFalloff = exp(-clamp(p.y, 0.0, 90.0) * 0.010);
  float fog = 1.0 - exp(-t * 0.00070 * (0.40 + 0.60 * heightFalloff));
  color = mix(color, hazeColor(rd), clamp(fog, 0.0, 0.50));
  return color;
}

vec3 shadeSurface(vec3 p, vec3 n, vec3 ro, vec3 rd, float t, bool allowRefl, bool reflected) {
  if (!isWaterPoint(p)) return shadeOpaque(p, n, ro, rd, t, reflected);

  vec3 wn = seaNormal(p.xz, t);
  vec3 V = -rd;
  float NdotV = max(dot(V, wn), 0.0);
  float fresnel = 0.02 + 0.98 * pow(1.0 - NdotV, 5.0);
  vec3 R = reflect(rd, wn);
  R.y = abs(R.y) + 0.02;
  R = normalize(R);
  vec3 origin = p + vec3(0.0, 0.06, 0.0) + wn * 0.05;
  vec3 reflCol;
  if (allowRefl) {
    float rt;
    bool rhit;
    traceReflection(origin, R, rt, rhit);
    if (rhit) {
      vec3 rp = origin + R * rt;
      vec3 rn = calcNormalQuick(rp, rt);
      reflCol = shadeOpaque(rp, rn, origin, R, t + rt, true);
    } else {
      reflCol = skyColor(R);
    }
  } else {
    reflCol = skyColor(R);
  }
  float depth = max(-islandHeight(p.xz), 0.0);
  vec3 deep = vec3(0.010, 0.052, 0.070);
  vec3 shallow = vec3(0.030, 0.135, 0.145);
  vec3 body = mix(shallow, deep, smoothstep(0.0, 3.5, depth));
  body *= 0.88 + 0.24 * fbm(vec3(p.xz * 0.55, 3.0), 2);
  vec3 color = mix(body, reflCol, clamp(fresnel * 1.05, 0.0, 1.0));
  float spec = pow(max(dot(R, uSunDir), 0.0), 220.0);
  color += uSunColor * uSunStrength * spec * 1.35;

  // A line of surf where the swell meets the rocks and the shore.
  float foamMask = 1.0 - smoothstep(0.0, 0.55, depth);
  float foamWave = 0.5 + 0.5 * sin(p.x * 1.9 + p.z * 1.4 + fbm(vec3(p.xz * 1.6, 5.0), 2) * 5.0);
  color = mix(color, vec3(0.52, 0.58, 0.58), clamp(foamMask * (0.35 + 0.65 * foamWave), 0.0, 1.0) * 0.6);

  float fog = 1.0 - exp(-t * 0.0026);
  color = mix(color, hazeColor(rd), clamp(fog, 0.0, 0.55));
  return color;
}

vec3 calcNormalQuick(vec3 p, float t) {
  float e = max(0.004, t * 0.0007);
  vec2 k = vec2(1.0, -1.0);
  vec3 grad =
    k.xyy * mapScene(p + k.xyy * e) +
    k.yyx * mapScene(p + k.yyx * e) +
    k.yxy * mapScene(p + k.yxy * e) +
    k.xxx * mapScene(p + k.xxx * e);
  float len = length(grad);
  return len > 1e-7 ? grad / len : vec3(0.0, 1.0, 0.0);
}

// -----------------------------------------------------------------------------
// Ray marching
// -----------------------------------------------------------------------------
void traceScene(vec3 ro, vec3 rd, out float tHit, out bool hit) {
  tHit = 0.0;
  hit = false;
  float t = 0.04;
  const float maxDist = 520.0;

  for (int i = 0; i < 380; i++) {
    vec3 p = ro + rd * t;
    float d = mapScene(p);
    float eps = 0.0010 + t * 0.00026;
    if (d < eps) {
      tHit = t;
      hit = true;
      return;
    }
    float nearSurface = 1.0 - smoothstep(0.04, 0.80, d);
    float advance = mix(0.78, 0.48, nearSurface);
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

  float t;
  bool hit;
  traceScene(ro, rd, t, hit);

  vec3 color;
  if (hit) {
    vec3 p = ro + rd * t;
    vec3 n = calcNormalQuick(p, t);
    color = shadeSurface(p, n, ro, rd, t, true, false);
  } else {
    color = skyColor(rd);
  }

  if (any(isnan(color)) || any(isinf(color))) color = vec3(0.20, 0.16, 0.12);
  fragColor = vec4(clamp(color, 0.0, 120.0), 1.0);
}
