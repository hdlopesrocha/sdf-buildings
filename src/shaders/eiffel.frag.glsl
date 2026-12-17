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
// Eiffel Tower, Paris — dimensions in metres
// Puddled-iron lattice tower, 330 m with antenna, on the Champ de Mars.
// -----------------------------------------------------------------------------
const float P1_Y = 57.0;
const float P2_Y = 115.0;
const float P3_Y = 276.0;
const float RIVER_Y = -3.0;
const float BASIN_Y = -0.15;
const float RIVER_HALF = 37.0;
const float CITY_CELL = 48.0;

// -----------------------------------------------------------------------------
// Noise and SDF helpers
// -----------------------------------------------------------------------------
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float hash13(vec3 p3) {
  p3 = fract(p3 * 0.1031);
  p3 += dot(p3, p3.zyx + 31.32);
  return fract((p3.x + p3.y) * p3.z);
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
  return vec3(p.x * cs + p.z * sn, p.y, -p.x * sn + p.z * cs);
}

float clipY(float d, float y, float y0, float y1) {
  return max(d, max(y0 - y, y - y1));
}

// -----------------------------------------------------------------------------
// The tower — curved lattice legs, arches, tapering shaft, platforms, summit
// -----------------------------------------------------------------------------
float towerH(float y) {
  float t = clamp(y, 0.0, P3_Y);
  float h = 60.0 * exp(-t / 100.0) + 1.8 + 0.012 * t;
  float top = 60.0 * exp(-P3_Y / 100.0) + 1.8 + 0.012 * P3_Y;
  if (y > P3_Y) h = mix(top, 3.0, clamp((y - P3_Y) / 18.0, 0.0, 1.0));
  return h;
}

float legLw(float y) {
  return mix(12.5, 6.8, clamp(y / P1_Y, 0.0, 1.0));
}

float legC(float y) {
  return towerH(y) - legLw(y);
}

float shaftWall(float y) {
  float s = clamp((y - P1_Y) / (P3_Y - P1_Y), 0.0, 1.0);
  return mix(3.8, 1.35, pow(s, 0.55));
}

// Distance to a diagonal X-bracing lattice with horizontal belts on a face.
float latticeBars(float u, float y, float cell, float barHalf, float beltH, float beltHalf) {
  float f1 = fract((u + y) / cell) - 0.5;
  float f2 = fract((u - y) / cell) - 0.5;
  float d1 = abs(f1) * cell * 0.70710678;
  float d2 = abs(f2) * cell * 0.70710678;
  float dBar = min(d1, d2) - barHalf;
  float belt = abs(fract(y / beltH + 0.5) - 0.5) * beltH - beltHalf;
  return min(dBar, belt);
}

float legsSDF(vec3 p) {
  float bb = sdBox(p - vec3(0.0, 30.0, 0.0), vec3(66.0, 31.0, 66.0));
  if (bb > 1.5) return bb * 0.7;
  float y = p.y;
  float yc = clamp(y, 0.0, P1_Y + 0.6);
  float s = clamp(yc / P1_Y, 0.0, 1.0);
  vec2 q = abs(p.xz);
  float lw = legLw(yc);
  float c = legC(yc);
  vec2 a = q - vec2(c);
  float wall = mix(2.6, 1.35, s);
  float cheb = max(abs(a.x), abs(a.y));
  float ring = abs(cheb - (lw - wall * 0.5)) - wall * 0.5;
  float onX = step(abs(a.y), abs(a.x));
  float ux = sign(p.z) * a.y;
  float uz = sign(p.x) * a.x;
  float u = mix(uz, ux, onX);
  float pat = latticeBars(u, yc, 7.8, mix(0.46, 0.30, s), 7.8, mix(0.72, 0.48, s));
  float solid = max(ring, pat) * 0.64;
  float railR = mix(1.5, 0.85, s);
  float rail = length(vec2(abs(abs(a.x) - lw), abs(abs(a.y) - lw))) - railR;
  float d = min(solid, rail * 0.82);
  float off = max(y - (P1_Y + 0.6), 0.0) + max(-y, 0.0);
  d = max(d, off);
  return d;
}

float archesSDF(vec3 p) {
  float bb = sdBox(p - vec3(0.0, 34.0, 0.0), vec3(47.0, 24.0, 47.0));
  if (bb > 1.5) return bb * 0.7;
  float y = p.y;
  float yc = clamp(y, 8.0, 55.0);
  vec2 q = abs(p.xz);
  float zs = towerH(yc) - 1.05;
  // Arch on the +Z faces (and by symmetry all four sides).
  float bandZ = abs(length(vec2(p.x, yc - 16.0)) - 36.0) - 1.45;
  float patZ = latticeBars(p.x, yc, 3.2, 0.28, 3.2, 0.42);
  float archZ = max(max(bandZ, patZ), abs(q.y - zs) - 0.95) * 0.64;
  float bandX = abs(length(vec2(p.z, yc - 16.0)) - 36.0) - 1.45;
  float patX = latticeBars(p.z, yc, 3.2, 0.28, 3.2, 0.42);
  float archX = max(max(bandX, patX), abs(q.x - zs) - 0.95) * 0.64;
  float d = min(archX, archZ);
  float off = max(y - 55.0, 0.0) + max(8.0 - y, 0.0);
  d = max(d, off);
  return d;
}

float shaftSDF(vec3 p) {
  float bb = sdBox(p - vec3(0.0, (P1_Y + P3_Y) * 0.5, 0.0), vec3(41.0, (P3_Y - P1_Y) * 0.5 + 2.5, 41.0));
  if (bb > 1.5) return bb * 0.65;
  float y = p.y;
  float yc = clamp(y, P1_Y - 0.2, P3_Y + 0.5);
  float h = towerH(yc);
  float t = shaftWall(yc);
  vec2 q = abs(p.xz);
  float r = max(q.x, q.y);
  float ring = abs(r - (h - t * 0.5)) - t * 0.5;
  float onX = step(q.y, q.x);
  float u = onX > 0.5 ? p.z : p.x;
  float s = clamp((yc - P1_Y) / (P3_Y - P1_Y), 0.0, 1.0);
  float cell = mix(7.2, 4.8, s);
  float barHalf = mix(0.40, 0.20, s);
  float pat = latticeBars(u, yc, cell, barHalf, cell, barHalf * 1.45);
  float solid = max(ring, pat) * 0.62;
  float railR = mix(1.45, 0.5, s);
  float rail = length(q - vec2(h, h)) - railR;
  float d = min(solid, rail * 0.82);
  float off = max(y - (P3_Y + 0.5), 0.0) + max((P1_Y - 0.2) - y, 0.0);
  d = max(d, off);
  return d;
}

