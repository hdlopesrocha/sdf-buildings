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
// Tower of Babel — dimensions in metres
// An interpretive baked-brick ziggurat: a battered ten-stage tower wrapped by
// a helical arcaded ramp, an Ishtar-gate style portal and a glazed summit shrine
// on the alluvial plain of Shinar.
// -----------------------------------------------------------------------------
const float BASE_Y = 1.2;
const float TIER_H = 9.0;
const float N_TIERS = 10.0;
const float R0 = 34.0;
const float SETBACK = 1.9;
const float TAPER = 0.35;
const float RAMP_W = 4.2;
const float DECK_T = 0.55;
const float TOP_Y = 91.2;
const float WATER_Y = -0.95;
const float SHRINE_HW = 8.4;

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

float sdTorusY(vec3 p, vec2 t) {
  vec2 q = vec2(length(p.xz) - t.x, p.y);
  return length(q) - t.y;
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

// -----------------------------------------------------------------------------
// Tower massing
// -----------------------------------------------------------------------------
float tierRadius(float k, float f) {
  return R0 - k * SETBACK - TAPER * clamp(f, 0.0, 1.0);
}

float coreRadiusAt(float y) {
  float t = clamp((y - BASE_Y) / TIER_H, 0.0, N_TIERS);
  float k = min(floor(t), N_TIERS - 1.0);
  return tierRadius(k, t - k);
}

// One tier's helical ramp, outer parapet, supporting arcade and pylon.
float towerTierSDF(vec3 p, float k) {
  float r = length(p.xz);
  float theta = atan(p.z, p.x);
  float phase = theta < 0.0 ? theta / TAU + 1.0 : theta / TAU;
  float rk = R0 - k * SETBACK;
  float tb = BASE_Y + k * TIER_H;
  float rOut = rk + RAMP_W;
  float rIn = rk - 0.85;
  float yr = tb + phase * TIER_H;

  float d = 1e5;

  // Helical ramp deck.
  float rMid = 0.5 * (rIn + rOut);
  float rHalf = 0.5 * (rOut - rIn);
  float dyDeck = p.y - yr + DECK_T * 0.5;
  vec2 qd = abs(vec2(r - rMid, dyDeck)) - vec2(rHalf, DECK_T * 0.5);
  float deck = (length(max(qd, 0.0)) + min(max(qd.x, qd.y), 0.0)) * 0.88;
  d = min(d, deck);

  // Crenellated parapet along the outer edge.
  float mcell = theta * rOut / 2.05;
  float mf = fract(mcell);
  float merlon = step(0.21, mf) * step(mf, 0.79);
  float ptop = yr + 1.10 + 0.46 * merlon;
  float pRad = abs(r - (rOut - 0.04)) - 0.26;
  float pVert = max(yr - 0.15 - p.y, p.y - ptop);
  float parapet = max(pRad, pVert) * 0.86;
  d = min(d, parapet);

  // Recessed arcaded support wall with projecting brick piers.
  float wallTop = yr - DECK_T - tb;
  float y0 = p.y - tb;
  float wallR = rOut - 0.88;
  float nBays = floor(TAU * wallR / 3.9 + 0.5);
  float bayArc = TAU * wallR / nBays;
  float cellT = fract(theta / TAU * nBays);
  float edgeDist = min(cellT, 1.0 - cellT) * bayArc;
  float pier = wallTop > 0.55 ? 1.0 - smoothstep(0.20, 0.32, edgeDist) : 0.0;
  float outerR = wallR + 0.30 + 0.32 * pier;
  float innerR = wallR - 0.30;
  float wall = max(max(r - outerR, innerR - r), max(-y0, y0 - wallTop));
  if (wallTop > 1.9) {
    float u = (fract(theta / TAU * nBays) - 0.5) * bayArc;
    float archR = bayArc * 0.305;
    float openTop = wallTop - 0.92;
    float spring = openTop - archR;
    float topY = spring + sqrt(max(0.0, archR * archR - u * u));
    float archCut = max(abs(u) - archR, y0 - topY);
    wall = max(wall, -archCut);
  }
  d = min(d, wall * 0.88);

  // Projecting sill / terrace slab at the base of every tier.
  float slabR = rOut + 0.26;
  float slab = sdCappedCylinderY(p - vec3(0.0, tb - 0.23, 0.0), slabR, -0.23, 0.23) * 0.92;
  d = min(d, slab);

  // Vertical pylon over the helix break at +X.
  float pylonBase = tb - 0.25;
  float pylonTop = tb + TIER_H + 0.95 + 0.38 * step(0.25, fract(p.z / 1.3 + 0.5));
  vec3 pp = p - vec3(rOut + 0.25, (pylonBase + pylonTop) * 0.5, 0.0);
  float pylon = sdBox(pp, vec3(0.95, (pylonTop - pylonBase) * 0.5, 1.22));
  d = min(d, pylon * 0.95);
  return d;
}

float coreSDF(vec3 p) {
  float r = length(p.xz);
  float t = clamp((p.y - BASE_Y) / TIER_H, 0.0, N_TIERS);
  float k = min(floor(t), N_TIERS - 1.0);
  float f = clamp(t - k, 0.0, 1.0);
  float R = tierRadius(k, f);
  float d = r - R;
  d = max(d, max(BASE_Y - p.y, p.y - TOP_Y));

  // Two tiers of blind arched windows per stage.
  if (p.y > BASE_Y + 0.5 && p.y < TOP_Y - 0.5 && d < 0.9) {
    float nWin = floor(TAU * R / 4.6 + 0.5);
    float cellArc = TAU * R / nWin;
    float u = (fract(atan(p.z, p.x) / TAU * nWin) - 0.5) * cellArc;
    float yl = p.y - (BASE_Y + k * TIER_H);
    float wR = 0.55;
    float winA = sdArch2D(vec2(u, yl - 2.1), wR, 1.35, wR);
    float winB = sdArch2D(vec2(u, yl - 5.9), wR, 1.35, wR);
    float win2d = min(winA, winB);
    float cutVol = max(win2d, (R - 0.55) - r);
    d = max(d, -cutVol);
  }
  return d * 0.94;
}

float shrineSDF(vec3 p) {
  vec3 q = p - vec3(0.0, TOP_Y, 0.0);
  float env = sdBox(q - vec3(0.0, 8.2, -0.8), vec3(11.0, 8.8, 11.4));
  if (env > 0.6) return env;

  // Glazed plinth and the battered main sanctuary.
  float d = sdBox(q - vec3(0.0, 0.42, 0.0), vec3(9.0, 0.42, 9.0));
  d = min(d, sdBox(q - vec3(0.0, 5.65, 0.0), vec3(8.2, 4.85, 8.2)));
  // Roof cornice and the upper chamber.
  d = min(d, sdBox(q - vec3(0.0, 10.82, 0.0), vec3(8.72, 0.34, 8.72)));
  d = min(d, sdBox(q - vec3(0.0, 12.52, 0.0), vec3(4.45, 1.70, 4.45)));
  d = min(d, sdBox(q - vec3(0.0, 14.10, 0.0), vec3(4.92, 0.26, 4.92)));

  // Four corner towers of the main block.
  for (int i = 0; i < 4; i++) {
    vec2 sxz = vec2((i == 0 || i == 3) ? -1.0 : 1.0, (i < 2) ? -1.0 : 1.0);
    vec3 c = q - vec3(sxz.x * 7.35, 0.0, sxz.y * 7.35);
    float tower = sdBox(c - vec3(0.0, 6.62, 0.0), vec3(1.85, 5.80, 1.85));
    tower = min(tower, sdBox(c - vec3(0.0, 12.62, 0.0), vec3(2.06, 0.20, 2.06)));
    // Corner merlons on each tower.
    for (int m = 0; m < 4; m++) {
      vec2 mo = vec2((m == 0 || m == 3) ? -1.0 : 1.0, (m < 2) ? -1.0 : 1.0) * 1.52;
      tower = min(tower, sdBox(c - vec3(mo.x, 13.14, mo.y), vec3(0.50, 0.42, 0.50)));
    }
    d = min(d, tower);
  }

  // Crenellated parapet along the upper chamber roof.
  for (int side = 0; side < 4; side++) {
    float sx = (side == 0 || side == 3) ? -1.0 : 1.0;
    bool alongX = side < 2;
    for (int m = 0; m < 5; m++) {
      float u = -3.15 + float(m) * 1.575;
      vec3 c = alongX ? vec3(u, 14.74, sx * 4.35) : vec3(sx * 4.35, 14.74, u);
      d = min(d, sdBox(q - c, alongX ? vec3(0.52, 0.40, 0.27) : vec3(0.27, 0.40, 0.52)));
    }
  }

  // Projecting glazed front portal with an arched doorway.
  float portal = sdBox(q - vec3(0.0, 3.64, -9.10), vec3(3.85, 3.64, 1.22));
  float arch = sdArch2D(vec2(q.x, q.y), 1.55, 3.55, 1.55);
  float tunnel = max(arch, q.z - (-8.55));
  portal = max(portal, -tunnel);
  d = min(d, portal);
  // Portal merlons.
  for (int m = 0; m < 5; m++) {
    float u = -3.28 + float(m) * 1.64;
    d = min(d, sdBox(q - vec3(u, 7.62, -9.10), vec3(0.48, 0.42, 1.10)));
  }

  // Gilded spires on the corners of the upper sanctuary.
  for (int i = 0; i < 4; i++) {
    vec2 sxz = vec2((i == 0 || i == 3) ? -1.0 : 1.0, (i < 2) ? -1.0 : 1.0);
    vec3 c = q - vec3(sxz.x * 4.18, 0.0, sxz.y * 4.18);
    d = min(d, sdBox(c - vec3(0.0, 14.63, 0.0), vec3(0.40, 0.27, 0.40)));
    d = min(d, sdCappedConeY(c, 14.82, 16.85, 0.25, 0.025));
    d = min(d, sdEllipsoid(c - vec3(0.0, 15.02, 0.0), vec3(0.27, 0.13, 0.27)));
  }
  return d * 0.92;
}

float gateArchSDF(vec2 q) {
  return sdArch2D(q, 3.5, 7.8, 3.5);
}

float gateSDF(vec3 p) {
  float env = sdBox(p - vec3(0.0, 10.0, -41.0), vec3(13.5, 10.0, 6.5));
  if (env > 0.6) return env;

  float d = 1e5;
  float yl = p.y - BASE_Y;

  // Main gate block, with crenellated roofline.
  float mainTop = 14.22 + 0.58 * step(0.24, fract(p.x / 1.55 + 0.5));
  float mainBox = sdBox(vec3(p.x, p.y - (BASE_Y + mainTop) * 0.5, p.z + 40.3),
                        vec3(9.0, (mainTop - BASE_Y) * 0.5, 3.0));
  float arch = gateArchSDF(vec2(p.x, yl));
  float tunnel = max(arch, p.z - (-39.3));
  mainBox = max(mainBox, -tunnel);
  d = min(d, mainBox);

  // Twin glazed gate towers.
  for (int s = -1; s <= 1; s += 2) {
    vec3 c = p - vec3(float(s) * 10.15, 0.0, -41.2);
    float top = 17.88 + 0.58 * step(0.26, fract(c.z / 1.4 + 0.5));
    float tower = sdBox(vec3(c.x, p.y - top * 0.5, c.z),
                        vec3(2.35, top * 0.5, 3.15));
    d = min(d, tower + 0.05);
  }
  // Projecting cornice bands on the gate.
  d = min(d, sdBox(p - vec3(0.0, 14.15, -43.35), vec3(9.35, 0.22, 0.35)));
  return d * 0.9;
}

float bannersSDF(vec3 p) {
  float env = min(
    sdBox(p - vec3(-10.15, 21.6, -44.2), vec3(1.6, 2.6, 1.0)),
    sdBox(p - vec3( 10.15, 21.6, -44.2), vec3(1.6, 2.6, 1.0)));
  if (env > 0.5) return env;
  float d = 1e5;
  for (int i = 0; i < 2; i++) {
    float s = i == 0 ? -1.0 : 1.0;
    float cx = s * 10.15;
    float baseZ = -44.72;
    d = min(d, sdCapsule(p, vec3(cx, 18.2, baseZ), vec3(cx, 23.55, baseZ), 0.075));
    d = min(d, sdEllipsoid(p - vec3(cx, 23.72, baseZ), vec3(0.12, 0.16, 0.12)));
    d = min(d, sdCapsule(p, vec3(cx - 0.92, 23.36, baseZ), vec3(cx + 0.92, 23.36, baseZ), 0.055));
    float xo = p.x - cx;
    if (abs(xo) < 0.95 && p.y > 19.75 && p.y < 23.45) {
      float wave = 0.11 * sin(p.y * 2.4 + float(i) * 1.7) + 0.055 * sin(xo * 4.6 + p.y * 1.1 + float(i));
      float zc = baseZ - 0.15 + wave;
      float cloth = sdBox(vec3(xo, p.y - 21.55, p.z - zc), vec3(0.72, 1.62, 0.045));
      float notch = max(p.y - 20.35 - abs(xo) * 1.1, 19.6 - p.y);
      cloth = max(cloth, -notch);
      d = min(d, cloth);
    }
  }
  return d * 0.82;
}

float timberSDF(vec3 p) {
  vec3 q = p - vec3(-12.0, TOP_Y, -13.5);
  float env = sdBox(q - vec3(1.6, 4.6, 0.6), vec3(7.7, 5.4, 2.4));
  if (env > 0.6) return env;
  float d = sdBox(q - vec3(0.0, 0.22, 0.0), vec3(1.38, 0.22, 1.38));
  d = min(d, sdCapsule(q, vec3(0.0, 0.3, 0.0), vec3(0.0, 8.15, 0.0), 0.23));
  d = min(d, sdCapsule(q, vec3(-1.22, 0.3, 0.0), vec3(-0.05, 3.05, 0.0), 0.125));
  d = min(d, sdCapsule(q, vec3(0.0, 0.3, -1.18), vec3(0.0, 2.95, -0.05), 0.115));
  vec3 tip = vec3(8.60, 8.50, 2.30);
  d = min(d, sdCapsule(q, vec3(-0.15, 7.5, -0.1), vec3(-2.95, 7.78, -1.0), 0.165));
  d = min(d, sdCapsule(q, vec3(0.0, 7.95, 0.0), tip, 0.19));
  d = min(d, sdCapsule(q, vec3(0.0, 5.05, 0.0), vec3(4.3, 8.24, 1.15), 0.105));
  d = min(d, sdCapsule(q, vec3(8.05, 8.42, 2.17), vec3(8.05, 3.86, 2.17), 0.045));
  d = min(d, sdBox(q - vec3(8.05, 3.26, 2.17), vec3(0.67, 0.56, 0.52)));
  return d * 0.86;
}

float podiumSDF(vec3 p) {
  float r = length(p.xz);
  float d = p.y - 0.12;
  // Three broad stepped rings.
  d = min(d, sdCappedCylinderY(p, 46.2, -0.4, 0.4) * 0.95);
  d = min(d, sdCappedCylinderY(p, 45.4, -0.4, 0.8) * 0.95);
  d = min(d, sdCappedCylinderY(p, 44.6, -0.4, 1.2) * 0.95);
  // Gate stairs descending to the processional road.
  d = min(d, sdBox(p - vec3(0.0, 0.45, -45.05), vec3(7.6, 0.45, 0.48)));
  d = min(d, sdBox(p - vec3(0.0, 0.30, -45.95), vec3(7.6, 0.30, 0.48)));
  d = min(d, sdBox(p - vec3(0.0, 0.15, -46.85), vec3(7.6, 0.15, 0.48)));

  // Crenellated parapet around the podium terrace, open at the gate.
  float theta = atan(p.z, p.x);
  float mf = fract(theta * 44.45 / 2.2);
  float merlon = step(0.22, mf) * step(mf, 0.78);
  float top = 2.10 + 0.38 * merlon;
  float par = max(abs(r - 44.45) - 0.27, max(BASE_Y - 0.05 - p.y, p.y - top));
  par = max(par, -sdBox(p - vec3(0.0, 2.2, -44.5), vec3(8.6, 1.8, 1.4)));
  d = min(d, par * 0.9);
  return d;
}

float towerSDF(vec3 p, float detail) {
  float env = sdBox(p - vec3(0.0, 54.0, 0.0), vec3(50.0, 57.0, 50.0));
  if (env > 2.5) return env;

  float d = 1e5;
  d = min(d, podiumSDF(p));
  d = min(d, gateSDF(p));

  float t = (p.y - BASE_Y) / TIER_H;
  if (t > -0.35 && t < N_TIERS + 0.35) {
    float kc = clamp(floor(t), 0.0, N_TIERS - 1.0);
    d = min(d, towerTierSDF(p, kc));
    if (detail > 0.5) {
      if (kc > 0.5) d = min(d, towerTierSDF(p, kc - 1.0));
      if (kc < N_TIERS - 0.5) d = min(d, towerTierSDF(p, kc + 1.0));
    }
  }
  d = min(d, coreSDF(p));

  // Terrace cap and summit shrine.
  d = min(d, sdCappedCylinderY(p - vec3(0.0, TOP_Y - 0.25, 0.0), 21.45, -0.25, 0.25) * 0.93);
  d = min(d, shrineSDF(p));
  d = min(d, timberSDF(p));
  if (detail > 0.5) d = min(d, bannersSDF(p));
  return d;
}

// -----------------------------------------------------------------------------
// Plain, canal and bridge
// -----------------------------------------------------------------------------
float canalCenter(float x) {
  return -63.5 + 4.0 * sin(x * 0.035) + 1.6 * sin(x * 0.013 + 0.6);
}

float canalHalfWidth(float x) {
  return 6.2 + 0.5 * sin(x * 0.07 + 1.0);
}

float terrainHeight(vec2 xz) {
  float r = length(xz);
  float n = fbm(vec3(xz.x * 0.012, 3.7, xz.y * 0.012), 3);
  float h = 0.14 + (n - 0.5) * (0.32 + 0.55 * smoothstep(75.0, 190.0, r));
  // Flatten the city terrace and the processional road.
  h = mix(h, 0.14, (1.0 - smoothstep(46.0, 68.0, r)) * 0.85);
  float road = (1.0 - smoothstep(5.0, 12.0, abs(xz.x))) * smoothstep(-48.0, -54.0, xz.y);
  h = mix(h, 0.20, road * 0.92);
  // Low rolling steppe and distant hills beyond the irrigated plain.
  float farBlend = smoothstep(135.0, 420.0, r);
  if (farBlend > 0.001) {
    float hills = (fbm(vec3(xz.x * 0.0062, 17.0, xz.y * 0.0062), 4) - 0.44) * 30.0
                + (fbm(vec3(xz.x * 0.021, 3.0, xz.y * 0.021), 3) - 0.45) * 5.0;
    h += farBlend * max(hills, -3.0);
  }
  // Carve the canal.
  float c = canalCenter(xz.x);
  float w = canalHalfWidth(xz.x);
  float inCanal = 1.0 - smoothstep(w - 2.0, w + 2.8, abs(xz.y - c));
  h -= 2.35 * inCanal;
  return h;
}

float terrainSDF(vec3 p) {
  return (p.y - terrainHeight(p.xz)) * 0.55;
}

float waterSDF(vec3 p) {
  float w = canalHalfWidth(p.x) - 0.15;
  float c = abs(p.z - canalCenter(p.x)) - w;
  return max(p.y - WATER_Y, c);
}

float bridgeDeckY(float z) {
  float u = clamp((z + 62.6) / 15.0, -1.0, 1.0);
  float k = 1.0 - u * u;
  return 0.24 + 1.85 * k * k;
}

float bridgeSDF(vec3 p) {
  vec3 q = p - vec3(0.0, 0.0, -62.6);
  float env = sdBox(q - vec3(0.0, 0.6, 0.0), vec3(6.0, 3.6, 15.5));
  if (env > 0.6) return env;

  float top = bridgeDeckY(p.z);
  float d = 1e5;
  // Deck with gentle camber.
  float deck = sdBox(vec3(p.x, p.y - (top - 0.225), p.z + 62.6), vec3(4.95, 0.225, 15.0)) * 0.9;
  d = min(d, deck);

  // Side parapets with merlons.
  float mf = fract(p.z / 1.5);
  float merlon = step(0.20, mf) * step(mf, 0.80);
  float ptop = top + 0.92 + 0.26 * merlon;
  float par = max(abs(abs(p.x) - 4.72) - 0.22, max(top - 0.12 - p.y, p.y - ptop));
  d = min(d, par * 0.88);

  // Spandrel wall with three arches over the water.
  if (abs(p.z + 62.6) < 13.4 && p.y < top) {
    float solid = sdBox(vec3(p.x, p.y - (top - 1.35), p.z + 62.6), vec3(4.65, 1.35, 12.5)) * 0.9;
    vec3 a = vec3(abs(p.x), p.y, p.z + 62.6);
    float cent = mod(a.z + 3.6, 7.2) - 3.6;
    float r = 2.42;
    float spring = -0.80;
    float topA = spring + sqrt(max(0.0, r * r - cent * cent));
    float cutArch = max(abs(cent) - r, a.y - topA);
    solid = max(solid, -cutArch);
    d = min(d, solid);
  }
  return d;
}

// -----------------------------------------------------------------------------
// Date palms
// -----------------------------------------------------------------------------
const int N_PALMS = 16;
const vec4 PALMS[16] = vec4[16](
  vec4(-28.0, -75.0,  9.8, 0.3), vec4( 56.0, -72.0, 10.8, 1.7),
  vec4(-44.0, -73.0,  9.4, 2.4), vec4( 70.0, -75.0, 10.6, 4.1),
  vec4(-66.0, -49.5,  9.2, 0.8), vec4( 48.0, -52.0, 10.2, 3.3),
  vec4( 28.0, -48.5,  8.6, 5.0), vec4(-14.0, -51.0,  9.4, 2.9),
  vec4( 82.0, -61.0, 10.2, 1.1), vec4(-62.0, -58.0, 10.8, 4.7),
  vec4( 74.0, -88.0, 11.6, 5.8), vec4(-38.0, -90.0, 10.6, 3.8),
  vec4(-58.0, -98.0, 11.0, 2.2), vec4( 64.0,-110.0, 11.4, 3.5),
  vec4(-86.0, -80.0, 10.2, 0.4), vec4( 56.0, -47.5,  9.8, 2.0)
);vec2 palmLean(float ph) {
  float a = ph * 2.31;
  return vec2(cos(a), sin(a)) * (0.5 + 0.35 * sin(ph * 2.7));
}

float frondSDF(vec3 f, float len, float s0, float s1, float toothPhase) {
  float u = clamp(f.x / len, 0.0, 1.0);
  // Cubic arch: slope s0 at the crown, s1 at the drooping tip.
  float C = (s1 + s0) / 1.5;
  float B = -s0 - 0.75 * C;
  float yc = 0.22 + len * (s0 * u + B * u * u + C * u * u * u);
  float slope = s0 + 2.0 * B * u + 3.0 * C * u * u;
  float invs = inversesqrt(1.0 + slope * slope);
  float vdist = abs(f.y - yc) * invs;
  float env = sin(u * PI);
  // Serrated silhouette: broad pinnate blade with rounded teeth.
  float saw = abs(fract(f.x * 3.05 + toothPhase) - 0.5) * 2.0;
  float teeth = 0.55 + 0.45 * smoothstep(0.10, 0.50, saw);
  float w = (0.12 + 0.35 * pow(max(env, 0.0), 0.40)) * mix(1.0, 0.58, smoothstep(0.55, 1.0, u)) * teeth;
  float th = 0.105 * (0.35 + 0.65 * env);
  float d = max(vdist - th, abs(f.z) - w);
  d = max(d, max(-f.x, f.x - len));
  // Flatten the lateral edges slightly like a folded leaf.
  d = max(d, (abs(f.z) - w) * 1.15);
  return d * 0.72;
}

float palmOne(vec3 p, int idx) {
  vec4 pd = PALMS[idx];
  vec3 q = p - vec3(pd.x, 0.06, pd.y);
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
    float leaf = frondSDF(f, len, s0, s1, ph * 3.0 + fi * 1.7);
    crownD = min(crownD, leaf);
  }
  crownD = min(crownD, sdEllipsoid(c - vec3(0.0, 0.10, 0.0), vec3(0.40, 0.42, 0.40)));
  return min(d * 0.95, crownD * 0.90);
}

