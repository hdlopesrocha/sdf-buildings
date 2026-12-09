#version 300 es
precision highp float;

uniform sampler2D uSource;
uniform vec2 uTexel;
uniform vec2 uDirection;
uniform float uThreshold;

in vec2 vUv;
out vec4 fragColor;

void main() {
  vec3 sum = texture(uSource, vUv).rgb * 0.2270270270;
  sum += texture(uSource, vUv + uDirection * uTexel * 1.3846153846).rgb * 0.3162162162;
  sum += texture(uSource, vUv - uDirection * uTexel * 1.3846153846).rgb * 0.3162162162;
  sum += texture(uSource, vUv + uDirection * uTexel * 3.2307692308).rgb * 0.0702702703;
  sum += texture(uSource, vUv - uDirection * uTexel * 3.2307692308).rgb * 0.0702702703;
  fragColor = vec4(sum, 1.0);
}