float friezeBand(vec3 p, float W, float y0, float y1, float thick, float cell, float barHalf) {
  vec2 q = abs(p.xz);
  float r = max(q.x, q.y);
  float ring = abs(r - W) - thick;
  float onX = step(q.y, q.x);
  float u = onX > 0.5 ? p.z : p.x;
  float pat = latticeBars(u, p.y, cell, barHalf, cell, barHalf * 1.35);
  float d = max(ring, pat);
  d = clipY(d, p.y, y0, y1);
  return d * 0.66;
}

float railingSDF(vec3 p, float W, float y0, float H, float spacing) {
  vec2 q = abs(p.xz);
  float r = max(q.x, q.y);
  float ring = abs(r - W) - 0.24;
  float onX = step(q.y, q.x);
  float u = onX > 0.5 ? p.z : p.x;
  float top = max(ring, abs(p.y - (y0 + H)) - 0.16);
  float mid = max(ring, abs(p.y - (y0 + H * 0.52)) - 0.10);
  float postU = abs(fract(u / spacing) - 0.5) * spacing - 0.12;
  float posts = max(ring, max(postU, max(y0 - p.y, p.y - (y0 + H))));
  return min(top, min(mid, posts)) * 0.76;
}

float platformsSDF(vec3 p) {
  float bb = sdBox(p - vec3(0.0, 168.0, 0.0), vec3(44.0, 116.0, 44.0));
  if (bb > 1.5) return bb * 0.7;
  float y = p.y;
  float d = 1e5;

  // First platform (57 m).
  float p1 = sdBox(p - vec3(0.0, 57.6, 0.0), vec3(37.9, 1.45, 37.9));
  float p1c = sdBox(p - vec3(0.0, 55.6, 0.0), vec3(36.4, 0.55, 36.4));
  float p1f = friezeBand(p, 37.2, 53.2, 56.2, 0.55, 2.9, 0.28);
  float p1r = railingSDF(p, 37.55, 59.05, 2.3, 2.5);
  float q1 = min(min(p1, p1c), min(p1f, p1r));
  d = min(d, q1 * 0.78);

  // Second platform (115 m).
  float p2 = sdBox(p - vec3(0.0, 115.1, 0.0), vec3(24.4, 1.25, 24.4));
  float p2c = sdBox(p - vec3(0.0, 113.6, 0.0), vec3(23.2, 0.5, 23.2));
  float p2f = friezeBand(p, 23.7, 111.4, 113.6, 0.5, 2.5, 0.25);
  float p2r = railingSDF(p, 24.05, 116.35, 2.1, 2.2);
  float q2 = min(min(p2, p2c), min(p2f, p2r));
  d = min(d, q2 * 0.78);

  // Third platform (276 m).
  float p3 = sdBox(p - vec3(0.0, 275.8, 0.0), vec3(11.6, 1.35, 11.6));
  float p3c = sdBox(p - vec3(0.0, 274.2, 0.0), vec3(10.7, 0.55, 10.7));
  float p3f = friezeBand(p, 10.9, 271.3, 274.3, 0.5, 2.2, 0.22);
  float p3r = railingSDF(p, 11.25, 277.15, 2.0, 1.7);
  float q3 = min(min(p3, p3c), min(p3f, p3r));
  d = min(d, q3 * 0.78);

  return d;
}

float topSDF(vec3 p) {
  float bb = sdBox(p - vec3(0.0, 303.0, 0.0), vec3(6.5, 31.0, 6.5));
  if (bb > 1.5) return bb * 0.7;
  float y = p.y;
  vec2 q = abs(p.xz);
  float d = 1e5;

  // Campanile: small tapering lattice turret above the third platform.
  float yc = clamp(y, 277.4, 290.0);
  float s = clamp((yc - 277.4) / 12.6, 0.0, 1.0);
  float hw = mix(4.3, 2.5, s);
  float r = max(q.x, q.y);
  float ring = abs(r - (hw - 0.45)) - 0.45;
  float onX = step(q.y, q.x);
  float u = onX > 0.5 ? p.z : p.x;
  float pat = latticeBars(u, yc, 2.3, 0.16, 2.6, 0.24);
  float camp = max(ring, pat) * 0.6;
  float rail = length(q - vec2(hw, hw)) - 0.40;
  float turret = min(camp, rail * 0.8);
  turret = clipY(turret, y, 277.4, 290.0);
  d = min(d, turret);

  // Dome, lantern room, spire and antenna mast.
  d = min(d, sdCappedConeY(p, 289.0, 292.6, 2.9, 0.95));
  d = min(d, sdCappedCylinderY(p, 0.98, 292.2, 294.7));
  d = min(d, sdCappedConeY(p, 294.5, 300.2, 0.78, 0.22));
  d = min(d, sdCappedCylinderY(p, 0.22, 299.8, 329.8));

  // Cross arms on the antenna.
  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    float yy = 303.0 + fi * 6.4 + fi * fi * 0.35;
    float len = mix(1.7, 0.55, fi / 3.0);
    d = min(d, sdBox(p - vec3(0.0, yy, 0.0), vec3(len, 0.10, 0.10)));
    d = min(d, sdBox(p - vec3(0.0, yy, 0.0), vec3(0.10, 0.10, len)));
  }
  d = min(d, sdEllipsoid(p - vec3(0.0, 329.7, 0.0), vec3(0.32, 0.50, 0.32)));
  return d * 0.82;
}

float towerSDF(vec3 p) {
  float bb = sdBox(p - vec3(0.0, 166.0, 0.0), vec3(67.0, 168.5, 67.0));
  if (bb > 2.0) return bb * 0.7;
  float d = 1e5;
  d = min(d, legsSDF(p));
  d = min(d, archesSDF(p));
  d = min(d, shaftSDF(p));
  d = min(d, platformsSDF(p));
  d = min(d, topSDF(p));
  return d;
}