float palmField(vec3 p) {
  int best = 0;
  float bd = 1e5;
  for (int i = 0; i < N_PALMS; i++) {
    vec2 d = p.xz - PALMS[i].xy;
    float dd = dot(d, d);
    if (dd < bd) { bd = dd; best = i; }
  }
  return palmOne(p, best);
}

float palmShadowField(vec3 p) {
  float d = 1e5;
  for (int i = 0; i < N_PALMS; i++) {
    vec4 pd = PALMS[i];
    vec2 lean = palmLean(pd.w) * 2.3;
    vec2 cc = pd.xy + lean;
    vec3 c = vec3(p.x - cc.x, p.y - (pd.z + 0.2), p.z - cc.y);
    float canopy = sdEllipsoid(c - vec3(0.0, 0.6, 0.0), vec3(3.4, 1.55, 3.4));
    float trunk = sdCapsule(p, vec3(pd.x, 0.1, pd.y), vec3(cc.x, pd.z, cc.y), 0.38);
    d = min(d, min(canopy, trunk));
  }
  return d;
}

// -----------------------------------------------------------------------------
// Mudbrick city at the foot of the tower
// -----------------------------------------------------------------------------
const float CITY_CELL = 10.5;
const float CITY_ZMIN = -40.0;
const float CITY_C = 0.99156;
const float CITY_S = 0.12963;

vec2 cityToLocal(vec2 w) { return vec2(CITY_C * w.x + CITY_S * w.y, -CITY_S * w.x + CITY_C * w.y); }
vec2 cityToWorld(vec2 l) { return vec2(CITY_C * l.x - CITY_S * l.y, CITY_S * l.x + CITY_C * l.y); }

// Returns 1.0 if the cell holds a house, 0.0 if empty.
float cityCell(vec2 cell, out vec2 ctr, out vec2 hsz, out float hTop, out float kind, out float seed) {
  ctr = vec2(0.0); hsz = vec2(1.0); hTop = 1.0; kind = 0.0; seed = 0.0;
  vec2 cc = (cell + 0.5) * CITY_CELL;
  vec2 cw = cityToWorld(cc);
  float rw = length(cw);
  if (rw < 51.5 || rw > 124.0 || cw.y < CITY_ZMIN + 4.0) return 0.0;
  float hx = hash12(cell + 1.3);
  float hy = hash12(cell + 7.9);
  if (hx > 0.62) return 0.0;
  // Keep a few open lanes and small squares.
  if (abs(cw.x) < 5.6 || abs(cw.y) < 5.6) return 0.0;
  vec2 jit = (vec2(hash12(cell + 11.1), hash12(cell + 17.7)) - 0.5) * 3.0;
  ctr = cc + jit;
  kind = step(0.86, hy); // 1.0 = tower house
  vec2 szr = vec2(hash12(cell + 21.3), hash12(cell + 27.1));
  hsz = mix(vec2(2.75, 2.85), vec2(4.05, 3.75), szr) * (1.0 - 0.34 * kind);
  float bh = mix(2.6, 5.6, hash12(cell + 33.7)) * (1.0 + 0.52 * kind);
  hTop = 0.17 + bh;
  seed = hy;
  return 1.0;
}

float citySDF(vec3 p) {
  float r = length(p.xz);
  float bound = max(max(48.0 - r, r - 136.0), max(CITY_ZMIN - p.z, p.y - 17.5));
  if (bound > 2.0) return bound;

  vec2 lp = cityToLocal(p.xz);
  vec2 cell0 = floor(lp / CITY_CELL);
  float d = 1e5;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 cell = cell0 + vec2(float(i), float(j));
      vec2 ctr, hsz;
      float top, kind, seed;
      if (cityCell(cell, ctr, hsz, top, kind, seed) < 0.5) continue;
      vec3 q = vec3(p.x - ctr.x, p.y, p.z - ctr.y);
      float bodyH = (top + 0.45) * 0.5;
      float body = sdBox(q - vec3(0.0, (top - 0.45) * 0.5, 0.0), vec3(hsz.x, bodyH, hsz.y));
      d = min(d, body);
      float roof = sdBox(q - vec3(0.0, top + 0.08, 0.0), vec3(hsz.x + 0.16, 0.14, hsz.y + 0.16));
      d = min(d, roof);
      if (kind > 0.5) {
        vec2 uc = (vec2(seed * 1.7 - 0.85, fract(seed * 5.3) - 0.5)) * vec2(hsz.x, hsz.y) * 0.55;
        d = min(d, sdBox(q - vec3(uc.x, top + 0.9, uc.y), vec3(1.30, 0.82, 1.22)));
        d = min(d, sdBox(q - vec3(uc.x, top + 1.78, uc.y), vec3(1.52, 0.12, 1.42)));
      } else if (seed > 0.52) {
        float domeH = 0.34 * (top - 0.17) + 0.5;
        d = min(d, sdEllipsoid(q - vec3(0.0, top - 0.12, 0.0), vec3(hsz.x * 0.62, domeH, hsz.y * 0.62)));
      }
      // Low courtyard wall in front of some houses.
      if (seed < 0.30) {
        float wallH = 1.15;
        d = min(d, sdBox(q - vec3(0.0, wallH * 0.5, hsz.y + 1.55), vec3(hsz.x + 0.85, wallH * 0.5, 0.16)));
        d = min(d, sdBox(q - vec3(-hsz.x - 0.85, wallH * 0.5, hsz.y + 0.8), vec3(0.16, wallH * 0.5, 0.85)));
      }
    }
  }
  return d * 0.82;
}

