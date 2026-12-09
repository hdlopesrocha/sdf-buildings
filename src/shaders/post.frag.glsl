#version 300 es
precision highp float;

uniform sampler2D uScene;
uniform sampler2D uBloom;
uniform vec2 uResolution;
uniform vec2 uSceneTexel;
uniform float uExposure;
uniform float uBloomStrength;
uniform float uTime;
uniform float uInside;
uniform float uLetterbox;

in vec2 vUv;
out vec4 fragColor;

vec3 aces(vec3 x) {
  const float a = 2.51;
  const float b = 0.03;
  const float c = 2.43;
  const float d = 0.59;
  const float e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

void main() {
  vec2 uv = vUv;
  vec2 centered = uv - 0.5;
  float aberration = dot(centered, centered) * 0.0012;
  vec3 color;
  color.r = texture(uScene, uv + centered * aberration).r;
  color.g = texture(uScene, uv).g;
  color.b = texture(uScene, uv - centered * aberration).b;

  // Light unsharp mask to recover the snap lost by rendering at a lower
  // internal resolution and upscaling.
  vec3 blur = (
    texture(uScene, uv + vec2(uSceneTexel.x, 0.0)).rgb +
    texture(uScene, uv - vec2(uSceneTexel.x, 0.0)).rgb +
    texture(uScene, uv + vec2(0.0, uSceneTexel.y)).rgb +
    texture(uScene, uv - vec2(0.0, uSceneTexel.y)).rgb
  ) * 0.25;
  // Keep this light: a stronger mask makes one-pixel silhouette steps read as
  // dotted edges along cornices and pediments.
  color += (color - blur) * 0.07;

  vec3 bloom = texture(uBloom, uv).rgb;
  color += bloom * uBloomStrength;

  color *= uExposure;
  color = aces(color);

  float shadows = smoothstep(0.0, 0.32, dot(color, vec3(0.333)));
  color = mix(color * vec3(0.94, 0.96, 1.02), color, shadows);

  // Interiors get a touch more warmth and shadow lift to hold the marble detail.
  color = mix(color, color * vec3(1.045, 1.005, 0.945) + vec3(0.005, 0.003, 0.001), uInside);

  vec3 curved = smoothstep(0.02, 0.97, color);
  color = mix(color, curved, 0.16);
  float luma = dot(color, vec3(0.299, 0.587, 0.114));
  color = mix(vec3(luma), color, 1.055);

  float vignette = smoothstep(0.9, 0.16, length(centered * vec2(1.0, 0.94)));
  color *= mix(0.55, 1.0, vignette);

  float grain = hash(uv * uResolution + uTime) - 0.5;
  float grainScale = mix(1.0, 0.30, uInside);
  color += grain * (0.012 + 0.012 * (1.0 - shadows)) * grainScale;

  color = pow(max(color, 0.0), vec3(1.0 / 2.2));

  // thin cinematic top and bottom framing
  float bar = uLetterbox * 0.035;
  float inFrame = step(bar, uv.y) * step(uv.y, 1.0 - bar);
  color *= mix(0.93, 1.0, inFrame);

  fragColor = vec4(color, 1.0);
}