// -----------------------------------------------------------------------------
// The Seine, the Champ de Mars, the Trocadéro and Haussmann's Paris
// -----------------------------------------------------------------------------
float riverZ(float x) {
  return -150.0 + 9.0 * sin(x * 0.0075) + 4.5 * sin(x * 0.019 + 0.6);
}

float riverSDF2D(vec2 xz) {
  return abs(xz.y - riverZ(xz.x)) - RIVER_HALF;
}

float basinSDF2D(vec2 xz) {
  return sdBox2(xz - vec2(0.0, -223.5), vec2(16.5, 19.0));
}

float groundSDF(vec3 p) {
  vec2 xz = p.xz;
  float s = riverSDF2D(xz);
  float land = max(p.y, -s);
  float bed = max(p.y + 5.0, s);
  float d = min(land, bed);
  // The Trocadéro basin is carved into the terrace (open to the sky).
  float pit = sdBox(p - vec3(0.0, 0.45, -223.5), vec3(16.5, 1.55, 19.0));
  d = max(d, -pit);
  return d * 0.8;
}

float waterSDF(vec3 p) {
  float s = riverSDF2D(p.xz);
  float dy = p.y - RIVER_Y;
  float riverW = (s <= 0.0) ? dy : length(vec2(s, max(dy, 0.0)));
  float b = basinSDF2D(p.xz);
  float bdy = p.y - BASIN_Y;
  float basinW = (b <= 0.0) ? bdy : length(vec2(b, max(bdy, 0.0)));
  return min(riverW, basinW) * 0.9;
}

float bridgeSDF(vec3 p) {
  float bb = sdBox(p - vec3(0.0, -1.0, -147.0), vec3(11.5, 6.5, 51.0));
  if (bb > 1.0) return bb * 0.75;
  float d = sdBox(p - vec3(0.0, 0.35, -147.0), vec3(9.6, 0.35, 46.0));
  d = min(d, sdBox(p - vec3(-9.8, 1.0, -147.0), vec3(0.38, 0.65, 46.5)));
  d = min(d, sdBox(p - vec3( 9.8, 1.0, -147.0), vec3(0.38, 0.65, 46.5)));
  float wall = sdBox(p - vec3(0.0, -1.9, -147.0), vec3(8.9, 2.1, 45.5));
  float az = mod(p.z + 147.0 + 7.7, 15.4) - 7.7;
  float archR = 5.6;
  float topA = -4.2 + sqrt(max(0.0, archR * archR - az * az));
  float cut = max(abs(az) - archR, p.y - topA);
  wall = max(wall, -cut);
  d = min(d, wall);
  return d * 0.72;
}

// Palais de Chaillot: two curved wings embracing the Trocadéro parvis.
float palaceWing(vec3 p, float ang) {
  vec3 q = rotY(p - vec3(68.0, 0.0, -268.0), ang);
  float body = sdBox(q - vec3(0.0, 9.6, 0.0), vec3(48.0, 9.6, 8.6));
  float corn = sdBox(q - vec3(0.0, 19.4, 0.0), vec3(49.0, 0.9, 9.4));
  float roof = sdBox(q - vec3(0.0, 21.0, 0.0), vec3(46.5, 1.0, 7.6));
  float pav = sdBox(q - vec3(38.0, 11.4, 0.0), vec3(9.3, 11.4, 10.2));
  float pavc = sdBox(q - vec3(38.0, 22.4, 0.0), vec3(9.9, 0.8, 10.8));
  float pav2 = sdBox(q - vec3(-39.0, 11.0, 0.0), vec3(8.6, 11.0, 9.8));
  float pav2c = sdBox(q - vec3(-39.0, 21.7, 0.0), vec3(9.2, 0.8, 10.4));
  float d = min(min(body, corn), min(roof, min(pav, pavc)));
  d = min(d, min(pav2, pav2c));
  return d * 0.72;
}

float palaceSDF(vec3 p) {
  float bb = sdBox(p - vec3(0.0, 12.0, -266.0), vec3(142.0, 16.0, 34.0));
  if (bb > 1.5) return bb * 0.7;
  float d = palaceWing(p, 0.34);
  float d2 = palaceWing(vec3(-p.x, p.y, p.z), 0.34);
  return min(d, d2);
}

// Rows of plane trees.
float treeRow(vec3 p, float rowX, float z0, float z1, float spacing, float seed) {
  float zc = z0 + floor((p.z - z0) / spacing + 0.5) * spacing;
  zc = clamp(zc, z0, z1);
  float hvar = 0.85 + 0.35 * hash12(vec2(zc * 0.137 + seed, rowX * 0.11));
  float horiz = length(vec2(p.x - rowX, p.z - zc));
  float top = (5.4 + 4.0) * hvar;
  float bound = max(horiz - 4.6 * hvar, max(-p.y - 0.2, p.y - top));
  if (bound > 1.3) return bound * 0.8;
  vec3 q = p - vec3(rowX, 0.0, zc);
  float canopy = sdEllipsoid(q - vec3(0.0, 5.4 * hvar, 0.0), vec3(3.4, 4.0, 3.4) * hvar);
  float trunk = sdCappedCylinderY(q, 0.42, -0.2, 3.4 * hvar);
  return min(canopy * 0.82, trunk * 0.85);
}

float treeSDF(vec3 p) {
  float tb1 = sdBox(p - vec3(0.0, 5.0, 212.0), vec3(50.0, 12.0, 128.0));
  float tb2 = sdBox(p - vec3(0.0, 5.0, -227.0), vec3(100.0, 12.0, 40.0));
  float tb3 = sdBox(p - vec3(0.0, 5.0, -38.0), vec3(86.0, 12.0, 54.0));
  float tbb = min(min(tb1, tb2), tb3);
  if (tbb > 2.0) return tbb * 0.7;
  float d = 1e5;
  d = min(d, treeRow(p, 40.0, 98.0, 328.0, 13.5, 1.0));
  d = min(d, treeRow(p, -40.0, 98.0, 328.0, 13.5, 2.0));
  d = min(d, treeRow(p, 56.0, -258.0, -196.0, 13.0, 3.0));
  d = min(d, treeRow(p, -56.0, -258.0, -196.0, 13.0, 4.0));
  d = min(d, treeRow(p, 88.0, -256.0, -198.0, 14.0, 5.0));
  d = min(d, treeRow(p, -88.0, -256.0, -198.0, 14.0, 6.0));
  d = min(d, treeRow(p, 71.0, -68.0, 0.0, 14.5, 7.0));
  d = min(d, treeRow(p, -71.0, -68.0, 0.0, 14.5, 8.0));
  return d;
}