// -----------------------------------------------------------------------------
// Townsfolk on the road, bridge and terrace
// -----------------------------------------------------------------------------
const int N_PEOPLE = 16;
const vec4 PEOPLE[16] = vec4[16](
  vec4(  1.8,  0.22, -51.8,  0.40), vec4(  2.9,  0.22, -52.6,  0.20),
  vec4( -2.6,  0.22, -50.4, -0.50), vec4(  0.6,  0.22, -49.0,  0.10),
  vec4( -1.5,  2.02, -60.5,  0.05), vec4(  0.9,  2.04, -60.8,  0.30),
  vec4(  2.2,  0.82, -72.6,  0.00), vec4( -2.0,  1.07, -71.2, -0.30),
  vec4(  9.8,  0.22, -46.4, -0.50), vec4(  8.0,  1.20, -42.5,  0.70),
  vec4( -8.2,  1.20, -41.2, -0.60), vec4( 22.0,  1.20, -36.5,  0.80),
  vec4(  1.4, 91.20, -13.4,  0.30), vec4( -2.2, 91.20, -14.2, -0.40),
  vec4(  6.2, 91.20, -12.4,  0.80), vec4(-10.2, 91.20, -12.6, -0.30)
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
  // Slightly fuller robe hem at the back.
  d = smin(d, sdEllipsoid(q - vec3(0.0, 0.75, -0.03), vec3(0.24, 0.52, 0.22)), 0.08);
  d = smin(d, sdEllipsoid(q - vec3(0.0, 1.30, 0.0), vec3(0.245, 0.20, 0.155)), 0.06);
  d = min(d, sdEllipsoid(q - vec3(0.0, 1.62, 0.015), vec3(0.108, 0.135, 0.115)));
  // Head cloth or cap.
  float cap = hash12(vec2(float(idx), 4.4));
  if (cap > 0.25) {
    d = smin(d, sdEllipsoid(q - vec3(0.0, 1.695, -0.02), vec3(0.132, 0.095, 0.136)), 0.035);
  }
  // Arms, slightly swung.
  float swing = sin(float(idx) * 2.1) * 0.22;
  d = smin(d, sdCapsule(q, vec3(-0.23, 1.40, 0.0), vec3(-0.285, 0.92, swing), 0.060), 0.04);
  d = smin(d, sdCapsule(q, vec3( 0.23, 1.40, 0.0), vec3( 0.285, 0.92, -swing), 0.060), 0.04);
  // A carried bundle or water jar on some figures.
  if (cap < 0.32) {
    d = min(d, sdEllipsoid(q - vec3(0.25, 1.47, -0.05), vec3(0.17, 0.21, 0.17)));
  }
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
  d = min(d, bridgeSDF(p));
  d = min(d, palmField(p));
  d = min(d, citySDF(p));
  d = min(d, peopleField(p));
  return d;
}

float mapScene(vec3 p) {
  float env = environmentSDF(p);
  float tower = towerSDF(p, 1.0);
  return min(env, tower);
}

float mapShadow(vec3 p) {
  // Objects only: the terrain itself never occludes a shadow ray cast toward
  // the sun, and omitting a flat ground plane keeps distant valleys from
  // self-shadowing below sea level.
  float d = 1e5;
  d = min(d, bridgeSDF(p));
  if (length(p.xz) > 38.0) d = min(d, palmShadowField(p));
  float r = length(p.xz);
  if (p.y < 13.0 && p.z > -44.0 && r > 48.0 && r < 132.0) d = min(d, citySDF(p));
  d = min(d, towerSDF(p, 0.0));
  return d;
}

// -----------------------------------------------------------------------------
// Sky and atmosphere
// -----------------------------------------------------------------------------
vec3 skyColor(vec3 rd) {
  float up = clamp(rd.y, 0.0, 1.0);
  float h = pow(up, 0.42);
  vec3 col = mix(uSkyHorizon, uSkyZenith, h);

  float sunAmount = max(dot(rd, uSunDir), 0.0);
  col += uSunColor * pow(sunAmount, 8.0) * 0.14;
  col += uSunColor * pow(sunAmount, 70.0) * 0.38;
  col += uSunColor * pow(sunAmount, 1400.0) * 14.0;

  // Broad desert dust haze hugging the horizon.
  float horizon = 1.0 - smoothstep(0.0, 0.17, up);
  col = mix(col, mix(uSkyHorizon, vec3(0.62, 0.46, 0.31), 0.34) * 0.96, horizon * 0.34);

  // Layered fair-weather cloud deck.
  if (rd.y > 0.012) {
    vec2 cuv = rd.xz / (rd.y + 0.16) * 0.48 + vec2(1.3, 0.4);
    float base = fbm(vec3(cuv, 4.2), 4);
    float detail = fbm(vec3(cuv * 2.8 + 3.1, 8.7), 3);
    float dens = base + detail * 0.24 - 0.020;
    float cloud = smoothstep(0.495, 0.605, dens);
    cloud *= smoothstep(0.015, 0.12, rd.y);
    if (cloud > 0.002) {
      vec2 sunUv = normalize(uSunDir.xz + vec2(1e-4)) * 0.14;
      float litSample = fbm(vec3(cuv + sunUv, 4.2), 3);
      float lit = clamp(0.54 + (base - litSample) * 4.6, 0.08, 1.0);
      vec3 cloudDark = mix(uSkyZenith * 1.10, uSkyHorizon * 0.48, 0.32) * 0.82 + vec3(0.025, 0.028, 0.032);
      vec3 cloudLit = uSunColor * 1.12 + uSkyHorizon * 0.46 + vec3(0.10);
      vec3 ccol = mix(cloudDark, cloudLit, lit);
      ccol = mix(ccol, uSkyHorizon, 0.22 * (1.0 - up));
      col = mix(col, ccol, cloud * 0.93);
    }
  }

  // Distant Zagros ridgeline, lost in dust.
  if (rd.y > -0.02 && rd.y < 0.15) {
    float az = atan(rd.z, rd.x);
    float ridge = 0.024 + 0.017 * sin(az * 1.7 + 0.4) + 0.010 * sin(az * 4.1 + 1.3)
                + 0.008 * sin(az * 9.0 + 0.2) + 0.007 * vnoise(vec3(az * 1.8, 2.7, 0.0));
    ridge *= 0.55 + 0.55 * smoothstep(-0.6, 0.9, cos(az - 0.8));
    float mask = smoothstep(ridge, ridge + 0.006, rd.y);
    vec3 mont = mix(uSkyHorizon * 0.82, vec3(0.26, 0.27, 0.30), 0.34);
    col = mix(mont, col, mask);
  }
  return col;
}

