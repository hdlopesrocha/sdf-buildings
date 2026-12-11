// The shaders are authored in GLSL ES 3.00. WebGL2 can compile that directly;
// for a WebGL1 fallback we rewrite the small ES3-only surface they use:
// in/out globals, texture(), the fragment output, and the derivatives
// extension. Function `out` parameters are left untouched.
export function prepareShaderSource(source, { isWebGL2, stage, profile = 'full' }) {
  if (isWebGL2) {
    if (profile !== 'low') return source
    // #version must remain the very first line in a GLSL ES 3.00 shader.
    return source.replace(
      /^(#version\s+300\s+es\s*\r?\n)/,
      '$1#define SHADER_LOW 1\n'
    )
  }

  let transformed = source.replace(/^\s*#version\s+300\s+es\s*\r?\n/, '')

  const directives = []
  if (stage === 'fragment') {
    directives.push('#extension GL_OES_standard_derivatives : enable')
  }
  directives.push('#define WEBGL1 1')
  if (profile === 'low') directives.push('#define SHADER_LOW 1')
  transformed = `${directives.join('\n')}\n${transformed}`

  return transformed
    .replace(
      /layout\s*\(\s*location\s*=\s*0\s*\)\s*in\s+vec2\s+aPosition\s*;/g,
      'attribute vec2 aPosition;'
    )
    .replace(/\b(?:in|out)\s+vec2\s+vUv\s*;/g, 'varying vec2 vUv;')
    .replace(/\bout\s+vec4\s+fragColor\s*;/g, '')
    .replace(/\bfragColor\b/g, 'gl_FragColor')
    .replace(/\btexture\s*\(/g, 'texture2D(')
}