bool cityAllowed(vec2 ctr, vec2 hsz) {
  float rd = abs(ctr.y - riverZ(ctr.x));
  if (rd < RIVER_HALF + 15.0 + hsz.y) return false;
  if (abs(ctr.x) < 22.0 + hsz.x && ctr.y > -232.0 && ctr.y < -68.0) return false;
  if (ctr.y > 2.0 && ctr.y < 352.0 && abs(ctr.x) < 58.0 + hsz.x) return false;
  if (ctr.y > -112.0 && ctr.y < 32.0 && abs(ctr.x) < 92.0 + hsz.x) return false;
  if (ctr.y < -182.0 && ctr.y > -325.0 && abs(ctr.x) < 132.0 + hsz.x) return false;
  return true;
}

float citySDF(vec3 p) {
  float bb = sdBox(p - vec3(0.0, 14.0, 0.0), vec3(580.0, 24.0, 600.0));
  if (bb > 1.5) return bb * 0.75;
  vec2 cell0 = floor(p.xz / CITY_CELL);
  float d = 1e5;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 cell = cell0 + vec2(float(i), float(j));
      vec2 ctr = (cell + 0.5) * CITY_CELL + (vec2(hash12(cell + 3.1), hash12(cell + 9.7)) - 0.5) * 5.0;
      float s0 = hash12(cell + 15.3);
      vec2 hsz = vec2(mix(12.8, 16.2, s0), mix(11.0, 14.5, hash12(cell + 23.9)));
      if (!cityAllowed(ctr, hsz)) continue;
      float h = mix(18.0, 24.5, hash12(cell + 31.7));
      vec3 q = vec3(p.x - ctr.x, p.y, p.z - ctr.y);
      float body = sdBox(q - vec3(0.0, h * 0.5, 0.0), vec3(hsz.x, h * 0.5, hsz.y));
      float corn = sdBox(q - vec3(0.0, h + 0.28, 0.0), vec3(hsz.x + 0.35, 0.28, hsz.y + 0.35));
      float roof = sdBox(q - vec3(0.0, h + 2.2, 0.0), vec3(hsz.x * 0.87, 1.9, hsz.y * 0.87));
      float chim = sdBox(q - vec3(hsz.x * 0.48, h + 5.1, hsz.y * 0.3), vec3(0.65, 1.5, 0.45));
      d = min(d, min(min(body, corn), min(roof, chim)));
    }
  }
  return min(d * 0.8, 15.0);
}

float environmentSDF(vec3 p) {
  float d = groundSDF(p);
  d = min(d, waterSDF(p));
  d = min(d, bridgeSDF(p));
  d = min(d, palaceSDF(p));
  d = min(d, treeSDF(p));
  d = min(d, citySDF(p));
  return d;
}

float mapScene(vec3 p) {
  return min(environmentSDF(p), towerSDF(p));
}

float mapShadow(vec3 p) {
  float d = towerSDF(p);
  d = min(d, bridgeSDF(p));
  d = min(d, palaceSDF(p));
  d = min(d, treeSDF(p));
  d = min(d, citySDF(p));
  return d;
}

// -----------------------------------------------------------------------------
// Golden-hour Paris sky and haze
// -----------------------------------------------------------------------------
vec3 skyColor(vec3 rd) {
  float up = clamp(rd.y, 0.0, 1.0);
  vec3 col = mix(uSkyHorizon, uSkyZenith, pow(up, 0.44));

  // Warm late light pooled along the horizon.
  float horizon = 1.0 - smoothstep(0.0, 0.20, up);
  vec3 warmHorizon = mix(uSkyHorizon, vec3(1.00, 0.45, 0.18), 0.60);
  col = mix(col, warmHorizon, horizon * 0.60);

  float sunAmount = max(dot(rd, uSunDir), 0.0);
  col += uSunColor * pow(sunAmount, 6.0) * 0.13;
  col += uSunColor * pow(sunAmount, 55.0) * 0.32;
  col += uSunColor * pow(sunAmount, 1400.0) * 14.0;

  // Layered fair-weather clouds with warm sunlit edges.
  if (rd.y > 0.012) {
    vec2 cuv = rd.xz / (rd.y + 0.15) * vec2(0.40, 0.62) + vec2(1.7, 0.4);
    float base = fbm(vec3(cuv, 4.2), 4);
    float detail = fbm(vec3(cuv * 2.6 + 3.1, 8.7), 3);
    float dens = base + detail * 0.24 - 0.03;
    float cloud = smoothstep(0.535, 0.65, dens);
    cloud *= smoothstep(0.02, 0.13, rd.y);
    if (cloud > 0.002) {
      vec2 sunUv = normalize(uSunDir.xz + vec2(1e-4)) * 0.13;
      float litSample = fbm(vec3(cuv + sunUv, 4.2), 3);
      float lit = clamp(0.52 + (base - litSample) * 4.4, 0.05, 1.0);
      vec3 cloudDark = mix(uSkyZenith * 1.10, vec3(0.38, 0.27, 0.29), 0.55);
      vec3 cloudLit = uSunColor * vec3(0.72, 0.56, 0.42) + vec3(0.34, 0.17, 0.07);
      vec3 ccol = mix(cloudDark, cloudLit, lit);
      ccol = mix(ccol, warmHorizon, 0.26 * (1.0 - up));
      col = mix(col, ccol, cloud * 0.88);
    }
  }

  // A soft band of distant Paris rooftops lost in golden haze.
  if (rd.y > -0.02 && rd.y < 0.11) {
    float az = atan(rd.z, rd.x);
    float roofline = 0.020 + 0.011 * sin(az * 2.3 + 0.4) + 0.008 * sin(az * 5.7 + 1.3)
                   + 0.006 * sin(az * 13.0 + 0.2) + 0.006 * vnoise(vec3(az * 2.4, 2.7, 0.0));
    roofline *= 0.62 + 0.42 * smoothstep(-0.7, 0.9, cos(az - 2.4));
    float mask = smoothstep(roofline, roofline + 0.008, rd.y);
    vec3 farCity = mix(warmHorizon * 0.86, vec3(0.42, 0.38, 0.40), 0.36);
    col = mix(farCity, col, mask);
  }
  return col;
}