vec3 hazeColor(vec3 rd) {
  vec3 h = mix(uSkyHorizon, uSkyZenith, 0.10);
  float s = max(dot(rd, uSunDir), 0.0);
  vec3 dust = vec3(0.50, 0.365, 0.245);
  return mix(h, dust, 0.34) * 0.92 + uSunColor * (0.04 + 0.08 * pow(s, 5.0));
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
const vec3 BRICK_A = vec3(0.085, 0.036, 0.016);
const vec3 BRICK_B = vec3(0.195, 0.090, 0.043);
const vec3 MORTAR = vec3(0.215, 0.155, 0.100);
const vec3 DUST = vec3(0.225, 0.158, 0.096);
const vec3 GLAZE_BLUE_A = vec3(0.006, 0.016, 0.075);
const vec3 GLAZE_BLUE_B = vec3(0.014, 0.044, 0.185);
const vec3 GLAZE_TURQ = vec3(0.012, 0.092, 0.112);
const vec3 GLAZE_GOLD = vec3(0.300, 0.178, 0.034);
const vec3 GLAZE_CREAM = vec3(0.250, 0.190, 0.118);

vec3 bakedBrickColor(vec3 p, vec3 n, vec2 uv, vec3 T, vec3 B, inout vec3 nOut, float bump) {
  vec2 size = vec2(0.68, 0.19);
  vec3 bi = brickInfo(uv, size);
  float tone = bi.x;
  float mortar = bi.y;
  float tone2 = bi.z;
  vec3 c = mix(BRICK_A, BRICK_B, tone);
  float clinker = smoothstep(0.84, 0.95, tone2) * (1.0 - mortar);
  c = mix(c, BRICK_A * 0.55, clinker * 0.72);
  float pale = smoothstep(0.90, 0.995, tone) * (1.0 - mortar);
  c = mix(c, BRICK_B * 1.16, pale * 0.42);
  float grain = fbm(p * 5.5 + 3.0, 3);
  c *= 0.82 + 0.34 * grain;

  // Wide, vertical weathering streaks and salt bloom.
  float streak = smoothstep(0.52, 0.84, fbm(vec3(uv.x * 0.45, uv.y * 0.055, p.y * 0.02), 3));
  c *= mix(1.0, 0.70, streak * 0.55);
  float salt = smoothstep(0.68, 0.90, fbm(p * 0.33 + 11.0, 3));
  c = mix(c, c * 1.16 + vec3(0.035, 0.030, 0.022), salt * 0.28);

  c = mix(c, MORTAR, mortar * 0.86);
  // Wind-blown dust settles on upward-facing ledges.
  float dust = smoothstep(0.35, 0.85, n.y + 0.2 * fbm(p * 0.8, 2));
  c = mix(c, DUST, dust * 0.42);
  // Sand splash on the lowest courses.
  c = mix(c, DUST * 0.92, smoothstep(4.0, 0.4, p.y) * 0.22);

  if (bump > 0.0) {
    nOut = brickBump(nOut, uv, size, T, B, bump);
    nOut = detailNormal(nOut, p, 9.0, 0.004 * bump);
  }
  return c;
}

vec3 glazedBrickColor(vec2 uv, vec3 T, vec3 B, inout vec3 nOut, float bump, float weathering) {
  vec2 size = vec2(0.33, 0.15);
  vec3 bi = brickInfo(uv, size);
  vec3 c = mix(GLAZE_BLUE_A, GLAZE_BLUE_B, bi.x);
  c *= 0.84 + 0.28 * fbm(vec3(uv * 1.7, 4.1), 2);
  c = mix(c, vec3(0.010, 0.013, 0.022), bi.y * 0.62);
  c = mix(c, DUST * 0.85, weathering * 0.14);
  if (bump > 0.0) {
    nOut = brickBump(nOut, uv, size, T, B, bump * 0.6);
  }
  return c;
}

vec3 glazeWeather(vec3 c, vec3 p, float amount) {
  float dust = smoothstep(0.40, 0.84, fbm(p * 0.42 + 2.0, 3));
  float streak = smoothstep(0.52, 0.90, fbm(vec3(p.x * 0.75, p.y * 0.11, p.z * 0.75), 3));
  c = mix(c, c * 0.62 + DUST * 0.26, dust * amount);
  c *= mix(1.0, 0.74, streak * amount * 0.75);
  return c;
}

// A stylised striding lion in glazed relief for the gate towers.
float lionRelief(vec2 q) {
  // q: x forward, y up, roughly 3.2 m long and 2.2 m tall.
  float d = sdEllipsoid(vec3(q - vec2(0.05, 0.10), 0.0), vec3(0.62, 0.27, 0.30));
  d = smin(d, sdEllipsoid(vec3(q - vec2(0.62, 0.32), 0.0), vec3(0.28, 0.32, 0.28)), 0.12);
  d = smin(d, sdEllipsoid(vec3(q - vec2(0.92, 0.56), 0.0), vec3(0.24, 0.22, 0.22)), 0.08);
  d = smin(d, sdCapsule(vec3(q, 0.0), vec3(0.98, 0.68, 0.0), vec3(1.22, 0.48, 0.0), 0.13), 0.08);
  // Front legs, one advanced.
  d = smin(d, sdCapsule(vec3(q, 0.0), vec3(0.62, -0.08, 0.0), vec3(0.80, -0.65, 0.0), 0.115), 0.08);
  d = smin(d, sdCapsule(vec3(q, 0.0), vec3(0.52, -0.10, 0.0), vec3(0.34, -0.66, 0.0), 0.105), 0.08);
  d = smin(d, sdCapsule(vec3(q, 0.0), vec3(0.82, -0.63, 0.0), vec3(0.96, -0.70, 0.0), 0.10), 0.08);
  d = smin(d, sdCapsule(vec3(q, 0.0), vec3(0.34, -0.64, 0.0), vec3(0.45, -0.70, 0.0), 0.095), 0.08);
  // Hind legs.
  d = smin(d, sdCapsule(vec3(q, 0.0), vec3(-0.38, -0.05, 0.0), vec3(-0.54, -0.64, 0.0), 0.13), 0.08);
  d = smin(d, sdCapsule(vec3(q, 0.0), vec3(-0.52, -0.05, 0.0), vec3(-0.86, -0.62, 0.0), 0.12), 0.08);
  d = smin(d, sdCapsule(vec3(q, 0.0), vec3(-0.54, -0.62, 0.0), vec3(-0.42, -0.69, 0.0), 0.105), 0.08);
  d = smin(d, sdCapsule(vec3(q, 0.0), vec3(-0.86, -0.60, 0.0), vec3(-0.74, -0.69, 0.0), 0.10), 0.08);
  // Tail curling over the back.
  d = smin(d, sdCapsule(vec3(q, 0.0), vec3(-0.55, 0.18, 0.0), vec3(-0.92, 0.44, 0.0), 0.055), 0.06);
  d = smin(d, sdCapsule(vec3(q, 0.0), vec3(-0.92, 0.44, 0.0), vec3(-1.04, 0.10, 0.0), 0.05), 0.06);
  return d;
}

void gatePanelColor(vec3 p, vec3 n, vec3 T, vec3 B, vec2 uv, out vec3 c, out float glaze) {
  float yl = p.y - BASE_Y;
  float depth = p.z + 43.3;
  // Tunnel and cedar doors.
  if (depth > 0.28 && abs(p.x) < 4.1 && yl < 12.7 && p.z < -38.6) {
    if (depth > 3.72) {
      float band = step(0.86, fract(yl / 1.42 + 0.1));
      float seam = smoothstep(0.055, 0.0, abs(p.x));
      float stud = smoothstep(0.16, 0.07, length(vec2(fract(p.x / 0.82 + 0.5) - 0.5, fract(yl / 0.70 + 0.5) - 0.5) * vec2(0.82, 0.70)));
      vec3 wood = mix(vec3(0.060, 0.026, 0.011), vec3(0.135, 0.062, 0.026), fbm(vec3(p.x * 3.2, yl * 0.45, 2.0), 3));
      c = mix(wood, vec3(0.30, 0.19, 0.062), band * 0.84);
      c = mix(c, vec3(0.42, 0.285, 0.10), stud * 0.68 * (1.0 - band));
      c = mix(c, vec3(0.010, 0.007, 0.005), seam * 0.85);
      glaze = 0.0;
      return;
    }
    // Inside of the gate passage: deep blue glazed brick with a turquoise band.
    c = glazedBrickColor(uv, T, B, n, 0.25, 0.0) * 0.55;
    float band = smoothstep(0.16, 0.0, abs(yl - 6.4));
    c = mix(c, GLAZE_TURQ * 0.50, band * 0.62);
    glaze = 1.0;
    return;
  }

  // Lapis-blue glazed brick ground.
  vec3 blue = glazedBrickColor(uv, T, B, n, 0.35, 0.14);
  c = blue;
  glaze = 1.0;

  // Clean turquoise framing rails.
  float rails = smoothstep(0.10, 0.03, abs(yl - 12.95)) + smoothstep(0.085, 0.025, abs(yl - 13.38))
              + smoothstep(0.085, 0.025, abs(yl - 0.42)) + smoothstep(0.07, 0.02, abs(yl - 0.74));
  c = mix(c, GLAZE_TURQ, clamp(rails, 0.0, 1.0) * 0.88);
  // Cream rails bounding the main blue field.
  float railsC = smoothstep(0.075, 0.02, abs(yl - 12.72)) + smoothstep(0.065, 0.02, abs(yl - 0.94));
  c = mix(c, GLAZE_CREAM, clamp(railsC, 0.0, 1.0) * 0.75);

  // Crenellated frieze along the roofline: cream merlons with gold cores.
  if (yl > 13.45 && yl < 14.12 && abs(n.z) > 0.5) {
    float px = fract(p.x / 1.18 + 0.5);
    float halfW = 0.36 - 0.15 * smoothstep(0.0, 1.0, abs(yl - 13.79) / 0.33);
    float crenel = step(abs(px - 0.5), halfW) * step(abs(yl - 13.79), 0.32);
    c = mix(c, GLAZE_CREAM, crenel);
    float core = step(abs(px - 0.5), halfW * 0.42) * step(abs(yl - 13.79), 0.18);
    c = mix(c, GLAZE_GOLD, core);
  }
  // Coping of the crenellations.
  if ((yl > 14.16 || n.y > 0.6) && abs(n.z) > 0.3) {
    c = mix(glazedBrickColor(uv, T, B, n, 0.25, 0.15), GLAZE_CREAM * 0.8, 0.45);
  }

  if (abs(n.z) > 0.55 && p.z < -42.8) {
    float ax = abs(p.x);
    bool inArch = false;
    // Arch surround: segmented cream and gold voussoirs, framed in turquoise.
    if (yl > 7.8) {
      float rr = length(vec2(p.x, yl - 7.8));
      if (rr > 3.5 && rr < 4.36) {
        float ang = atan(yl - 7.8, p.x);
        float seg = floor((ang + PI * 0.5) / (PI * 0.5) * 13.0 + 0.5);
        vec3 vc = mix(GLAZE_CREAM, GLAZE_GOLD, mod(seg, 2.0)) * (0.88 + 0.14 * fbm(vec3(uv * 2.1, 7.0), 2));
        vc *= 0.80 + 0.20 * smoothstep(4.38, 4.22, rr);
        float joint = smoothstep(0.055, 0.0, abs(fract((ang + PI * 0.5) / (PI * 0.5) * 13.0 + 0.5) - 0.5));
        vc = mix(vc, GLAZE_BLUE_A * 1.8, joint * 0.55);
        if (rr > 4.28) vc = GLAZE_TURQ;
        c = vc;
        inArch = true;
      } else if (rr >= 4.36 && rr < 4.54) {
        c = GLAZE_TURQ;
        inArch = true;
      }
    } else if (ax > 3.5) {
      float jw = ax - 3.5;
      if (jw < 0.86) {
        float seg = floor(yl / 0.62 + 0.5);
        vec3 vc = mix(GLAZE_CREAM, GLAZE_GOLD, mod(seg, 2.0) * 0.85) * (0.88 + 0.14 * fbm(vec3(uv * 2.0, 3.0), 2));
        float joint = smoothstep(0.055, 0.0, abs(fract(yl / 0.62 + 0.5) - 0.5));
        vc = mix(vc, GLAZE_BLUE_A * 1.8, joint * 0.55);
        if (jw > 0.78) vc = GLAZE_TURQ;
        c = vc;
        inArch = true;
      } else if (jw < 1.04) {
        c = GLAZE_TURQ;
        inArch = true;
      }
    }

    if (!inArch) {
      // Spandrel rosettes, two per side.
      for (int s = -1; s <= 1; s += 2) {
        for (int r = 0; r < 2; r++) {
          vec2 dq = vec2(p.x - float(s) * 5.95, yl - (8.85 + float(r) * 2.35));
          float rad = length(dq);
          if (rad < 0.95) {
            float a = atan(dq.y, dq.x);
            float petals = 0.5 + 0.5 * cos(a * 8.0);
            float rosette = smoothstep(0.67, 0.59, rad) * smoothstep(0.20, 0.28, rad + petals * 0.20);
            float centre = smoothstep(0.25, 0.18, rad);
            c = mix(c, GLAZE_CREAM, rosette);
            c = mix(c, GLAZE_GOLD, centre);
            c = mix(c, GLAZE_TURQ, smoothstep(0.085, 0.035, abs(rad - 0.78)) * 0.88);
          }
        }
      }
      // Vertical jamb panels: turquoise border rails with cream lozenges.
      float panel = step(4.78, ax) * step(ax, 7.62) * step(yl, 12.3);
      if (panel > 0.5) {
        float edge = smoothstep(0.10, 0.03, abs(ax - 4.86)) + smoothstep(0.10, 0.03, abs(ax - 7.54));
        c = mix(c, GLAZE_TURQ, clamp(edge, 0.0, 1.0) * 0.82);
        float cx = ax - 6.20;
        float cy = mod(yl + 1.2, 2.55) - 1.275;
        float loz = abs(cx) / 0.42 + abs(cy) / 0.82;
        c = mix(c, GLAZE_CREAM, smoothstep(1.0, 0.91, loz));
        c = mix(c, GLAZE_GOLD, smoothstep(0.32, 0.19, loz));
      }
    }
    c = glazeWeather(c, p, 0.34);
    return;
  }

  // Side returns and tower faces: glazed brick with turquoise bands and lions.
  if (abs(n.x) > 0.55 && abs(p.z + 41.2) < 3.2) {
    float sgn = sign(n.x);
    float bands = smoothstep(0.11, 0.03, abs(mod(yl + 0.2, 5.6) - 0.35));
    c = mix(c, GLAZE_TURQ, bands * 0.72);
    float panel = mod(yl + 0.2, 5.6);
    vec2 lq2 = vec2((p.z + 41.2) * sgn * 0.70, (panel - 3.0) * 0.86);
    float lion = lionRelief(lq2);
    float lionMask = smoothstep(0.07, -0.03, lion);
    if (yl > 0.9 && yl < 12.4) {
      c = mix(c, mix(GLAZE_CREAM, GLAZE_GOLD, 0.30), lionMask * 0.93);
      float inner = smoothstep(0.04, -0.08, lionRelief(lq2 + vec2(-0.07, 0.02)));
      c = mix(c, GLAZE_GOLD * 0.9, lionMask * (1.0 - inner) * 0.32);
    }
    if (yl > 13.45 && yl < 14.12) {
      float px = fract((p.z + 41.2) / 1.18 + 0.5);
      float halfW = 0.36 - 0.15 * smoothstep(0.0, 1.0, abs(yl - 13.79) / 0.33);
      float crenel = step(abs(px - 0.5), halfW) * step(abs(yl - 13.79), 0.32);
      c = mix(c, GLAZE_CREAM, crenel * 0.9);
      c = mix(c, GLAZE_GOLD, step(abs(px - 0.5), halfW * 0.42) * step(abs(yl - 13.79), 0.18) * 0.9);
    }
    if (yl > 14.16 || n.y > 0.6) {
      c = mix(glazedBrickColor(uv, T, B, n, 0.25, 0.15), GLAZE_CREAM * 0.8, 0.45);
    }
    c = glazeWeather(c, p, 0.34);
  }
}

void materialAt(vec3 p, vec3 n, out vec3 albedo, out float roughness, out float metalness, out float glaze, out bool water, out bool foliage, out bool wood) {
  albedo = DUST * 0.8;
  roughness = 0.85;
  metalness = 0.0;
  glaze = 0.0;
  water = false;
  foliage = false;
  wood = false;

  float r = length(p.xz);
  float theta = atan(p.z, p.x);
  float phase = theta < 0.0 ? theta / TAU + 1.0 : theta / TAU;

  // Townsfolk: linen and dyed wool robes, headcloths, skin.
  if (p.y > 0.2 && p.y < 94.0) {
    int pb = 0;
    float pbd = 1e5;
    for (int i = 0; i < N_PEOPLE; i++) {
      vec3 pc = vec3(PEOPLE[i].x, PEOPLE[i].y + 1.0, PEOPLE[i].z);
      float dd = length(p - pc);
      if (dd < pbd) { pbd = dd; pb = i; }
    }
    if (pbd < 1.60) {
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
            hc *= 0.82 + 0.24 * fbm(p * 8.0, 2);
            albedo = hc;
            roughness = 0.86;
          } else {
            albedo = vec3(0.22, 0.118, 0.060) * (0.88 + 0.20 * fbm(p * 7.0, 2));
            roughness = 0.62;
          }
          return;
        }
        float hue = hash12(vec2(float(pb), 8.8));
        vec3 cl;
        if (hue < 0.32) cl = vec3(0.305, 0.255, 0.175);
        else if (hue < 0.54) cl = vec3(0.245, 0.060, 0.040);
        else if (hue < 0.74) cl = vec3(0.060, 0.085, 0.180);
        else if (hue < 0.88) cl = vec3(0.300, 0.190, 0.060);
        else cl = vec3(0.355, 0.295, 0.195);
        float ang = atan(q.z, q.x);
        float folds = 0.5 + 0.5 * sin(ang * 11.0 + q.y * 2.0);
        cl *= 0.80 + 0.28 * folds;
        float stripe = smoothstep(0.055, 0.02, abs(q.y - 1.23)) + smoothstep(0.06, 0.02, abs(q.y - 0.30)) * 0.65;
        cl = mix(cl, cl * vec3(0.48, 0.40, 0.34), clamp(stripe, 0.0, 1.0) * 0.62);
        float belt = smoothstep(0.045, 0.015, abs(q.y - 1.01));
        cl = mix(cl, vec3(0.095, 0.060, 0.032), belt * 0.70);
        if (capH < 0.32 && q.x > 0.21 && q.y > 1.28) cl = vec3(0.195, 0.125, 0.058);
        albedo = cl;
        roughness = 0.86;
        return;
      }
    }
  }

  // Water surface.
  if (abs(p.y - WATER_Y) < 0.08 && abs(p.z - canalCenter(p.x)) < canalHalfWidth(p.x)) {
    water = true;
    return;
  }

  // Bridge masonry.
  if (abs(p.x) < 5.4 && p.z > -78.0 && p.z < -47.0 && p.y > -2.8 && p.y < 5.5) {
    float top = bridgeDeckY(p.z);
    if (p.y > top - 0.06) {
      vec2 uv = vec2(abs(p.x) < 4.5 ? p.x + 0.4 : p.x, p.z);
      vec3 bi = brickInfo(uv, vec2(1.1, 0.62));
      albedo = mix(vec3(0.14, 0.10, 0.06), vec3(0.24, 0.19, 0.125), bi.x);
      albedo *= 0.82 + 0.28 * fbm(p * 2.6, 3);
      albedo = mix(albedo, vec3(0.05, 0.036, 0.023), bi.y * 0.65);
      roughness = 0.8;
    } else {
      vec2 uv = (abs(n.x) > 0.5) ? vec2(p.z, p.y) : vec2(p.x, p.y);
      vec3 bi = brickInfo(uv, vec2(1.25, 0.55));
      albedo = mix(vec3(0.165, 0.125, 0.075), vec3(0.27, 0.215, 0.145), bi.x);
      albedo *= 0.82 + 0.30 * fbm(p * 1.8 + 7.0, 3);
      albedo = mix(albedo, vec3(0.075, 0.06, 0.042), bi.y * 0.72);
      albedo *= mix(1.0, 0.62, smoothstep(WATER_Y + 1.2, WATER_Y - 0.2, p.y));
      roughness = 0.86;
    }
    return;
  }

  // Date palms: ringed trunks and crowns of arching fronds.
  if (p.y > 0.15 && r > 12.0 && p.y < 20.0) {
    int best = 0;
    float bestD = 1e5;
    for (int i = 0; i < N_PALMS; i++) {
      float hb = length(p.xz - PALMS[i].xy);
      if (hb < bestD) { bestD = hb; best = i; }
    }
    if (bestD < 8.2 && palmOne(p, best) < 0.24) {
      vec4 pd = PALMS[best];
      vec3 q = p - vec3(pd.x, 0.06, pd.y);
      float h = pd.z;
      float ph = pd.w;
      vec2 lean = palmLean(ph);
      float t = clamp(q.y / h, 0.0, 1.0);
      vec2 tq = q.xz - lean * t * t * 2.3;
      float trunkR = length(tq);
      vec2 crown = lean * 2.3;
      vec3 c = vec3(q.x - crown.x, q.y - h, q.z - crown.y);
      if (trunkR < 0.82 && q.y < h + 0.35) {
        float band = floor(q.y * 2.15);
        float ring = fract(q.y * 2.15);
        float ra = hash12(vec2(band, ph * 11.0));
        vec3 tc = mix(vec3(0.045, 0.034, 0.025), vec3(0.115, 0.086, 0.056), ra);
        tc *= 0.74 + 0.34 * smoothstep(0.0, 0.55, ring) * smoothstep(1.0, 0.70, ring);
        tc = mix(tc, vec3(0.105, 0.080, 0.052), smoothstep(h - 1.5, h, q.y) * 0.35);
        tc *= 0.86 + 0.24 * fbm(vec3(q.x * 8.0, q.y * 3.0, q.z * 8.0), 2);
        albedo = tc;
        roughness = 0.9;
        return;
      }
      if (length(c) < 8.2 && c.y > -3.6) {
        float ang = atan(c.z, c.x);
        float fid = floor((ang + PI) / TAU * 14.0 + 0.5);
        float fr = hash12(vec2(fid, ph * 17.0));
        float rr = length(c.xz);
        vec3 lc = mix(vec3(0.036, 0.062, 0.020), vec3(0.108, 0.122, 0.040), fr);
        lc = mix(lc, vec3(0.135, 0.112, 0.048), smoothstep(2.8, 4.5, rr) * 0.50);
        lc = mix(lc, lc * 0.46, smoothstep(0.3, -2.1, c.y) * 0.64);
        lc *= 0.88 + 0.24 * fbm(p * 5.5, 2);
        albedo = lc;
        roughness = 0.66;
        foliage = true;
        return;
      }
    }
  }

  // Banners on the gate towers.
  if (p.y > 19.7 && p.y < 23.95 && p.z < -43.5 && p.z > -45.4 && abs(abs(p.x) - 10.15) < 1.35) {
    float cx = p.x > 0.0 ? 10.15 : -10.15;
    float xo = p.x - cx;
    float baseZ = -44.72;
    if (p.y > 23.50) {
      albedo = vec3(0.55, 0.35, 0.085) * (0.84 + 0.25 * fbm(p * 4.0, 2));
      roughness = 0.25;
      metalness = 0.82;
      return;
    }
    if (abs(p.z - baseZ) < 0.16) {
      vec3 wc = mix(vec3(0.050, 0.030, 0.016), vec3(0.115, 0.070, 0.034), fbm(vec3(p.x * 12.0, p.y * 2.0, p.z * 12.0), 2));
      albedo = wc;
      roughness = 0.78;
      return;
    }
    float wave = 0.11 * sin(p.y * 2.4 + (p.x > 0.0 ? 1.7 : 0.0)) + 0.055 * sin(xo * 4.6 + p.y * 1.1 + (p.x > 0.0 ? 1.0 : 0.0));
    float zc = baseZ - 0.15 + wave;
    if (abs(p.z - zc) < 0.18 && abs(xo) < 0.82 && p.y > 19.7 && p.y < 23.35) {
      vec3 cloth = mix(vec3(0.150, 0.022, 0.040), vec3(0.230, 0.040, 0.055), fbm(vec3(p.x * 5.0, p.y * 2.2, 2.0), 3));
      float weave = 0.5 + 0.5 * sin(p.x * 34.0 + p.y * 5.0) * sin(p.y * 34.0);
      cloth *= 0.86 + 0.18 * weave;
      float border = smoothstep(0.13, 0.04, abs(abs(xo) - 0.62)) + smoothstep(0.12, 0.04, abs(p.y - 20.42));
      cloth = mix(cloth, vec3(0.46, 0.30, 0.075), clamp(border, 0.0, 1.0) * 0.86);
      float rad = length(vec2(xo, p.y - 21.85));
      if (rad < 0.42) {
        vec2 sc = vec2(xo / 0.30, (p.y - 20.55) / 0.72);
        float wp = abs(sc.x) + abs(sc.y);
        vec3 emblem = mix(vec3(0.46, 0.30, 0.075), vec3(0.25, 0.20, 0.11), smoothstep(0.55, 0.85, wp));
        cloth = mix(cloth, emblem, smoothstep(0.40, 0.31, rad));
      }
      albedo = cloth;
      roughness = 0.82;
      return;
    }
    albedo = vec3(0.07, 0.045, 0.026);
    roughness = 0.8;
    return;
  }

  // Summit timber hoist.
  if (p.y > TOP_Y + 0.32 && p.y < TOP_Y + 9.4 && p.x > -15.8 && p.x < -2.0 && p.z > -16.2 && p.z < -10.55) {
    vec3 q = p - vec3(-12.0, TOP_Y, -13.5);
    if (q.x > 7.2 && q.x < 8.9 && q.y > 2.55 && q.y < 3.98 && q.z > 1.5 && q.z < 2.85) {
      vec3 bc = mix(vec3(0.17, 0.135, 0.088), vec3(0.28, 0.225, 0.155), fbm(p * 2.2 + 3.0, 3));
      float joint = smoothstep(0.05, 0.015, abs(fract((q.y - 2.6) / 0.32 + 0.5) - 0.5));
      bc = mix(bc, bc * 0.66, joint * 0.6);
      bc = mix(bc, DUST * 0.9, smoothstep(0.2, 0.85, n.y) * 0.25);
      albedo = bc;
      roughness = 0.86;
      return;
    }
    if (abs(q.x - 8.05) < 0.16 && abs(q.z - 2.17) < 0.16 && q.y > 3.7 && q.y < 8.6) {
      float twist = 0.5 + 0.5 * sin((q.y + atan(q.z - 2.17, q.x - 8.05) * 0.12) * 42.0);
      albedo = mix(vec3(0.14, 0.105, 0.060), vec3(0.24, 0.19, 0.115), twist);
      roughness = 0.9;
      return;
    }
    vec3 wc = mix(vec3(0.052, 0.031, 0.016), vec3(0.125, 0.078, 0.039), fbm(vec3(p.x * 2.0, p.y * 9.0, p.z * 2.0), 3));
    float grain = 0.5 + 0.5 * sin(p.x * 17.0 + p.z * 13.0 + p.y * 3.0);
    wc *= 0.82 + 0.26 * grain;
    wc = mix(wc, DUST * 0.8, smoothstep(0.1, 0.8, n.y) * 0.22);
    albedo = wc;
    roughness = 0.8;
    wood = true;
    return;
  }

  // Summit shrine.
  if (p.y > TOP_Y - 0.1 && abs(p.x) < 10.6 && abs(p.z) < 11.0) {
    vec3 q = p - vec3(0.0, TOP_Y, 0.0);
    vec3 T = normalize(vec3(-n.z, 0.0, n.x));
    vec3 B = vec3(0.0, 1.0, 0.0);

    // Gilded spires on the upper corners.
    if (q.y > 14.32 && abs(abs(q.x) - 4.18) < 0.62 && abs(abs(q.z) - 4.18) < 0.62) {
      albedo = vec3(0.62, 0.40, 0.105) * (0.82 + 0.28 * fbm(p * 2.4, 2));
      roughness = 0.22;
      metalness = 0.88;
      return;
    }

    // Glazed front portal.
    if (q.z < -8.72 && abs(q.x) < 4.15 && q.y < 8.25) {
      float arch = sdArch2D(vec2(q.x, q.y), 1.55, 3.55, 1.55);
      if (q.z > -8.95 && arch < 0.12) {
        float band = step(0.86, fract(q.y / 1.36 + 0.08));
        float stud = smoothstep(0.15, 0.07, length(vec2(fract(q.x / 0.64 + 0.5) - 0.5, fract(q.y / 0.58 + 0.5) - 0.5) * vec2(0.64, 0.58)));
        float seam = smoothstep(0.045, 0.0, abs(q.x));
        vec3 wood = mix(vec3(0.055, 0.024, 0.011), vec3(0.135, 0.062, 0.026), fbm(vec3(q.x * 3.2, q.y * 0.45, 5.0), 3));
        albedo = mix(wood, vec3(0.32, 0.20, 0.065), band * 0.82);
        albedo = mix(albedo, vec3(0.42, 0.285, 0.095), stud * 0.72 * (1.0 - band));
        albedo = mix(albedo, vec3(0.010, 0.007, 0.005), seam * 0.85);
        roughness = 0.42;
        metalness = 0.28;
        return;
      }

      vec2 puv = vec2(q.x, q.y);
      vec3 c = glazedBrickColor(puv, T, B, n, 0.36, 0.12);
      float ax = abs(q.x);

      float railA = smoothstep(0.085, 0.025, abs(q.y - 5.40));
      float railB = smoothstep(0.075, 0.02, abs(q.y - 6.58));
      float railC = smoothstep(0.075, 0.02, abs(q.y - 0.76));
      c = mix(c, GLAZE_CREAM, railA * 0.82);
      c = mix(c, GLAZE_TURQ, railB * 0.85);
      c = mix(c, GLAZE_TURQ, railC * 0.82);

      // Arch surround: segmented cream and gold voussoirs, framed in turquoise.
      bool onArch = false;
      if (q.y > 3.55) {
        float rr = length(vec2(q.x, q.y - 3.55));
        if (rr > 1.55 && rr < 2.22) {
          float ang = atan(q.y - 3.55, q.x);
          float seg = floor((ang + PI * 0.5) / (PI * 0.5) * 11.0 + 0.5);
          vec3 vc = mix(GLAZE_CREAM, GLAZE_GOLD, mod(seg, 2.0));
          c = vc * (0.88 + 0.14 * fbm(vec3(puv * 2.2, 7.0), 2));
          c *= 0.78 + 0.22 * smoothstep(2.25, 2.10, rr);
          float joint = smoothstep(0.06, 0.0, abs(fract((ang + PI * 0.5) / (PI * 0.5) * 11.0 + 0.5) - 0.5));
          c = mix(c, GLAZE_BLUE_A * 1.8, joint * 0.55);
          onArch = true;
        }
        if (rr > 2.16 && rr < 2.34) c = mix(c, GLAZE_TURQ, 0.85);
      } else {
        float jw = abs(ax - 1.885);
        if (jw < 0.34) {
          float seg = floor(q.y / 0.58 + 0.5);
          c = mix(GLAZE_CREAM, GLAZE_GOLD, mod(seg, 2.0) * 0.75) * (0.90 + 0.12 * fbm(vec3(puv * 2.0, 3.0), 2));
          float joint = smoothstep(0.05, 0.0, abs(fract(q.y / 0.58 + 0.5) - 0.5));
          c = mix(c, GLAZE_BLUE_A * 1.8, joint * 0.55);
          onArch = true;
        } else if (jw > 0.27 && jw < 0.43) {
          c = mix(c, GLAZE_TURQ, 0.82);
        }
      }

      // Flanking lozenge chains set into the glazed jambs.
      if (!onArch && ax > 2.2 && q.y > 0.98 && q.y < 5.25) {
        float lx = ax - 3.12;
        float ly = mod(q.y - 0.62, 1.62) - 0.81;
        float loz = abs(lx) / 0.34 + abs(ly) / 0.68;
        float inner = abs(lx) / 0.17 + abs(ly) / 0.36;
        c = mix(c, GLAZE_TURQ, smoothstep(0.09, 0.02, abs(loz - 1.20)) * 0.78);
        c = mix(c, GLAZE_CREAM, smoothstep(1.0, 0.86, loz) * 0.93);
        c = mix(c, GLAZE_GOLD, smoothstep(1.0, 0.80, inner) * 0.88);
      }

      // Frieze above the arch: crisp square crenels in antique gold on lapis.
      if (q.y > 5.74 && q.y < 6.34 && !onArch) {
        float cx = fract(q.x / 1.14 + 0.5);
        float merlon = step(0.27, cx) * step(cx, 0.73);
        c = mix(c, GLAZE_GOLD, merlon * 0.86);
        float notch = step(abs(cx - 0.5), 0.14) * step(q.y, 6.12);
        c = mix(c, GLAZE_CREAM, notch * 0.82);
      }
      if (q.y > 7.2 || n.y > 0.55) {
        c = glazedBrickColor(puv, T, B, n, 0.3, 0.14);
        c = mix(c, GLAZE_CREAM, smoothstep(0.06, 0.0, abs(q.y - 7.24)) * 0.7);
      }
      albedo = glazeWeather(c, p, 0.48);
      roughness = 0.28;
      metalness = 0.20;
      glaze = 1.0;
      return;
    }

    // Glazed plinth around the sanctuary.
    if (q.y < 0.90 && n.y < 0.6) {
      vec2 uv = (abs(n.z) > abs(n.x)) ? vec2(q.x, q.y) : vec2(q.z, q.y);
      vec3 c = glazedBrickColor(uv, T, B, n, 0.34, 0.16);
      float line = smoothstep(0.09, 0.02, abs(q.y - 0.73)) + smoothstep(0.07, 0.02, abs(q.y - 0.16));
      c = mix(c, GLAZE_TURQ, clamp(line, 0.0, 1.0) * 0.85);
      float cells = 0.72;
      float cx = (fract(uv.x / cells + 0.5) - 0.5) * cells;
      float loz = abs(cx) / 0.27 + abs(q.y - 0.45) / 0.22;
      c = mix(c, GLAZE_CREAM, smoothstep(1.0, 0.82, loz) * 0.86);
      c = mix(c, GLAZE_GOLD, smoothstep(0.34, 0.16, loz) * 0.85);
      albedo = glazeWeather(c, p, 0.55);
      roughness = 0.32;
      metalness = 0.18;
      glaze = 1.0;
      return;
    }

    // Corner towers: baked brick with a glazed crown and glazed string courses.
    if (abs(q.x) > 5.25 && abs(q.z) > 5.25 && q.y < 13.9) {
      vec2 uv = (abs(n.z) > abs(n.x)) ? vec2(q.x, q.y) : vec2(q.z, q.y);
      if (q.y > 10.95) {
        vec3 c = glazedBrickColor(uv + 3.0, T, B, n, 0.34, 0.18);
        float r1 = smoothstep(0.085, 0.02, abs(q.y - 11.16));
        float r2 = smoothstep(0.085, 0.02, abs(q.y - 12.42));
        c = mix(c, GLAZE_TURQ, r1 * 0.82);
        c = mix(c, GLAZE_CREAM, r2 * 0.76);
        if (q.y > 11.50 && q.y < 11.88) {
          float cx = fract(uv.x / 0.92 + 0.5);
          float merlon = step(0.28, cx) * step(cx, 0.72);
          c = mix(c, GLAZE_GOLD, merlon * 0.82);
        }
        if (q.y > 13.15 || n.y > 0.55) c = mix(c, GLAZE_CREAM * 0.82, 0.55);
        albedo = glazeWeather(c, p, 0.62);
        roughness = 0.30;
        metalness = 0.18;
        glaze = 1.0;
      } else {
        vec3 c = bakedBrickColor(p, n, uv, T, B, n, 0.85);
        float d1 = abs(q.y - 4.30);
        float d2 = abs(q.y - 8.75);
        float band = smoothstep(0.21, 0.13, min(d1, d2));
        if (band > 0.01) {
          float cy = d1 < d2 ? q.y - 4.30 : q.y - 8.75;
          vec3 gc = glazedBrickColor(uv + 8.0, T, B, n, 0.3, 0.16);
          float rails = smoothstep(0.055, 0.015, abs(abs(cy) - 0.115));
          gc = mix(gc, GLAZE_CREAM, rails * 0.82);
          gc = mix(gc, GLAZE_TURQ, smoothstep(0.045, 0.012, abs(cy)) * 0.84);
          c = mix(c, glazeWeather(gc, p, 0.5), band * 0.95);
          glaze = 1.0;
          metalness = 0.10;
          roughness = 0.36;
        } else {
          roughness = 0.82;
        }
        albedo = c;
      }
      return;
    }

    // Upper sanctuary and its roof line.
    if (q.y > 10.55) {
      vec2 uv = (abs(n.z) > abs(n.x)) ? vec2(q.x, q.y) : vec2(q.z, q.y);
      if (n.y > 0.55 && q.y > 13.7) {
        albedo = q.y > 14.85 ? mix(vec3(0.215, 0.165, 0.10), DUST, 0.25)
                             : glazeWeather(glazedBrickColor(uv + 4.0, T, B, n, 0.3, 0.16), p, 0.5);
        roughness = q.y > 14.85 ? 0.8 : 0.32;
        metalness = q.y > 14.85 ? 0.0 : 0.16;
        glaze = q.y > 14.85 ? 0.0 : 1.0;
        return;
      }
      bool upperBody = abs(q.x) < 4.80 && abs(q.z) < 4.80 && q.y > 11.15 && q.y < 14.85;
      if (upperBody) {
        vec3 c = glazedBrickColor(uv + 1.5, T, B, n, 0.34, 0.14);
        // Turquoise and gold rails.
        float r0 = smoothstep(0.075, 0.02, abs(q.y - 11.34));
        float r1 = smoothstep(0.070, 0.02, abs(q.y - 13.62));
        c = mix(c, GLAZE_TURQ, r0 * 0.85);
        c = mix(c, GLAZE_GOLD, r1 * 0.68);
        // A crisp cream crenel frieze near the base of the blue field.
        if (q.y > 11.52 && q.y < 11.98) {
          float cx = fract(uv.x / 1.05 + 0.5);
          float merlon = step(0.29, cx) * step(cx, 0.71);
          c = mix(c, GLAZE_CREAM, merlon * 0.88);
        }
        // Two large cream rosettes with gold bosses on each face.
        float cx2 = (fract(uv.x / 4.40) - 0.5) * 4.40;
        vec2 dq = vec2(cx2, q.y - 12.86);
        float rad = length(dq);
        if (rad < 0.85) {
          float a = atan(dq.y, dq.x);
          float petals = smoothstep(0.10, 0.20, rad + 0.075 * cos(a * 8.0));
          float ros = smoothstep(0.58, 0.50, rad) * petals;
          c = mix(c, GLAZE_TURQ, smoothstep(0.055, 0.02, abs(rad - 0.68)) * 0.80);
          c = mix(c, GLAZE_CREAM, ros * 0.94);
          c = mix(c, GLAZE_GOLD, smoothstep(0.23, 0.16, rad) * 0.94);
        }
        if (q.y > 14.55) c = mix(c, GLAZE_CREAM * 0.85, 0.5);
        albedo = glazeWeather(c, p, 0.55);
        roughness = 0.27;
        metalness = 0.20;
        glaze = 1.0;
        return;
      }
      // Roof cornice slab.
      if (q.y > 10.45 && q.y < 11.2) {
        if (n.y > 0.55) {
          albedo = mix(vec3(0.10, 0.075, 0.045), vec3(0.17, 0.13, 0.08), fbm(p * 1.6, 3));
          roughness = 0.86;
          return;
        }
        vec3 c = glazedBrickColor(uv + 6.0, T, B, n, 0.32, 0.16);
        float rails = smoothstep(0.065, 0.02, abs(q.y - 10.58)) + smoothstep(0.065, 0.02, abs(q.y - 11.06));
        c = mix(c, GLAZE_CREAM, clamp(rails, 0.0, 1.0) * 0.82);
        if (q.y > 10.68 && q.y < 10.98) {
          float cx = fract(uv.x / 1.02 + 0.5);
          float merlon = step(0.29, cx) * step(cx, 0.71);
          c = mix(c, GLAZE_GOLD, merlon * 0.82);
        }
        albedo = glazeWeather(c, p, 0.52);
        roughness = 0.32;
        metalness = 0.18;
        glaze = 1.0;
        return;
      }
    }

    // Main walls: baked brick with tall lapis-glazed panels and a frieze.
    vec2 uv = (abs(n.z) > abs(n.x)) ? vec2(q.x, q.y) : vec2(q.z, q.y);
    float along = uv.x;
    vec3 c = bakedBrickColor(p, n, uv, T, B, n, 0.9);
    float period = 4.6;
    float pcs = along - floor(along / period + 0.5) * period;
    float ap = abs(pcs);
    if (q.y > 1.62 && q.y < 8.58 && ap < 0.82) {
      vec3 pc = glazedBrickColor(uv + 5.0, T, B, n, 0.34, 0.16);
      float border = smoothstep(0.10, 0.035, abs(ap - 0.82)) + smoothstep(0.085, 0.03, abs(q.y - 1.62)) + smoothstep(0.085, 0.03, abs(q.y - 8.58));
      pc = mix(pc, GLAZE_CREAM * 0.92, clamp(border, 0.0, 1.0) * 0.78);
      float lines = smoothstep(0.06, 0.02, abs(q.y - 8.24)) + smoothstep(0.06, 0.02, abs(q.y - 1.96));
      pc = mix(pc, GLAZE_TURQ, clamp(lines, 0.0, 1.0) * 0.82);
      // A vertical chain of three stepped lozenges.
      float cy = mod(q.y - 3.05 + 1.10, 2.10) - 1.10;
      float loz = abs(pcs) / 0.34 + abs(cy) / 0.62;
      float inner = abs(pcs) / 0.165 + abs(cy) / 0.31;
      pc = mix(pc, GLAZE_TURQ, smoothstep(0.075, 0.02, abs(loz - 1.14)) * 0.72);
      pc = mix(pc, GLAZE_CREAM, smoothstep(1.0, 0.84, loz) * 0.93);
      pc = mix(pc, GLAZE_GOLD, smoothstep(1.0, 0.80, inner) * 0.88);
      c = glazeWeather(pc, p, 0.48);
      glaze = 1.0;
      metalness = 0.14;
      roughness = 0.32;
    } else if (q.y > 9.04 && q.y < 9.56) {
      vec3 fc = glazedBrickColor(uv + 2.2, T, B, n, 0.3, 0.16);
      float edge = smoothstep(0.06, 0.02, abs(q.y - 9.08)) + smoothstep(0.06, 0.02, abs(q.y - 9.52));
      fc = mix(fc, GLAZE_TURQ, clamp(edge, 0.0, 1.0) * 0.85);
      if (q.y > 9.15 && q.y < 9.45) {
        float cx = fract(along / 1.08 + 0.5);
        float shape = step(0.30, cx) * step(cx, 0.70);
        fc = mix(fc, GLAZE_CREAM, shape * 0.86);
        fc = mix(fc, GLAZE_GOLD, step(0.41, cx) * step(cx, 0.59) * 0.82);
      }
      c = glazeWeather(fc, p, 0.48);
      glaze = 1.0;
      metalness = 0.14;
      roughness = 0.32;
    } else {
      roughness = 0.82;
    }
    albedo = c;
    return;
  }

  // Gatehouse complex.
  if (p.z < -36.0 && p.z > -45.0 && abs(p.x) < 13.4 && p.y > BASE_Y - 0.1 && p.y < 19.5) {
    vec3 T = normalize(vec3(-n.z, 0.0, n.x));
    vec3 B = vec3(0.0, 1.0, 0.0);
    vec2 uv = (abs(n.z) > abs(n.x)) ? vec2(p.x, p.y) : vec2(p.z, p.y);
    vec3 c;
    gatePanelColor(p, n, T, B, uv, c, glaze);
    albedo = c;
    roughness = glaze > 0.5 ? 0.28 : 0.55;
    metalness = glaze > 0.5 ? 0.20 : 0.05;
    return;
  }

  // Podium steps, terrace and parapet.
  if (p.y < BASE_Y + 0.08 && r < 47.2) {
    if (r > 43.9) {
      // Cream limestone / mudbrick steps and parapet.
      vec2 uv = vec2(theta * 44.5, p.y);
      vec3 T = vec3(-sin(theta), 0.0, cos(theta));
      vec3 B = vec3(0.0, 1.0, 0.0);
      vec3 bi = brickInfo(uv, vec2(1.1, 0.42));
      albedo = mix(vec3(0.135, 0.095, 0.055), vec3(0.25, 0.19, 0.12), bi.x);
      albedo *= 0.80 + 0.32 * fbm(p * 1.4, 3);
      albedo = mix(albedo, vec3(0.085, 0.066, 0.043), bi.y * 0.6);
      albedo = mix(albedo, DUST, 0.18);
      roughness = 0.86;
      return;
    }
    // Paved processional terrace around the tower.
    vec2 uv = vec2(theta * 39.0, r);
    vec3 bi = brickInfo(uv, vec2(0.95, 0.55));
    albedo = mix(vec3(0.145, 0.095, 0.052), vec3(0.26, 0.175, 0.098), bi.x);
    albedo *= 0.82 + 0.26 * fbm(p * 1.6, 3);
    albedo = mix(albedo, DUST * 0.9, 0.25);
    albedo = mix(albedo, vec3(0.075, 0.056, 0.036), bi.y * 0.55);
    roughness = 0.84;
    return;
  }
  if (p.y >= BASE_Y - 0.05 && p.y < 2.9 && r > 44.0 && r < 45.0) {
    // Podium parapet, glazed blue band under a brick coping.
    if (p.y > 1.92) {
      albedo = mix(vec3(0.20, 0.15, 0.095), DUST, 0.4);
      roughness = 0.82;
    } else {
      vec3 T = vec3(-sin(theta), 0.0, cos(theta));
      vec3 B = vec3(0.0, 1.0, 0.0);
      vec2 uv = vec2(theta * 44.45, p.y);
      albedo = glazedBrickColor(uv, T, B, n, 0.35, 0.25);
      float yb = smoothstep(0.12, 0.03, abs(p.y - 1.72));
      albedo = mix(albedo, GLAZE_CREAM, yb * 0.75);
      roughness = 0.32;
      metalness = 0.18;
      glaze = 1.0;
      return;
    }
  }

  // Tower stages: core, ramp, parapet, arcade and pylon.
  if (p.y > BASE_Y - 0.6 && p.y < TOP_Y + 0.4 && r < 41.5) {
    float t = clamp((p.y - BASE_Y) / TIER_H, 0.0, N_TIERS - 0.001);
    float k = floor(t);
    float rk = R0 - k * SETBACK;
    float tb = BASE_Y + k * TIER_H;
    float rOut = rk + RAMP_W;
    float yr = tb + phase * TIER_H;
    float Rcore = coreRadiusAt(p.y);
    float yl = p.y - tb;

    // Pylon at +X.
    if (p.x > rOut - 0.75 && abs(p.z) < 1.46 && p.y > tb - 0.3 && p.y < tb + TIER_H + 1.5) {
      vec3 T = vec3(0.0, 0.0, 1.0);
      vec3 B = vec3(0.0, 1.0, 0.0);
      vec2 uv = vec2(p.z, p.y);
      if (p.y > tb + TIER_H + 0.92 || n.y > 0.55) {
        albedo = mix(vec3(0.20, 0.15, 0.095), DUST, 0.3) * (0.85 + 0.2 * fbm(p * 2.2, 2));
        roughness = 0.82;
      } else if (abs(p.z) < 0.44) {
        albedo = glazedBrickColor(uv, T, B, n, 0.35, 0.12);
        float loz = abs(fract(p.y / 3.0) - 0.5) * 3.0;
        float mk = smoothstep(0.25, 0.12, abs(loz));
        albedo = mix(albedo, GLAZE_GOLD, mk * 0.75);
        float edge = smoothstep(0.10, 0.02, abs(abs(p.z) - 0.44));
        albedo = mix(albedo, GLAZE_CREAM, edge * 0.65);
        roughness = 0.30;
        metalness = 0.18;
        glaze = 1.0;
      } else {
        albedo = bakedBrickColor(p, n, vec2(p.z, p.y), T, B, n, 0.8);
        roughness = 0.82;
      }
      return;
    }

    // Tier base slab / cornice ring.
    if (abs(p.y - tb) < 0.26 && r > Rcore - 0.2 && r < rOut + 0.34) {
      if (n.y > 0.55) {
        // Paved walkway on the terrace edge.
        vec2 uv = vec2(theta * rOut, r);
        vec3 bi = brickInfo(uv, vec2(0.9, 0.5));
        albedo = mix(vec3(0.145, 0.095, 0.052), vec3(0.26, 0.18, 0.10), bi.x);
        albedo *= 0.82 + 0.26 * fbm(p * 1.7, 3);
        albedo = mix(albedo, DUST * 0.9, 0.25);
        albedo = mix(albedo, vec3(0.075, 0.055, 0.035), bi.y * 0.6);
        roughness = 0.84;
      } else if (r > rOut - 0.05 && n.y > -0.55) {
        // Glazed frieze around the projecting cornice.
        float slabR = rOut + 0.26;
        vec3 T = vec3(-sin(theta), 0.0, cos(theta));
        vec3 B = vec3(0.0, 1.0, 0.0);
        vec2 uv = vec2(theta * slabR, p.y);
        vec3 c = glazedBrickColor(uv, T, B, n, 0.32, 0.14);
        float cells = floor(TAU * slabR / 1.62 + 0.5);
        float cx = (fract(theta / TAU * cells + 0.5) - 0.5) * (TAU * slabR / cells);
        float cy = clamp((p.y - (tb - 0.23)) / 0.46, 0.0, 1.0);
        float loz = abs(cx) / 0.40 + abs(cy - 0.5) / 0.36;
        float lmask = smoothstep(1.0, 0.82, loz);
        c = mix(c, GLAZE_CREAM, lmask * 0.92);
        c = mix(c, GLAZE_GOLD, smoothstep(0.34, 0.18, loz) * 0.88);
        float rails = smoothstep(0.075, 0.02, abs(cy - 0.09)) + smoothstep(0.075, 0.02, abs(cy - 0.91));
        c = mix(c, GLAZE_TURQ, clamp(rails, 0.0, 1.0) * 0.85);
        albedo = c;
        roughness = 0.32;
        metalness = 0.16;
        glaze = 1.0;
      } else {
        // Soffit of the cornice: weather-darkened brick.
        albedo = mix(vec3(0.075, 0.045, 0.028), vec3(0.14, 0.092, 0.055), fbm(p * 2.3, 3));
        roughness = 0.86;
      }
      return;
    }

    // Ramp parapet.
    if (r > rOut - 0.36 && r < rOut + 0.28 && p.y > yr - 0.25 && p.y < yr + 1.75) {
      if (n.y > 0.55) {
        albedo = mix(vec3(0.185, 0.138, 0.085), DUST, 0.30);
        albedo *= 0.82 + 0.24 * fbm(p * 2.4, 3);
        roughness = 0.82;
      } else {
        vec3 T = vec3(-sin(theta), 0.0, cos(theta));
        vec3 B = vec3(0.0, 1.0, 0.0);
        vec2 uv = vec2(theta * rOut, p.y);
        // A band of lapis and turquoise glaze just below the coping.
        if (p.y > yr + 0.66 && p.y < yr + 0.92) {
          albedo = glazedBrickColor(uv, T, B, n, 0.3, 0.14);
          float r1 = smoothstep(0.055, 0.015, abs(p.y - (yr + 0.70)));
          float r2 = smoothstep(0.055, 0.015, abs(p.y - (yr + 0.88)));
          albedo = mix(albedo, GLAZE_CREAM, r1 * 0.85);
          albedo = mix(albedo, GLAZE_TURQ, r2 * 0.75);
          roughness = 0.32;
          metalness = 0.16;
          glaze = 1.0;
        } else {
          albedo = bakedBrickColor(p, n, uv, T, B, n, 0.8);
          roughness = 0.82;
        }
      }
      return;
    }

    // Ramp deck (top surface).
    float deckTopDist = p.y - yr;
    if (deckTopDist > -0.16 && deckTopDist < 0.35 && r > Rcore - 0.3 && r < rOut - 0.30) {
      if (n.y > 0.35) {
        vec2 uv = vec2(theta * (rk + 1.8), r);
        vec3 bi = brickInfo(uv, vec2(0.52, 0.34));
        albedo = mix(vec3(0.14, 0.088, 0.047), vec3(0.255, 0.165, 0.088), bi.x);
        albedo *= 0.80 + 0.30 * fbm(p * 2.3, 3);
        float track = smoothstep(0.95, 0.25, abs(r - (rk + 1.95)));
        albedo *= mix(1.0, 0.76, track * 0.55);
        albedo = mix(albedo, vec3(0.07, 0.05, 0.033), bi.y * 0.58);
        albedo = mix(albedo, DUST * 0.9, 0.18);
        vec3 T = vec3(-sin(theta), 0.0, cos(theta));
        vec3 Rdir = vec3(cos(theta), 0.0, sin(theta));
        n = brickBump(n, uv, vec2(0.52, 0.34), T, Rdir, 0.007);
        n = detailNormal(n, p, 8.0, 0.0035);
      } else {
        albedo = mix(vec3(0.085, 0.052, 0.030), vec3(0.15, 0.095, 0.055), fbm(p * 2.0, 3));
      }
      roughness = 0.84;
      return;
    }

    // Recessed arcade support wall beneath the ramp.
    float wallR = rOut - 0.88;
    if (p.y < yr - 0.1 && yl > -0.1 && r > wallR - 0.38 && r < wallR + 0.74) {
      vec3 T = vec3(-sin(theta), 0.0, cos(theta));
      vec3 B = vec3(0.0, 1.0, 0.0);
      vec2 uv = vec2(theta * wallR, p.y);
      vec3 c = bakedBrickColor(p, n, uv, T, B, n, 0.85);

      float wallTop = yr - DECK_T - tb;
      float nBays = floor(TAU * wallR / 3.9 + 0.5);
      float bayArc = TAU * wallR / nBays;
      float cellT = theta / TAU * nBays;
      float u = (fract(cellT) - 0.5) * bayArc;
      if (wallTop > 1.9) {
        float archR = bayArc * 0.305;
        float openTop = wallTop - 0.92;
        float spring = openTop - archR;
        float dyA = yl - spring;
        float alt = mod(floor((atan(dyA, u) + PI * 0.5) / (PI * 0.5) * 9.0 + 0.5), 2.0);
        float ring = (dyA > 0.0) ? smoothstep(0.40, 0.33, abs(length(vec2(u, dyA)) - archR)) : 0.0;
        ring *= step(0.0, abs(u) - 0.04) + step(dyA, archR);
        float jamb = smoothstep(0.40, 0.33, abs(abs(u) - archR)) * step(yl, spring) * step(0.0, yl);
        float frame = max(ring, jamb) * step(abs(u), archR + 0.42);
        vec3 vcol = mix(vec3(0.205, 0.155, 0.095), vec3(0.155, 0.105, 0.065), alt);
        c = mix(c, vcol * (0.86 + 0.22 * fbm(p * 3.0, 2)), frame * 0.88);
        float seam = smoothstep(0.055, 0.0, abs(fract((u / archR) * 0.5 + 0.5 + (dyA > 0.0 ? atan(dyA, u) * 0.16 : 0.0)) - 0.5));
        c = mix(c, vec3(0.075, 0.055, 0.036), frame * seam * 0.55);
        // Dirt and damp under the shelter of the ramp.
        c *= mix(1.0, 0.72, smoothstep(0.35, 1.0, yl / max(wallTop, 0.001)) * 0.6);
      }
      // Piers catch light and grime along their edges.
      float edgeDist = min(fract(cellT), 1.0 - fract(cellT)) * bayArc;
      float pier = 1.0 - smoothstep(0.20, 0.32, edgeDist);
      c *= mix(1.0, 0.90 + 0.16 * fbm(p * 4.0, 2), pier);
      albedo = c;
      roughness = 0.83;
      return;
    }

    // Core wall above and between the ramps.
    if (r > Rcore - 0.35 && r <= Rcore + 0.7) {
      vec3 T = vec3(-sin(theta), 0.0, cos(theta));
      vec3 B = vec3(0.0, 1.0, 0.0);
      vec2 uv = vec2(theta * Rcore, p.y);
      vec3 c = bakedBrickColor(p, n, uv, T, B, n, 0.9);
      // Blind arched windows with pale sills.
      float nWin = floor(TAU * Rcore / 4.6 + 0.5);
      float cellArc = TAU * Rcore / nWin;
      float u = (fract(theta / TAU * nWin) - 0.5) * cellArc;
      float yl2 = p.y - tb;
      float wa = sdArch2D(vec2(u, yl2 - 2.1), 0.58, 1.35, 0.58);
      float wb = sdArch2D(vec2(u, yl2 - 5.9), 0.58, 1.35, 0.58);
      float win = min(wa, wb);
      c *= mix(1.0, 0.10, smoothstep(0.03, -0.08, win));
      c = mix(c, vec3(0.20, 0.15, 0.09), smoothstep(0.17, 0.05, abs(win - 0.12)) * 0.72);
      float bit = smoothstep(0.09, 0.02, abs(yl2 - 0.5)) + smoothstep(0.09, 0.02, abs(yl2 - 8.55));
      c = mix(c, vec3(0.020, 0.017, 0.014), clamp(bit, 0.0, 1.0) * 0.80);
      albedo = c;
      roughness = 0.84;
      return;
    }
  }

  // Mudbrick city at the foot of the tower.
  if (p.z > -43.0 && p.y > 0.15 && p.y < 18.0) {
    float rr0 = length(p.xz);
    if (rr0 > 48.5 && rr0 < 138.0) {
      vec2 lp = cityToLocal(p.xz);
      vec2 cell0 = floor(lp / CITY_CELL);
      float best = 1e5;
      vec2 bctr = vec2(0.0), bhsz = vec2(1.0);
      float btop = 1.0, bkind = 0.0, bseed = 0.0;
      for (int j = -1; j <= 1; j++) {
        for (int i = -1; i <= 1; i++) {
          vec2 cell = cell0 + vec2(float(i), float(j));
          vec2 ctr, hsz;
          float top, kind, seed;
          if (cityCell(cell, ctr, hsz, top, kind, seed) < 0.5) continue;
          vec3 q = vec3(p.x - ctr.x, p.y, p.z - ctr.y);
          float s = sdBox(q - vec3(0.0, (top - 0.45) * 0.5, 0.0), vec3(hsz.x, (top + 0.45) * 0.5, hsz.y));
          if (s < best) { best = s; bctr = ctr; bhsz = hsz; btop = top; bkind = kind; bseed = seed; }
        }
      }
      if (best < 1.0) {
        vec3 q = vec3(p.x - bctr.x, p.y, p.z - bctr.y);
        float h = btop - 0.17;
        vec2 uc = (vec2(bseed * 1.7 - 0.85, fract(bseed * 5.3) - 0.5)) * vec2(bhsz.x, bhsz.y) * 0.55;

        // Domed roof.
        float domeH = 0.34 * h + 0.5;
        vec3 dc = q - vec3(0.0, btop - 0.12, 0.0);
        float domeVal = sdEllipsoid(dc, vec3(bhsz.x * 0.62, domeH, bhsz.y * 0.62));
        if (bkind < 0.5 && bseed > 0.52 && domeVal < 0.7) {
          vec3 c = mix(vec3(0.105, 0.078, 0.048), vec3(0.195, 0.150, 0.096), fbm(p * 1.2 + 5.0, 3));
          float streak = smoothstep(0.45, 0.82, fbm(vec3(p.x * 1.2, p.y * 0.2, p.z * 1.2), 3));
          c *= mix(1.0, 0.70, streak * 0.5);
          c = mix(c, DUST * 0.9, smoothstep(0.2, 0.9, n.y) * 0.22);
          c *= 0.88 + 0.20 * fbm(p * 5.5, 2);
          albedo = c;
          roughness = 0.90;
          return;
        }

        // Flat roofs with mud plaster, reed mats and damp stains.
        bool onUpper = bkind > 0.5 && abs(q.x - uc.x) < 1.58 && abs(q.z - uc.y) < 1.48 && p.y > btop + 0.4;
        bool roofTop = n.y > 0.35 && (p.y > btop - 0.02 || (onUpper && p.y > btop + 1.55));
        if (roofTop) {
          vec3 c = mix(vec3(0.145, 0.112, 0.072), vec3(0.235, 0.185, 0.125), fbm(p * 0.9 + 3.0, 3));
          c *= 0.86 + 0.22 * vnoise(p * 6.0);
          float matPatch = smoothstep(0.58, 0.74, fbm(vec3(p.x * 0.75, 2.0, p.z * 0.75), 2));
          float weave = 0.5 + 0.5 * sin(p.x * 7.0) * sin(p.z * 7.0);
          c = mix(c, vec3(0.155, 0.112, 0.055) * (0.86 + 0.2 * weave), matPatch * 0.42);
          float stain = smoothstep(0.52, 0.8, fbm(p * 1.3 + 9.0, 3));
          c *= mix(1.0, 0.74, stain * 0.45);
          c *= 0.82 + 0.30 * hash12(vec2(bseed * 19.0, 3.3));
          albedo = c;
          roughness = 0.92;
          return;
        }

        // Mudbrick and mud-plaster walls.
        bool sideX = abs(n.x) > abs(n.z);
        float along = sideX ? q.z : q.x;
        float faceHalf = sideX ? bhsz.y : bhsz.x;
        float fi = sideX ? (q.x > 0.0 ? 0.0 : 1.0) : (q.z > 0.0 ? 2.0 : 3.0);
        vec2 uv = vec2(along, p.y);
        vec3 T = sideX ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
        vec3 B = vec3(0.0, 1.0, 0.0);
        vec2 size = vec2(0.72, 0.22);
        vec3 bi = brickInfo(uv, size);
        vec3 c = mix(vec3(0.078, 0.052, 0.030), vec3(0.158, 0.112, 0.067), bi.x);
        c *= 0.82 + 0.32 * fbm(vec3(uv * 1.4, p.y * 0.3), 3);
        c = mix(c, vec3(0.125, 0.100, 0.066), bi.y * 0.60);
        // Weathered mud plaster surviving in broad patches.
        float plaster = smoothstep(0.46, 0.72, fbm(p * 0.55 + 4.0, 3));
        vec3 pc = mix(vec3(0.120, 0.092, 0.060), vec3(0.198, 0.156, 0.106), fbm(p * 1.6, 3));
        pc *= 0.88 + 0.18 * vnoise(p * 7.0);
        c = mix(c, pc, plaster * 0.64);
        // Rain streaks from the parapet.
        float streak = smoothstep(0.52, 0.86, fbm(vec3(uv.x * 0.5, p.y * 0.07, 3.0), 3));
        c *= mix(1.0, 0.70, streak * 0.52);

        // Kiln-fired brick footing against damp.
        float yrel = p.y - 0.17;
        if (yrel < 1.15) {
          vec3 bc = bakedBrickColor(p, n, uv + 2.0, T, B, n, 0.55);
          c = mix(c, bc * 0.95, smoothstep(1.18, 1.00, yrel));
        }

        // Deep-set doors and small high windows.
        if (yrel > 0.02 && !onUpper) {
          float hdoor = hash12(vec2(bseed * 53.0 + fi * 3.7, 9.0));
          float dpos = (hash12(vec2(bseed * 71.0 + fi * 1.9, 2.0)) - 0.5) * faceHalf * 1.0;
          float door = 0.0;
          if (hdoor > 0.42) {
            door = smoothstep(0.31, 0.27, abs(along - dpos)) * smoothstep(1.86, 1.80, yrel) * smoothstep(0.0, 0.05, yrel);
          }
          float wpos = (hash12(vec2(bseed * 37.0 + fi * 5.1, 6.0)) - 0.5) * faceHalf * 1.15;
          float wy = h * (0.62 + 0.12 * hash12(vec2(bseed * 13.0 + fi, 4.0)));
          float win = smoothstep(0.27, 0.23, abs(along - wpos)) * smoothstep(wy - 0.42, wy - 0.37, yrel) * smoothstep(wy + 0.38, wy + 0.33, yrel);
          float lintel = smoothstep(0.055, 0.02, abs(yrel - (wy + 0.46))) * smoothstep(0.44, 0.34, abs(along - wpos));
          float lintelD = smoothstep(0.075, 0.03, abs(yrel - 1.92)) * smoothstep(0.44, 0.34, abs(along - dpos)) * step(0.42, hdoor);
          float sill = smoothstep(0.055, 0.02, abs(yrel - (wy - 0.47))) * smoothstep(0.40, 0.30, abs(along - wpos));
          c = mix(c, vec3(0.165, 0.128, 0.085), clamp(lintel + lintelD + sill * 0.7, 0.0, 1.0) * 0.72);
          c = mix(c, vec3(0.010, 0.008, 0.006), clamp(door + win, 0.0, 1.0) * 0.92);
        }
        c *= 0.86 + 0.26 * hash12(vec2(bseed * 23.0, 5.1));
        n = brickBump(n, uv, size, T, B, 0.0065);
        n = detailNormal(n, p, 8.5, 0.0035);
        albedo = c;
        roughness = 0.90;
        return;
      }
    }
  }

  // Terrain: irrigated fields, wheat, fallow ground and the processional road.
  vec2 xz = p.xz;
  float c = canalCenter(xz.x);
  float bankDist = abs(xz.y - c) - canalHalfWidth(xz.x);
  if (p.y > 0.02) {
    // Road paving from the gate steps toward the foreground.
    float road = (1.0 - smoothstep(4.4, 5.8, abs(xz.x))) * smoothstep(-46.9, -48.4, xz.y);
    if (road > 0.5) {
      vec3 bi = brickInfo(xz + 4.0, vec2(0.72, 0.42));
      albedo = mix(vec3(0.15, 0.10, 0.06), vec3(0.265, 0.18, 0.105), bi.x);
      albedo *= 0.82 + 0.28 * fbm(vec3(xz.x * 1.6, 2.0, xz.y * 1.6), 3);
      albedo = mix(albedo, vec3(0.085, 0.062, 0.04), bi.y * 0.55);
      // Dust and wear down the centre line.
      albedo = mix(albedo, DUST, (1.0 - smoothstep(0.0, 2.4, abs(xz.x))) * 0.28);
      roughness = 0.86;
      return;
    }

    // Farmland: a warped mosaic of irrigated plots fading into the steppe.
    vec2 warp = vec2(fbm(vec3(xz * 0.022, 5.0), 3), fbm(vec3(xz * 0.022, 9.0), 3)) - 0.5;
    vec2 fp = mat2(0.966, -0.259, 0.259, 0.966) * (xz + warp * 34.0);
    vec2 fsize = vec2(22.0, 15.5);
    vec2 fcell = floor(fp / fsize);
    vec2 fl = fract(fp / fsize);
    float fh = hash12(fcell + 7.7);
    float fh2 = hash12(fcell + 13.1);
    float fn = fbm(vec3(fp.x * 0.05, 1.2, fp.y * 0.05), 3);
    float fine = fbm(vec3(fp * 0.42, 5.0), 3);
    float edge = min(min(fl.x, 1.0 - fl.x) * fsize.x, min(fl.y, 1.0 - fl.y) * fsize.y);
    float farmland = smoothstep(0.28, 0.64, fbm(vec3(xz * 0.014, 21.0), 3));

    // Crop palette: fallow, ripening wheat, barley, stubble, green and orchards.
    vec3 soil = mix(vec3(0.068, 0.046, 0.026), vec3(0.128, 0.088, 0.050), fn);
    vec3 wheat = mix(vec3(0.135, 0.092, 0.028), vec3(0.250, 0.170, 0.050), fine);
    vec3 barley = mix(vec3(0.092, 0.090, 0.030), vec3(0.165, 0.150, 0.055), fine);
    vec3 green = mix(vec3(0.038, 0.068, 0.022), vec3(0.086, 0.122, 0.042), fine);
    vec3 stubble = mix(vec3(0.155, 0.112, 0.058), vec3(0.215, 0.160, 0.090), fine);
    vec3 desert = mix(vec3(0.100, 0.074, 0.047), vec3(0.165, 0.125, 0.078), fbm(vec3(xz * 0.035, 8.0), 3));
    vec3 crop;
    bool tilled = false;
    if (fh < 0.22) {
      crop = soil * (0.86 + 0.24 * fine);
      tilled = true;
    } else if (fh < 0.52) {
      crop = wheat;
      tilled = true;
    } else if (fh < 0.72) {
      crop = barley;
      tilled = true;
    } else if (fh < 0.87) {
      crop = stubble;
    } else if (fh < 0.95) {
      crop = green;
      tilled = true;
    } else {
      float clump = 0.5 + 0.5 * sin(fp.x * 0.95 + sin(fp.y * 0.31) * 2.0) * sin(fp.y * 0.9 + 0.7);
      float trees = smoothstep(0.55, 0.82, clump) * (0.5 + 0.5 * fine);
      crop = mix(vec3(0.048, 0.074, 0.028), vec3(0.016, 0.036, 0.012), trees);
    }
    // Furrows following each plot's own orientation.
    if (tilled) {
      float fa = (fh2 > 0.5 ? 1.0 : -0.55) + (fract(fh2 * 7.3) - 0.5) * 0.5;
      vec2 fd = vec2(cos(fa), sin(fa));
      float ph = dot(xz, fd) * 3.6 + fh * 19.0;
      float amp = 1.0 - smoothstep(0.55, 1.6, fwidth(ph));
      float furrow = 0.5 + 0.5 * sin(ph);
      crop *= 1.0 + (furrow - 0.5) * 0.30 * amp;
    }
    // Earth bunds and narrow irrigation channels divide the plots.
    float bund = smoothstep(1.15, 0.45, edge);
    float ditch = smoothstep(0.55, 0.15, edge);
    crop = mix(crop, mix(vec3(0.070, 0.054, 0.034), vec3(0.115, 0.088, 0.056), fine), bund * 0.40);
    crop = mix(crop, vec3(0.022, 0.034, 0.018), ditch * 0.55 * smoothstep(0.38, 0.72, fn));
    // Let dry steppe break up the cultivated mosaic far from the canal.
    float nearCanal = 1.0 - smoothstep(12.0, 58.0, abs(xz.y - canalCenter(xz.x)));
    float cultivation = clamp(farmland * 0.62 + nearCanal * 0.42, 0.0, 1.0);
    desert *= 0.85 + 0.28 * vnoise(vec3(xz.x * 1.6, 2.0, xz.y * 1.6));
    crop = mix(desert, crop, cultivation);

    // Packed earth within the city and around the podium.
    float inCity = smoothstep(128.0, 102.0, length(xz)) * smoothstep(-55.0, -43.0, xz.y);
    float nearPlaza = 1.0 - smoothstep(47.0, 64.0, length(xz));
    vec3 packedEarth = mix(vec3(0.125, 0.098, 0.066), vec3(0.205, 0.160, 0.105), fine * 0.6 + fn * 0.4);
    packedEarth *= 0.86 + 0.24 * vnoise(vec3(xz.x * 2.1, 4.0, xz.y * 2.1));
    crop = mix(crop, packedEarth, clamp(inCity * 0.88 + nearPlaza * 0.92, 0.0, 1.0));

    // Lush, reedy banks along the canal.
    float lush = 1.0 - smoothstep(0.0, 8.0, bankDist);
    crop = mix(crop, mix(vec3(0.045, 0.070, 0.026), vec3(0.115, 0.138, 0.048), fine), lush * 0.86);
    // Damp earth at the water's edge.
    float shore = smoothstep(0.7, -0.25, bankDist);
    crop = mix(crop, vec3(0.065, 0.052, 0.033), shore * 0.7);

    // Fine detail noise.
    crop *= 0.86 + 0.25 * vnoise(vec3(xz.x * 2.3, 1.0, xz.y * 2.3));
    albedo = crop;
    float far = smoothstep(55.0, 170.0, length(xz));
    roughness = mix(0.90, 0.82, far);
    return;
  }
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

