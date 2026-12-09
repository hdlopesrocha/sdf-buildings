#version 300 es
precision highp float;

uniform sampler2D uSource;
uniform vec2 uTexel;
uniform float uThreshold;

in vec2 vUv;
out vec4 fragColor;

void main() {
  vec3 a = texture(uSource, vUv + uTexel * vec2(-1.0, -1.0)).rgb;
  vec3 b = texture(uSource, vUv + uTexel * vec2( 1.0, -1.0)).rgb;
  vec3 c = texture(uSource, vUv + uTexel * vec2(-1.0,  1.0)).rgb;
  vec3 d = texture(uSource, vUv + uTexel * vec2( 1.0,  1.0)).rgb;
  vec3 color = (a + b + c + d) * 0.25;
  float luma = dot(color, vec3(0.2126, 0.7152, 0.0722));
  float contribution = smoothstep(uThreshold, uThreshold + 0.7, luma);
  fragColor = vec4(color * contribution, 1.0);
}