vec3 hazeColor(vec3 rd) {
  vec3 h = mix(uSkyHorizon, uSkyZenith, 0.08);
  float s = max(dot(rd, uSunDir), 0.0);
  vec3 gold = vec3(0.95, 0.50, 0.24);
  return mix(h, gold, 0.58) * 0.88 + uSunColor * (0.05 + 0.12 * pow(s, 5.0));
}

// -----------------------------------------------------------------------------
// Procedural masonry for stone and facades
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
  return vec3(tone, 1.0 - face, mix(0.5, hash12(id + 17.3), fade));
}

vec3 stoneColor(vec3 p, vec2 uv, vec2 size, vec3 ca, vec3 cb) {
  vec3 bi = brickInfo(uv, size);
  vec3 c = mix(ca, cb, bi.x);
  c *= 0.86 + 0.22 * fbm(p * 1.4 + 3.0, 3);
  c = mix(c, ca * 0.68, bi.y * 0.55);
  return c;
}

// -----------------------------------------------------------------------------
// Materials
// -----------------------------------------------------------------------------
const vec3 IRON_A = vec3(0.115, 0.070, 0.044);
const vec3 IRON_B = vec3(0.320, 0.215, 0.125);
const vec3 STONE_A = vec3(0.330, 0.285, 0.215);
const vec3 STONE_B = vec3(0.500, 0.435, 0.330);
const vec3 ZINC_A = vec3(0.030, 0.044, 0.060);
const vec3 ZINC_B = vec3(0.072, 0.094, 0.116);
const vec3 FACADE_A = vec3(0.320, 0.272, 0.205);
const vec3 FACADE_B = vec3(0.490, 0.425, 0.320);

bool findBuilding(vec2 xz, out vec2 ctr, out vec2 hsz, out float h, out float seed) {
  vec2 cell0 = floor(xz / CITY_CELL);
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 cell = cell0 + vec2(float(i), float(j));
      vec2 c = (cell + 0.5) * CITY_CELL + (vec2(hash12(cell + 3.1), hash12(cell + 9.7)) - 0.5) * 5.0;
      float s0 = hash12(cell + 15.3);
      vec2 sz = vec2(mix(12.8, 16.2, s0), mix(11.0, 14.5, hash12(cell + 23.9)));
      if (!cityAllowed(c, sz)) continue;
      if (abs(xz.x - c.x) <= sz.x + 0.6 && abs(xz.y - c.y) <= sz.y + 0.6) {
        ctr = c;
        hsz = sz;
        h = mix(18.0, 24.5, hash12(cell + 31.7));
        seed = hash12(cell + 41.1);
        return true;
      }
    }
  }
  ctr = vec2(0.0);
  hsz = vec2(0.0);
  h = 0.0;
  seed = 0.0;
  return false;
}