vec3 waterNormal(vec2 xz, float dist) {
  float e = 0.42;
  // Slow wind-driven undulation of the silty current.
  float h0 = fbm(vec3(xz * 0.20, 0.0), 3) + 0.10 * sin(xz.x * 0.75 + xz.y * 1.05);
  float hx = fbm(vec3((xz + vec2(e, 0.0)) * 0.20, 0.0), 3) + 0.10 * sin((xz.x + e) * 0.75 + xz.y * 1.05);
  float hz = fbm(vec3((xz + vec2(0.0, e)) * 0.20, 0.0), 3) + 0.10 * sin(xz.x * 0.75 + (xz.y + e) * 1.05);
  float fade = 1.0 - smoothstep(60.0, 200.0, dist);
  vec2 slope = vec2((hx - h0) / e, (hz - h0) / e) * 0.42 * fade;
  // Fine capillary ripples close to the viewer.
  float rf = 1.0 - smoothstep(6.0, 38.0, dist);
  float rp = xz.x * 1.35 + xz.y * 1.95 + 0.65 * sin(xz.y * 0.45 + xz.x * 0.2);
  slope += vec2(cos(rp) * 1.35, cos(rp) * 1.95) * 0.022 * rf;
  return normalize(vec3(-slope.x, 1.0, -slope.y));
}

