#version 300 es
precision highp float;

uniform sampler2D uScene;
uniform sampler2D uPrevious;
uniform float uWeight;

in vec2 vUv;
out vec4 fragColor;

void main() {
  vec3 scene = texture(uScene, vUv).rgb;
  vec3 previous = texture(uPrevious, vUv).rgb;
  fragColor = vec4(mix(previous, scene, uWeight), 1.0);
}