void materialAt(vec3 p, vec3 n, out vec3 albedo, out float roughness, out float metalness, out float glaze, out bool water, out bool foliage, out bool wood, out float emission) {
  albedo = vec3(0.2, 0.18, 0.15);
  roughness = 0.85;
  metalness = 0.0;
  glaze = 0.0;
  water = false;
  foliage = false;
  wood = false;
  emission = 0.0;

  float y = p.y;
  vec2 xz = p.xz;

  // Water: the Seine and the Trocadéro basin.
  if (abs(y - RIVER_Y) < 0.14 && riverSDF2D(xz) < -0.4) {
    water = true;
    return;
  }
  if (abs(y - BASIN_Y) < 0.14 && basinSDF2D(xz) < -0.4) {
    water = true;
    return;
  }

  // --- The iron tower ---
  if (y > 0.05 && y < 334.0 && towerSDF(p) < 0.85) {
    float t = clamp(y / 300.0, 0.0, 1.0);
    vec3 base = mix(IRON_A, IRON_B, smoothstep(0.0, 0.72, t));
    float pat = fbm(p * 1.1 + 5.0, 3);
    float fine = vnoise(p * 7.0);
    base *= 0.82 + 0.30 * pat + 0.10 * fine;
    // Slightly lighter bronze catches on the upper sections.
    base = mix(base, vec3(0.360, 0.250, 0.145), smoothstep(0.72, 1.0, t) * 0.35);
    albedo = base;
    roughness = 0.44 + 0.10 * pat;
    metalness = 0.42;
    // Aviation beacon at the summit.
    if (y > 329.2) {
      albedo = vec3(1.6, 0.22, 0.10);
      emission = 1.0;
      roughness = 0.4;
      metalness = 0.0;
    }
    return;
  }

  // --- Pont d'Iéna ---
  if (abs(xz.x) < 11.2 && xz.y > -196.0 && xz.y < -98.0 && y < 2.4 && y > -5.5) {
    vec2 uv = abs(n.y) > 0.5 ? vec2(xz.x + xz.y, xz.y) : ((abs(n.x) > abs(n.z)) ? vec2(xz.y, y) : vec2(xz.x, y));
    albedo = stoneColor(p, uv, vec2(1.8, 0.85), STONE_A, STONE_B);
    float wet = smoothstep(-1.6, RIVER_Y, y);
    albedo = mix(albedo, vec3(0.20, 0.20, 0.17), wet * 0.45);
    roughness = 0.84;
    return;
  }

  // --- Palais de Chaillot ---
  if (y > 0.4 && xz.y < -232.0 && palaceSDF(p) < 1.1) {
    vec3 q = rotY(p - vec3(68.0, 0.0, -268.0), 0.34);
    if (abs(q.x) > 51.0 || abs(q.z) > 12.0) q = rotY(vec3(-p.x, p.y, p.z) - vec3(68.0, 0.0, -268.0), 0.34);
    if (y > 19.8) {
      albedo = mix(vec3(0.40, 0.41, 0.38), vec3(0.56, 0.56, 0.50), fbm(p * 0.7, 2));
      roughness = 0.62;
      metalness = 0.15;
      return;
    }
    float u = q.x;
    float bay = abs(fract(u / 5.0) - 0.5);
    float win = smoothstep(0.28, 0.20, bay) * smoothstep(3.4, 4.2, y) * smoothstep(17.8, 17.0, y);
    vec3 stc = stoneColor(p, vec2(u, y), vec2(5.0, 1.4), FACADE_A, FACADE_B);
    stc = mix(stc, stc * 0.78, smoothstep(0.45, 0.50, bay) * 0.35);
    stc = mix(stc, vec3(0.030, 0.045, 0.070), win * 0.86);
    if (win > 0.4 && hash12(vec2(floor(u / 5.0), floor(y / 4.4) + 3.0)) > 0.72) {
      albedo = vec3(1.1, 0.62, 0.26);
      emission = 0.8;
    } else {
      albedo = stc;
      glaze = win > 0.5 ? 1.0 : 0.0;
    }
    roughness = 0.8;
    return;
  }

  // --- Plane trees ---
  if (y > 0.5 && y < 14.0 && treeSDF(p) < 0.95) {
    float barkLine = 2.6 + 0.25 * fbm(p * 1.5, 2);
    if (y < barkLine) {
      albedo = mix(vec3(0.115, 0.090, 0.065), vec3(0.195, 0.160, 0.115), fbm(p * 3.0, 2));
      roughness = 0.9;
      wood = true;
      return;
    }
    vec3 leafA = vec3(0.060, 0.090, 0.032);
    vec3 leafB = vec3(0.155, 0.195, 0.060);
    float lv = fbm(p * 1.9 + 2.0, 3);
    albedo = mix(leafA, leafB, lv);
    albedo *= 0.80 + 0.36 * fbm(p * 4.1, 2);
    roughness = 0.86;
    foliage = true;
    return;
  }

  // --- Haussmann blocks ---
  {
    vec2 bctr;
    vec2 bhsz;
    float bh;
    float bseed;
    if (findBuilding(xz, bctr, bhsz, bh, bseed)) {
      vec2 lq = xz - bctr;
      if (y > bh + 0.18) {
        // Chimney stacks catch the low sun.
        vec2 chimD = abs(lq - vec2(bhsz.x * 0.48, bhsz.y * 0.3));
        if (y > bh + 3.5 && chimD.x < 1.0 && chimD.y < 0.85) {
          albedo = mix(vec3(0.34, 0.20, 0.13), vec3(0.50, 0.32, 0.21), fbm(p * 2.2, 2));
          roughness = 0.86;
          return;
        }
        // Zinc mansard roof with standing seams.
        vec3 zc = mix(ZINC_A, ZINC_B, hash12(vec2(floor(xz.x * 0.35), floor(xz.y * 0.35)) + bseed));
        zc *= 0.85 + 0.28 * fbm(vec3(xz.x * 1.1, y * 0.9, xz.y * 1.1), 2);
        vec2 ruv = abs(n.x) > abs(n.z) ? vec2(xz.y, y) : vec2(xz.x, y);
        float seam = smoothstep(0.42, 0.48, abs(fract(ruv.x / 1.35) - 0.5));
        albedo = mix(zc, zc * 0.72, seam * 0.5);
        roughness = 0.50;
        metalness = 0.30;
        return;
      }
      // Facade.
      vec2 uv = abs(n.x) > abs(n.z) ? vec2(xz.y, y) : vec2(xz.x, y);
      vec3 wallc = mix(FACADE_A, FACADE_B, hash12(vec2(bseed, 2.7)));
      wallc = stoneColor(p, uv, vec2(1.6, 0.6), wallc * 0.86, wallc * 1.12);
      float floorH = 3.45;
      float fy = fract((y - 0.6) / floorH);
      float floorId = floor((y - 0.6) / floorH);
      float colW = 2.55;
      float cx = fract(uv.x / colW);
      float bayId = floor(uv.x / colW);
      float winX = smoothstep(0.27, 0.19, abs(cx - 0.5));
      float winY = smoothstep(0.28, 0.20, abs(fy - 0.52));
      float win = winX * winY * step(0.55, y);
      // Wrought-iron balconies on the second and fifth floors.
      float balc = (abs(floorId - 1.0) < 0.1 || abs(floorId - 4.0) < 0.1)
                 ? smoothstep(0.10, 0.04, fy) * smoothstep(0.34, 0.28, fy)
                 : 0.0;
      balc *= smoothstep(0.08, 0.02, abs(fract(uv.x / colW) - 0.5));
      wallc = mix(wallc, vec3(0.070, 0.060, 0.052), balc * 0.82);
      // Ground-floor shopfront band.
      wallc = mix(wallc, wallc * 0.62, smoothstep(4.0, 3.2, y) * 0.55);
      if (win > 0.35) {
        float litRnd = hash12(vec2(bayId + bseed * 13.0, floorId + 1.7));
        if (litRnd > 0.80) {
          albedo = mix(vec3(0.95, 0.56, 0.22), vec3(1.25, 0.78, 0.36), litRnd);
          emission = 0.85;
          roughness = 0.6;
          return;
        }
        albedo = mix(vec3(0.024, 0.034, 0.050), vec3(0.045, 0.060, 0.080), hash12(vec2(bayId, floorId)));
        roughness = 0.18;
        glaze = 1.0;
        return;
      }
      albedo = wallc;
      roughness = 0.82;
      return;
    }
  }

  // --- Grounds: quays, plaza, Champ de Mars, Trocadéro gardens, streets ---
  float rd = abs(xz.y - riverZ(xz.x));

  // Quay walls and embankments.
  if (rd < RIVER_HALF + 8.0 && y < 1.2) {
    vec2 uv = abs(n.y) > 0.5 ? xz : ((abs(n.x) > abs(n.z)) ? vec2(xz.y, y) : vec2(xz.x, y));
    albedo = stoneColor(p, uv, vec2(1.9, 0.85), STONE_A * 0.95, STONE_B * 0.95);
    float wet = smoothstep(RIVER_Y + 1.2, RIVER_Y, y);
    albedo = mix(albedo, vec3(0.18, 0.18, 0.155), wet * 0.5);
    roughness = 0.84;
    return;
  }

  // Trocadéro basin rim.
  if (y < 1.2 && basinSDF2D(xz) < 3.6) {
    vec2 uv = abs(n.y) > 0.5 ? xz : ((abs(n.x) > abs(n.z)) ? vec2(xz.y, y) : vec2(xz.x, y));
    albedo = stoneColor(p, uv, vec2(1.6, 0.8), STONE_A, STONE_B * 1.05);
    roughness = 0.8;
    return;
  }

  // Tower plaza and surrounding esplanade with clipped garden lawns.
  if (y < 1.0 && xz.y > -102.0 && xz.y < 26.0 && abs(xz.x) < 88.0) {
    float pave = fbm(vec3(xz * 0.35, 1.0), 3);
    vec3 c = mix(vec3(0.310, 0.285, 0.245), vec3(0.450, 0.415, 0.350), pave);
    vec2 g = abs(fract(xz / 3.2) - 0.5);
    float joint = smoothstep(0.44, 0.485, max(g.x, g.y));
    c = mix(c, c * 0.82, joint * 0.35);
    float ld = sdBox2(vec2(abs(xz.x) - 71.0, xz.y + 38.0), vec2(9.5, 38.0));
    float lawnMask = 1.0 - smoothstep(-0.6, 1.2, ld);
    vec3 grass = mix(vec3(0.055, 0.110, 0.038), vec3(0.125, 0.185, 0.065), fbm(vec3(xz * 0.25, 3.0), 3));
    grass *= 0.90 + 0.14 * (0.5 + 0.5 * sin(xz.x * 0.8));
    c = mix(c, grass, lawnMask);
    albedo = c;
    roughness = 0.88;
    return;
  }

  // Champ de Mars: central lawn, gravel alleys and cross paths.
  if (y < 1.0 && xz.y > 24.0 && xz.y < 340.0 && abs(xz.x) < 56.0) {
    float crossPath = step(fract(xz.y / 78.0), 0.06);
    float lawn = (1.0 - smoothstep(22.0, 23.0, abs(xz.x))) * (1.0 - crossPath);
    vec3 grass = mix(vec3(0.052, 0.102, 0.035), vec3(0.105, 0.165, 0.058), fbm(vec3(xz * 0.22, 4.0), 3));
    float stripe = 0.5 + 0.5 * sin(xz.x * 0.65);
    grass *= 0.90 + 0.16 * stripe;
    vec3 gravel = mix(vec3(0.345, 0.305, 0.235), vec3(0.470, 0.420, 0.330), fbm(vec3(xz * 0.55, 7.0), 2));
    gravel *= 0.90 + 0.18 * vnoise(vec3(xz * 2.4, 2.0));
    albedo = mix(gravel, grass, lawn);
    roughness = 0.90;
    return;
  }

  // Trocadéro gardens: lawn parterres and pale gravel.
  if (y < 1.0 && xz.y < -188.0 && xz.y > -262.0 && abs(xz.x) < 134.0) {
    float inBasinRim = smoothstep(19.5, 17.5, abs(xz.x)) * smoothstep(-204.0, -206.0, xz.y) * smoothstep(-243.0, -241.0, xz.y);
    float parterre = smoothstep(0.0, 2.5, abs(xz.x) - 22.0) * smoothstep(52.0, 48.0, abs(xz.x)) * smoothstep(-192.0, -196.0, xz.y) * smoothstep(-252.0, -248.0, xz.y);
    vec3 gravel = mix(vec3(0.360, 0.320, 0.250), vec3(0.500, 0.450, 0.355), fbm(vec3(xz * 0.5, 3.0), 2));
    vec3 grass = mix(vec3(0.058, 0.105, 0.038), vec3(0.115, 0.170, 0.062), fbm(vec3(xz * 0.24, 6.0), 3));
    albedo = mix(gravel, grass, clamp(parterre * 0.85, 0.0, 1.0));
    albedo = mix(albedo, gravel * 0.95, inBasinRim);
    roughness = 0.9;
    return;
  }

  // Street asphalt between the blocks of the city.
  if (y < 2.0 && abs(xz.x) < 600.0 && abs(xz.y) < 620.0) {
    vec3 asphalt = mix(vec3(0.105, 0.105, 0.110), vec3(0.160, 0.155, 0.150), fbm(vec3(xz * 0.6, 2.0), 2));
    albedo = asphalt;
    roughness = 0.86;
    return;
  }

  // Generic distant ground: muted outer suburbs and fields.
  albedo = mix(vec3(0.090, 0.100, 0.070), vec3(0.165, 0.150, 0.115), fbm(p * 0.15, 3));
  roughness = 0.92;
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
  float e = 0.40;
  float h0 = fbm(vec3(xz * 0.24, 0.0), 3) + 0.10 * sin(xz.x * 0.8 + xz.y * 1.1);
  float hx = fbm(vec3((xz + vec2(e, 0.0)) * 0.24, 0.0), 3) + 0.10 * sin((xz.x + e) * 0.8 + xz.y * 1.1);
  float hz = fbm(vec3((xz + vec2(0.0, e)) * 0.24, 0.0), 3) + 0.10 * sin(xz.x * 0.8 + (xz.y + e) * 1.1);
  float fade = 1.0 - smoothstep(60.0, 240.0, dist);
  vec2 slope = vec2((hx - h0) / e, (hz - h0) / e) * 0.34 * fade;
  float rf = 1.0 - smoothstep(6.0, 46.0, dist);
  float rp = xz.x * 1.45 + xz.y * 2.05 + 0.65 * sin(xz.y * 0.45 + xz.x * 0.2);
  slope += vec2(cos(rp) * 1.45, cos(rp) * 2.05) * 0.020 * rf;
  return normalize(vec3(-slope.x, 1.0, -slope.y));
}