vec3 calcNormalQuick(vec3 p, float t);

bool isWaterPoint(vec3 p) {
  if (abs(p.y - WATER_Y) > 0.09) return false;
  float halfW = canalHalfWidth(p.x) - 0.05;
  if (abs(p.z - canalCenter(p.x)) > halfW) return false;
  // Bridge piers occupy part of the canal at the waterline.
  if (abs(p.x) < 4.72 && abs(p.z + 62.6) < 12.6) {
    float top = bridgeDeckY(p.z);
    if (p.y > top - 0.12) return false;
    float zr = p.z + 62.6;
    float cent = mod(zr + 3.6, 7.2) - 3.6;
    float r = 2.42;
    float topA = -0.80 + sqrt(max(0.0, r * r - cent * cent));
    if (!(abs(cent) < r - 0.03 && p.y < topA - 0.03)) return false;
  }
  return true;
}

void traceReflection(vec3 ro, vec3 rd, out float tHit, out bool hit) {
  tHit = 0.0;
  hit = false;
  float t = 0.08;
  for (int i = 0; i < 120; i++) {
    vec3 p = ro + rd * t;
    float d = mapScene(p);
    if (d < 0.0015 + t * 0.0007) {
      tHit = t;
      hit = true;
      return;
    }
    t += max(d * 0.7, 0.012);
    if (t > 240.0) break;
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
  materialAt(p, n, albedo, roughness, metalness, glaze, water, foliage, wood);

  vec3 geometricNormal = n;
  if (water) return skyColor(reflect(rd, vec3(0.0, 1.0, 0.0)));

  float shadow = 0.0;
  float NdotL = max(dot(n, uSunDir), 0.0);
  if (foliage) NdotL = max((dot(n, uSunDir) + 0.22) / 1.22, 0.0);
  if (NdotL > 0.001) {
    if (reflected) {
      shadow = 0.65 + 0.35 * smoothstep(-0.25, 0.35, n.y);
    } else {
      shadow = softShadow(p + geometricNormal * 0.09 + uSunDir * 0.03, uSunDir, 0.03, 210.0, 5.2);
    }
  }

  float ao = reflected ? 0.78 : ambientOcclusion(p, geometricNormal);
  ao = mix(0.45, 1.0, ao);

  vec3 V = -rd;
  vec3 L = uSunDir;
  float NdotV = max(dot(n, V), 0.0);
  vec3 sunRadiance = uSunColor * uSunStrength * 0.94;

  // Diffuse with a little warm bounce from the plain and the brick terraces.
  vec3 diffuse = albedo * (1.0 - metalness) * NdotL * shadow * sunRadiance;
  float bounce = max(0.35 - n.y * 0.45, 0.0);
  vec3 sunBounce = albedo * vec3(0.42, 0.26, 0.135) * bounce * ao * (0.55 + 0.45 * shadow);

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
  vec3 ambient = albedo * skyAmbient * ao * uAmbientStrength;

  // Warm bounce from the sunlit plain.
  ambient += albedo * vec3(0.34, 0.225, 0.12) * max(0.45 - n.y * 0.55, 0.0) * ao * 0.26;

  // Damp brick at the foot of the tower and inside the gate passage.
  float baseDamp = smoothstep(6.0, 0.9, p.y) * smoothstep(18.0, 36.0, length(p.xz));
  ambient *= mix(1.0, 0.70, baseDamp * 0.45);

  if (foliage) {
    // Sunlight glowing through the thin fronds.
    float back = max(dot(-rd, uSunDir), 0.0);
    diffuse += albedo * uSunColor * uSunStrength * vec3(0.9, 1.0, 0.45) * back * 0.35;
    ambient *= 1.18;
  }
  vec3 color = diffuse + specular + ambient + sunBounce;

  // Glazed surfaces pick up a soft reflection of the sky, and gold gets its env.
  if (glaze > 0.5 || metalness > 0.25) {
    vec3 R = reflect(-V, n);
    R.y = abs(R.y);
    vec3 env = skyColor(normalize(R));
    float fres = 0.04 + 0.96 * pow(1.0 - NdotV, 5.0);
    float gloss = 1.0 - roughness;
    color += env * F0 * (0.30 + 0.70 * fres) * gloss * ao * 1.5;
  }

  // Atmospheric perspective: thicker near the dusty plain, thinner on high terraces.
  float heightFalloff = exp(-clamp(p.y, 0.0, 80.0) * 0.012);
  float fog = 1.0 - exp(-t * 0.00062 * (0.44 + 0.56 * heightFalloff));
  color = mix(color, hazeColor(rd), clamp(fog, 0.0, 0.46));
  return color;
}

vec3 shadeSurface(vec3 p, vec3 n, vec3 ro, vec3 rd, float t, bool allowRefl, bool reflected) {
  if (!isWaterPoint(p)) return shadeOpaque(p, n, ro, rd, t, reflected);

  vec3 wn = waterNormal(p.xz, t);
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
  vec3 deep = vec3(0.045, 0.075, 0.060);
  vec3 silt = vec3(0.16, 0.125, 0.075);
  vec3 body = mix(deep, silt, 0.34 + 0.18 * fbm(vec3(p.xz * 0.6, 3.0), 2));
  vec3 color = mix(body, reflCol, clamp(fresnel * 1.05, 0.0, 1.0));
  float spec = pow(max(dot(R, uSunDir), 0.0), 180.0);
  color += uSunColor * uSunStrength * spec * 1.25;
  float fog = 1.0 - exp(-t * 0.0030);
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

  // Skip empty air quickly to the tower's bounding box.
  for (int i = 0; i < 360; i++) {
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