vec3 calcNormalQuick(vec3 p, float t);

void traceReflection(vec3 ro, vec3 rd, out float tHit, out bool hit) {
  tHit = 0.0;
  hit = false;
  float t = 0.10;
  for (int i = 0; i < 110; i++) {
    vec3 p = ro + rd * t;
    float d = mapScene(p);
    if (d < 0.0015 + t * 0.0007) {
      tHit = t;
      hit = true;
      return;
    }
    t += max(d * 0.7, 0.012);
    if (t > 300.0) break;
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
  if (emission > 0.5 && metalness < 0.25) return albedo * 1.25;

  float shadow = 0.0;
  float NdotL = max(dot(n, uSunDir), 0.0);
  if (foliage) NdotL = max((dot(n, uSunDir) + 0.22) / 1.22, 0.0);
  if (NdotL > 0.001) {
    if (reflected) {
      shadow = 0.65 + 0.35 * smoothstep(-0.25, 0.35, n.y);
    } else {
      shadow = softShadow(p + geometricNormal * 0.09 + uSunDir * 0.03, uSunDir, 0.03, 300.0, 5.2);
    }
  }

  float ao = reflected ? 0.78 : ambientOcclusion(p, geometricNormal);
  ao = mix(0.45, 1.0, ao);

  vec3 V = -rd;
  vec3 L = uSunDir;
  float NdotV = max(dot(n, V), 0.0);
  vec3 sunRadiance = uSunColor * vec3(1.05, 0.98, 0.88) * uSunStrength * 0.96;

  vec3 diffuse = albedo * (1.0 - metalness) * NdotL * shadow * sunRadiance;
  float bounce = max(0.35 - n.y * 0.45, 0.0);
  vec3 sunBounce = albedo * vec3(0.46, 0.33, 0.21) * bounce * ao * (0.55 + 0.45 * shadow);

  vec3 H = normalize(L + V);
  float NdotH = max(dot(n, H), 0.0);
  float shininess = mix(420.0, 7.0, sqrt(roughness));
  float specTerm = pow(NdotH, shininess) * (0.045 + 0.46 * pow(1.0 - NdotV, 5.0));
  vec3 F0 = mix(vec3(0.04), albedo * 1.55, metalness);
  float specWeight = max(smoothstep(0.70, 0.12, roughness), step(0.5, metalness));
  vec3 specular = F0 * specTerm * NdotL * shadow * sunRadiance * 2.8 * specWeight;

  vec3 skyAmbient = mix(uGroundColor * 0.42,
                        mix(uSkyHorizon, uSkyZenith, 0.45),
                        clamp(n.y * 0.5 + 0.5, 0.0, 1.0));
  vec3 ambient = albedo * skyAmbient * ao * uAmbientStrength * 1.28;
  // Warm reflected light from the sunlit stone and lawns.
  vec3 warmFill = vec3(0.44, 0.34, 0.24);
  ambient += albedo * warmFill * max(0.25 + 0.35 * (1.0 - NdotL), 0.0) * ao * (0.45 + 0.35 * shadow);
  ambient += albedo * vec3(0.30, 0.26, 0.20) * max(0.45 - n.y * 0.55, 0.0) * ao * 0.28;

  if (foliage) {
    float back = max(dot(-rd, uSunDir), 0.0);
    diffuse += albedo * uSunColor * uSunStrength * vec3(0.95, 1.0, 0.45) * back * 0.30;
    ambient *= 1.12;
  }
  vec3 color = diffuse + specular + ambient + sunBounce;

  if (glaze > 0.5 || metalness > 0.25) {
    vec3 R = reflect(-V, n);
    R.y = abs(R.y);
    vec3 env = skyColor(normalize(R));
    float fres = 0.04 + 0.96 * pow(1.0 - NdotV, 5.0);
    float gloss = 1.0 - roughness;
    color += env * F0 * (0.30 + 0.70 * fres) * gloss * ao * 1.45;
  }

  // Backlit silhouettes catch a warm rim from the low sun.
  float backSun = max(dot(rd, uSunDir), 0.0);
  float rim = pow(1.0 - NdotV, 3.2) * backSun;
  color += albedo * uSunColor * uSunStrength * vec3(1.0, 0.82, 0.58) * rim * 0.42 * ao;

  // Warm golden haze, thinner high on the tower.
  float heightFalloff = exp(-clamp(p.y, 0.0, 260.0) * 0.0080);
  float fog = 1.0 - exp(-t * 0.00036 * (0.32 + 0.68 * heightFalloff));
  color = mix(color, hazeColor(rd), clamp(fog, 0.0, 0.38));
  return color;
}

vec3 shadeSurface(vec3 p, vec3 n, vec3 ro, vec3 rd, float t, bool allowRefl, bool reflected) {
  float wl = -999.0;
  if (abs(p.y - RIVER_Y) < 0.15 && riverSDF2D(p.xz) < -0.4) wl = RIVER_Y;
  else if (abs(p.y - BASIN_Y) < 0.15 && basinSDF2D(p.xz) < -0.4) wl = BASIN_Y;
  if (wl < -900.0) return shadeOpaque(p, n, ro, rd, t, reflected);

  vec3 wn = waterNormal(p.xz, t);
  vec3 V = -rd;
  float NdotV = max(dot(V, wn), 0.0);
  float fresnel = 0.02 + 0.86 * pow(1.0 - NdotV, 5.0);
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

  vec3 deep = vec3(0.022, 0.060, 0.052);
  vec3 shal = vec3(0.055, 0.105, 0.085);
  vec3 body = mix(deep, shal, 0.35 + 0.25 * fbm(vec3(p.xz * 0.55, 3.0), 2));
  float reflMix = fresnel * 1.05;
  if (wl > -1.0) {
    deep = vec3(0.095, 0.225, 0.255);
    shal = vec3(0.190, 0.355, 0.365);
    body = mix(deep, shal, 0.5 + 0.25 * fbm(vec3(p.xz * 0.7, 3.0), 2));
    reflMix = clamp(0.30 + fresnel, 0.0, 1.0);
  }
  vec3 color = mix(body, reflCol, clamp(reflMix, 0.0, 1.0));
  float spec = pow(max(dot(R, uSunDir), 0.0), 180.0);
  color += uSunColor * uSunStrength * spec * 1.3;

  float fog = 1.0 - exp(-t * 0.00070);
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
  const float maxDist = 740.0;

  for (int i = 0; i < 420; i++) {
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
    if (rd.y < 0.03) {
      color = mix(color, hazeColor(rd), smoothstep(0.03, -0.05, rd.y));
    }
  }

  if (any(isnan(color)) || any(isinf(color))) color = vec3(0.22, 0.18, 0.14);
  fragColor = vec4(clamp(color, 0.0, 120.0), 1.0);
}
