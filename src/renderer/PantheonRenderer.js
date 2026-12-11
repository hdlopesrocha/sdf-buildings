import fullscreenVertexSource from '../shaders/fullscreen.vert.glsl?raw'
import pantheonFragmentSource from '../shaders/pantheon.frag.glsl?raw'
import parthenonFragmentSource from '../shaders/parthenon.frag.glsl?raw'
import accumulateFragmentSource from '../shaders/accumulate.frag.glsl?raw'
import brightFragmentSource from '../shaders/bright.frag.glsl?raw'
import bloomFragmentSource from '../shaders/bloom.frag.glsl?raw'
import postFragmentSource from '../shaders/post.frag.glsl?raw'
import { prepareShaderSource } from './shaderSource'

const MAX_SAMPLES = 24
const MAX_PIXELS = 2_100_000
const WORLD_UP = [0, 1, 0]
const SCENE_SHADERS = {
  pantheon: pantheonFragmentSource,
  parthenon: parthenonFragmentSource,
}

export const QUALITY_LEVELS = {
  speed: { label: 'Quick', scale: 0.54 },
  balanced: { label: 'Balanced', scale: 0.72 },
  fine: { label: 'Fine', scale: 0.9 },
}

function gpuDetails(gl) {
  const value = (name) => {
    try {
      return gl.getParameter(gl[name])
    } catch {
      return 'unknown'
    }
  }
  return [
    `renderer: ${value('RENDERER')}`,
    `version: ${value('VERSION')}`,
    `limits: fragment uniforms ${value('MAX_FRAGMENT_UNIFORM_VECTORS')}, varying vectors ${value('MAX_VARYING_VECTORS')}, texture units ${value('MAX_TEXTURE_IMAGE_UNITS')}`,
  ].join('\n')
}

function compileShader(gl, type, source, isWebGL2, profile) {
  const stage = type === gl.FRAGMENT_SHADER ? 'fragment' : 'vertex'
  const prepared = prepareShaderSource(source, { isWebGL2, stage, profile })
  const shader = gl.createShader(type)
  if (!shader) throw new Error(`Could not create a ${stage} shader.`)
  gl.shaderSource(shader, prepared)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const log = gl.getShaderInfoLog(shader) || '(empty)'
    gl.deleteShader(shader)
    throw new Error(`${stage} shader compilation failed:\n${log}`)
  }
  return shader
}

function buildProgram(gl, vertexSource, fragmentSource, isWebGL2, profile, label) {
  const vertex = compileShader(gl, gl.VERTEX_SHADER, vertexSource, isWebGL2, profile)
  const fragment = compileShader(gl, gl.FRAGMENT_SHADER, fragmentSource, isWebGL2, profile)
  const program = gl.createProgram()
  if (!program) {
    gl.deleteShader(vertex)
    gl.deleteShader(fragment)
    throw new Error(`Could not create the ${label} program.`)
  }
  gl.attachShader(program, vertex)
  gl.attachShader(program, fragment)
  // GLSL ES 1.00 has no layout qualifiers, so pin the full-screen attribute.
  gl.bindAttribLocation(program, 0, 'aPosition')
  gl.linkProgram(program)

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    const linkLog = gl.getProgramInfoLog(program) || '(empty)'
    const vertexLog = gl.getShaderInfoLog(vertex) || '(empty)'
    const fragmentLog = gl.getShaderInfoLog(fragment) || '(empty)'
    const glError = gl.getError()
    const profileName = profile ? ` - ${profile} profile` : ''
    const details = [
      `Program link failed: ${label} (WebGL ${isWebGL2 ? 2 : 1}${profileName})`,
      `link log: ${linkLog}`,
      `vertex log: ${vertexLog}`,
      `fragment log: ${fragmentLog}`,
      `gl error: 0x${glError.toString(16)}`,
      `context lost: ${gl.isContextLost()}`,
      gpuDetails(gl),
    ].join('\n')
    console.error(details)
    gl.deleteShader(vertex)
    gl.deleteShader(fragment)
    gl.deleteProgram(program)
    const error = new Error(details)
    error.linkFailure = true
    throw error
  }

  gl.deleteShader(vertex)
  gl.deleteShader(fragment)
  return program
}

function createProgram(gl, vertexSource, fragmentSource, isWebGL2, label) {
  try {
    return buildProgram(gl, vertexSource, fragmentSource, isWebGL2, 'full', label)
  } catch (error) {
    if (gl.isContextLost()) throw error
    console.warn(`[renderer] ${label}: full shader profile failed; retrying the reduced profile.`, error.message)
    try {
      return buildProgram(gl, vertexSource, fragmentSource, isWebGL2, 'low', label)
    } catch (lowError) {
      const combined = new Error(
        `${error.message}\n\nReduced shader profile also failed:\n${lowError.message}`
      )
      combined.linkFailure = true
      throw combined
    }
  }
}

function makeUniformCache(gl, program) {
  const cache = new Map()
  return (name) => {
    if (!cache.has(name)) cache.set(name, gl.getUniformLocation(program, name))
    return cache.get(name)
  }
}

function normalize(v) {
  const len = Math.hypot(v[0], v[1], v[2]) || 1
  return [v[0] / len, v[1] / len, v[2] / len]
}

function cross(a, b) {
  return [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ]
}

function closestPortal(eye) {
  const radius = Math.hypot(eye[0], eye[2])
  return radius < 20.7 && eye[1] > 0.5 && eye[1] < 43.0
}

function halton(index, base) {
  let fraction = 1
  let result = 0
  let i = index
  while (i > 0) {
    fraction /= base
    result += fraction * (i % base)
    i = Math.floor(i / base)
  }
  return result
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value))
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1)
  return t * t * (3 - 2 * t)
}

function srgbToLinear([r, g, b]) {
  const convert = (c) => (c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4))
  return [convert(r), convert(g), convert(b)]
}

function mixColor(a, b, t) {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
}

export class PantheonRenderer {
  constructor(canvas, options = {}) {
    this.canvas = canvas
    this.options = options
    const contextAttributes = {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      desynchronized: true,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: false,
    }

    this.gl = canvas.getContext('webgl2', contextAttributes)
    this.isWebGL2 = Boolean(this.gl)
    if (!this.gl) {
      this.gl =
        canvas.getContext('webgl', contextAttributes) ||
        canvas.getContext('experimental-webgl', contextAttributes)
      this.isWebGL2 = false
    }

    if (!this.gl) {
      throw new Error('WebGL is not available in this browser. The monument needs WebGL 1 or 2 to render its signed distance field.')
    }

    this.webglVersion = this.isWebGL2 ? 2 : 1
    this.maxTextureSize = this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE)

    if (!this.isWebGL2) {
      if (!this.gl.getExtension('OES_standard_derivatives')) {
        throw new Error('This WebGL1 device does not support OES_standard_derivatives, which is required for the procedural anti-aliasing in the shader.')
      }
      const highp = this.gl.getShaderPrecisionFormat(this.gl.FRAGMENT_SHADER, this.gl.HIGH_FLOAT)
      if (!highp || highp.precision === 0) {
        throw new Error('This WebGL1 device does not support high precision fragment shaders, which the signed distance field requires.')
      }
    }

    this.anisotropy = null
    const anisotropyExtension = this.gl.getExtension('EXT_texture_filter_anisotropic')
    if (anisotropyExtension) {
      this.anisotropy = {
        extension: anisotropyExtension,
        max: this.gl.getParameter(anisotropyExtension.MAX_TEXTURE_MAX_ANISOTROPY_EXT),
      }
    }
    this.hdrFormat = this._detectHdrFormat()

    this.sceneKey = options.scene && SCENE_SHADERS[options.scene] ? options.scene : 'pantheon'
    this.qualityKey = 'balanced'
    this.qualityScale = QUALITY_LEVELS[this.qualityKey].scale
    this.exposure = 1.0
    this.readyNotified = false
    this.disposed = false
    this.running = true
    this.needsRender = true
    this.resetAccum = true
    this.sample = 0
    this.accumLatest = 0
    this.inscriptionTexture = null
    this.renderTargets = null
    this.resizeObserver = null
    this.raf = 0
    this.lastFrameTime = 0
    this.lastTickTime = 0
    this.dragging = false
    this.activePointer = null
    this.pointers = new Map()
    this.pointerMoved = false
    this.pinchDistance = 0
    this.lastPointer = { x: 0, y: 0 }
    this.keys = new Set()
    this.sunValue = 0.34
    this.sun = null
    this.eye = [0, 3, -58]
    this.yaw = 0
    this.pitch = 0
    this.fov = 45
    this.width = 1
    this.height = 1
    this.isInteriorView = false
    this.internalPixelRatio = 1

    this._createResources()
    this._bindEvents()
    this._updateSun(this.sunValue)
    this.resize()
    this._startLoop()
  }

  _detectHdrFormat() {
    const gl = this.gl
    if (this.isWebGL2) {
      const renderable =
        gl.getExtension('EXT_color_buffer_float') ||
        gl.getExtension('EXT_color_buffer_half_float')
      if (!renderable) return null
      return { internalFormat: gl.RGBA16F, format: gl.RGBA, type: gl.HALF_FLOAT }
    }

    const halfFloat = gl.getExtension('OES_texture_half_float')
    const renderable = gl.getExtension('EXT_color_buffer_half_float')
    const linear = gl.getExtension('OES_texture_half_float_linear')
    if (!halfFloat || !renderable || !linear) return null
    return { internalFormat: gl.RGBA, format: gl.RGBA, type: halfFloat.HALF_FLOAT_OES }
  }

  _createResources() {
    const gl = this.gl
    gl.disable(gl.DEPTH_TEST)
    gl.disable(gl.CULL_FACE)
    gl.disable(gl.BLEND)

    this.scenePrograms = {}
    this.sceneUniforms = {}
    this._ensureSceneProgram(this.sceneKey)
    this.sceneProgram = this.scenePrograms[this.sceneKey]
    this.sceneUniform = this.sceneUniforms[this.sceneKey]

    this.accumulateProgram = createProgram(gl, fullscreenVertexSource, accumulateFragmentSource, this.isWebGL2, 'accumulate')
    this.brightProgram = createProgram(gl, fullscreenVertexSource, brightFragmentSource, this.isWebGL2, 'bright pass')
    this.bloomProgram = createProgram(gl, fullscreenVertexSource, bloomFragmentSource, this.isWebGL2, 'bloom')
    this.postProgram = createProgram(gl, fullscreenVertexSource, postFragmentSource, this.isWebGL2, 'post')

    this.accumulateUniform = makeUniformCache(gl, this.accumulateProgram)
    this.brightUniform = makeUniformCache(gl, this.brightProgram)
    this.bloomUniform = makeUniformCache(gl, this.bloomProgram)
    this.postUniform = makeUniformCache(gl, this.postProgram)

    // A single oversized triangle. WebGL1 has no core VAO, and one buffer is
    // all this renderer needs, so keep the attribute state bound globally.
    this.positionBuffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, this.positionBuffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    gl.enableVertexAttribArray(0)
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)

    this.inscriptionTexture = this._createInscriptionTexture()

    gl.useProgram(this.sceneProgram)
    gl.uniform1i(this.sceneUniform('uInscription'), 0)
  }

  _createInscriptionTexture() {
    const gl = this.gl
    const canvas = document.createElement('canvas')
    // Keep the inscription power-of-two so mipmapping also works on WebGL1.
    const maxSize = Math.max(64, Math.min(4096, this.maxTextureSize))
    const width = 2 ** Math.floor(Math.log2(maxSize))
    const height = Math.max(1, Math.floor(width / 4))
    canvas.width = width
    canvas.height = height
    const ctx = canvas.getContext('2d')
    const layoutScale = width / 4096
    ctx.setTransform(layoutScale, 0, 0, layoutScale, 0, 0)
    ctx.clearRect(0, 0, 4096, 1024)

    const drawTracked = (text, y, fontSize, tracking, alpha) => {
      const chars = [...text]
      let resolvedSize = fontSize
      let resolvedTracking = tracking
      const measure = () => {
        ctx.font = `600 ${resolvedSize}px Georgia, "Times New Roman", serif`
        const widths = chars.map((char) => ctx.measureText(char).width)
        const total = widths.reduce((sum, width) => sum + width, 0) + resolvedTracking * (chars.length - 1)
        return { widths, total }
      }
      let { widths, total } = measure()
      const maxWidth = 4096 - 160
      if (total > maxWidth) {
        const factor = maxWidth / total
        resolvedSize *= factor
        resolvedTracking *= factor
        ;({ widths, total } = measure())
      }
      ctx.textBaseline = 'middle'
      ctx.fillStyle = `rgba(35, 23, 12, ${alpha})`
      let x = 4096 / 2 - total / 2
      chars.forEach((char, index) => {
        ctx.fillText(char, x, y)
        x += widths[index] + resolvedTracking
      })
    }

    drawTracked('M·AGRIPPA·L·F·COS·TERTIVM·FECIT', 436, 344, 20, 0.99)
    drawTracked('PANTHEVM·VETVSTATE·CORRVPTVM·RESTITVERVNT', 746, 96, 10, 0.70)

    const texture = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, texture)
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, canvas)
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    if (this.anisotropy) {
      gl.texParameterf(
        gl.TEXTURE_2D,
        this.anisotropy.extension.TEXTURE_MAX_ANISOTROPY_EXT,
        Math.min(8, this.anisotropy.max)
      )
    }
    gl.generateMipmap(gl.TEXTURE_2D)
    gl.bindTexture(gl.TEXTURE_2D, null)
    return texture
  }

  _createTexture(width, height) {
    const gl = this.gl
    const texture = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, texture)
    if (this.hdrFormat) {
      const { internalFormat, format, type } = this.hdrFormat
      gl.texImage2D(gl.TEXTURE_2D, 0, internalFormat, width, height, 0, format, type, null)
    } else {
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null)
    }
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.bindTexture(gl.TEXTURE_2D, null)
    return texture
  }

  _createTarget(width, height) {
    const gl = this.gl
    const texture = this._createTexture(width, height)
    const framebuffer = gl.createFramebuffer()
    gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer)
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0)

    if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) {
      gl.deleteFramebuffer(framebuffer)
      gl.deleteTexture(texture)
      if (this.hdrFormat) {
        // Some drivers advertise half-float render targets but refuse RGBA16F.
        this.hdrFormat = null
        return this._createTarget(width, height)
      }
      throw new Error('Could not create a complete WebGL render target.')
    }

    gl.bindFramebuffer(gl.FRAMEBUFFER, null)
    return { texture, framebuffer, width, height }
  }

  _disposeTargets() {
    if (!this.renderTargets) return
    const gl = this.gl
    for (const target of this.renderTargets.all) {
      gl.deleteFramebuffer(target.framebuffer)
      gl.deleteTexture(target.texture)
    }
    this.renderTargets = null
  }

  _createTargets(width, height) {
    const gl = this.gl
    const scene = this._createTarget(width, height)
    const accumA = this._createTarget(width, height)
    const accumB = this._createTarget(width, height)
    const bloomWidth = Math.max(1, Math.ceil(width / 3))
    const bloomHeight = Math.max(1, Math.ceil(height / 3))
    const bloomA = this._createTarget(bloomWidth, bloomHeight)
    const bloomB = this._createTarget(bloomWidth, bloomHeight)
    gl.bindFramebuffer(gl.FRAMEBUFFER, null)
    this.renderTargets = {
      scene,
      accum: [accumA, accumB],
      bloom: [bloomA, bloomB],
      bloomWidth,
      bloomHeight,
      all: [scene, accumA, accumB, bloomA, bloomB],
    }
    this.accumLatest = 0
  }

  resize() {
    if (this.disposed) return
    const rect = this.canvas.getBoundingClientRect()
    const cssWidth = Math.max(320, Math.floor(rect.width || window.innerWidth))
    const cssHeight = Math.max(240, Math.floor(rect.height || window.innerHeight))
    const dpr = Math.min(window.devicePixelRatio || 1, 1.25)
    let width = Math.max(320, Math.floor(cssWidth * dpr * this.qualityScale))
    let height = Math.max(240, Math.floor(cssHeight * dpr * this.qualityScale))

    const pixelCount = width * height
    if (pixelCount > MAX_PIXELS) {
      const factor = Math.sqrt(MAX_PIXELS / pixelCount)
      width = Math.floor(width * factor)
      height = Math.floor(height * factor)
    }

    // WebGL1 devices can have a much smaller maximum texture size.
    const textureLimit = this.maxTextureSize || 4096
    const oversize = Math.max(width / textureLimit, height / textureLimit, 1)
    if (oversize > 1) {
      width = Math.max(1, Math.floor(width / oversize))
      height = Math.max(1, Math.floor(height / oversize))
    }

    if (width === this.width && height === this.height && this.renderTargets) return

    this.width = width
    this.height = height
    this.canvas.width = width
    this.canvas.height = height
    this.internalPixelRatio = width / cssWidth

    this._disposeTargets()
    this._createTargets(width, height)
    this._markDirty(true)
  }

  _ensureSceneProgram(key) {
    if (this.scenePrograms[key]) return this.scenePrograms[key]
    const source = SCENE_SHADERS[key]
    if (!source) throw new Error(`Unknown scene "${key}".`)
    const program = createProgram(
      this.gl,
      fullscreenVertexSource,
      source,
      this.isWebGL2,
      `${key} scene`
    )
    this.scenePrograms[key] = program
    this.sceneUniforms[key] = makeUniformCache(this.gl, program)
    return program
  }

  setScene(key) {
    if (!SCENE_SHADERS[key] || key === this.sceneKey) return
    const program = this._ensureSceneProgram(key)
    this.sceneKey = key
    this.sceneProgram = program
    this.sceneUniform = this.sceneUniforms[key]
    this._markDirty(true)
  }

  setQuality(key) {
    if (!QUALITY_LEVELS[key] || key === this.qualityKey) return
    this.qualityKey = key
    this.qualityScale = QUALITY_LEVELS[key].scale
    this.width = 0
    this.height = 0
    this.resize()
  }

  setView(view, immediate = true) {
    this.eye = [...view.eye]
    const dx = view.target[0] - view.eye[0]
    const dy = view.target[1] - view.eye[1]
    const dz = view.target[2] - view.eye[2]
    const horizontal = Math.hypot(dx, dz)
    this.yaw = Math.atan2(dx, dz)
    this.pitch = Math.atan2(dy, Math.max(horizontal, 1e-5))
    this.fov = view.fov || 50
    this.isInteriorView = Boolean(view.interior)
    this.keys.clear()
    this.lastTickTime = 0
    this._markDirty(true)
  }

  setSun(value) {
    this._updateSun(value)
    this._markDirty(true)
  }

  setExposure(value) {
    this.exposure = clamp(value, 0.4, 2.5)
    this._markDirty(false)
  }

  _updateSun(value) {
    const t = clamp(value, 0, 1)
    this.sunValue = t

    const elevation = 0.20 + Math.sin(Math.PI * t) * 0.55
    const azimuth = (t - 0.5) * 1.55
    const cosElevation = Math.cos(elevation)
    const direction = normalize([
      Math.sin(azimuth) * cosElevation,
      Math.sin(elevation),
      -Math.cos(azimuth) * cosElevation,
    ])

    const lowSun = 1 - smoothstep(0.28, 0.95, elevation)
    const daylight = smoothstep(0.15, 0.78, elevation)
    const sunBase = mixColor([1.0, 0.67, 0.38], [1.0, 0.95, 0.86], daylight)
    const strength = 2.0 + daylight * 0.72

    const zenith = srgbToLinear(mixColor([0.15, 0.26, 0.43], [0.16, 0.38, 0.63], daylight))
    const horizon = srgbToLinear(mixColor([0.96, 0.68, 0.39], [0.72, 0.82, 0.90], daylight))
    const ground = srgbToLinear([0.16, 0.145, 0.13])

    this.sun = {
      direction,
      color: srgbToLinear(sunBase),
      strength,
      skyZenith: zenith,
      skyHorizon: horizon,
      ground,
      ambient: 0.31 + daylight * 0.12,
      lowSun,
    }

    this.isInteriorView = closestPortal(this.eye)
    this._markDirty(true)
  }

  _markDirty(resetAccumulation = true) {
    if (this.disposed) return
    if (resetAccumulation) {
      this.resetAccum = true
      this.sample = 0
    }
    this.needsRender = true
  }

  _startLoop() {
    const tick = (now) => {
      if (this.disposed) return
      this.raf = requestAnimationFrame(tick)
      if (!this.running || document.hidden) return
      this._advanceMovement(now)
      if (this.needsRender || this.resetAccum || this.sample < MAX_SAMPLES) {
        this.needsRender = false
        this._draw(now)
      }
    }
    this.raf = requestAnimationFrame(tick)
  }

  _advanceMovement(now) {
    const dt = Math.min(0.05, Math.max(0, (now - (this.lastTickTime || now)) * 0.001))
    this.lastTickTime = now
    if (!this.keys.has('w') && !this.keys.has('a') && !this.keys.has('s') && !this.keys.has('d')) {
      return
    }

    let forwardInput = 0
    let strafeInput = 0
    if (this.keys.has('w')) forwardInput += 1
    if (this.keys.has('s')) forwardInput -= 1
    if (this.keys.has('d')) strafeInput += 1
    if (this.keys.has('a')) strafeInput -= 1
    const length = Math.hypot(forwardInput, strafeInput)
    if (length < 1e-4) return
    forwardInput /= length
    strafeInput /= length

    const interior = closestPortal(this.eye)
    const sprint = this.keys.has('shift') ? 2.15 : 1.0
    const step = (interior ? 4.8 : 9.0) * sprint * dt
    const forward = [Math.sin(this.yaw), 0, Math.cos(this.yaw)]
    // Screen-right in this basis, keeping WASD on the ground plane.
    const right = [-Math.cos(this.yaw), 0, Math.sin(this.yaw)]
    this.eye = [
      this.eye[0] + (forward[0] * forwardInput + right[0] * strafeInput) * step,
      this.eye[1] + (forward[1] * forwardInput + right[1] * strafeInput) * step,
      this.eye[2] + (forward[2] * forwardInput + right[2] * strafeInput) * step,
    ]
    this.eye[1] = Math.max(this.eye[1], 0.18)
    this._markDirty(true)
  }

  _cameraBasis() {
    const cosPitch = Math.cos(this.pitch)
    const forward = normalize([
      Math.sin(this.yaw) * cosPitch,
      Math.sin(this.pitch),
      Math.cos(this.yaw) * cosPitch,
    ])
    let right = cross(forward, WORLD_UP)
    if (Math.hypot(right[0], right[1], right[2]) < 1e-4) {
      right = [1, 0, 0]
    }
    right = normalize(right)
    const up = normalize(cross(right, forward))
    return { forward, right, up }
  }

  _moveAlongView(amount) {
    if (Math.abs(amount) < 1e-4) return
    const { forward } = this._cameraBasis()
    this.eye = [
      this.eye[0] + forward[0] * amount,
      this.eye[1] + forward[1] * amount,
      this.eye[2] + forward[2] * amount,
    ]
    this.eye[1] = Math.max(this.eye[1], 0.18)
    this._markDirty(true)
    this._notifyCameraBreak()
  }

  _isInteriorView() {
    if (this.sceneKey === 'parthenon') {
      const [x, y, z] = this.eye
      return Math.abs(x) < 6 && z < -18 && z > -40 && y < 8
    }
    return closestPortal(this.eye)
  }

  _draw(now) {
    if (!this.renderTargets) return
    const gl = this.gl
    const reset = this.resetAccum
    if (reset) this.sample = 0

    const sampleIndex = this.sample
    const jitterX = sampleIndex === 0 ? 0 : halton(sampleIndex + 1, 2) - 0.5
    const jitterY = sampleIndex === 0 ? 0 : halton(sampleIndex + 1, 3) - 0.5

    const { forward, right, up } = this._cameraBasis()
    const aspect = this.width / Math.max(this.height, 1)
    const narrowScreenFov = Math.min(2.2, Math.max(1.0, 1.35 / Math.max(aspect, 0.3)))
    const tanHalfFov = Math.tan((this.fov * Math.PI) / 360) * narrowScreenFov
    const sun = this.sun || this._updateSun(this.sunValue) || this.sun

    gl.disable(gl.BLEND)
    gl.disable(gl.DEPTH_TEST)
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.renderTargets.scene.framebuffer)
    gl.viewport(0, 0, this.width, this.height)
    gl.useProgram(this.sceneProgram)
    gl.activeTexture(gl.TEXTURE0)
    gl.bindTexture(gl.TEXTURE_2D, this.inscriptionTexture)
    gl.uniform1i(this.sceneUniform('uInscription'), 0)

    gl.uniform2f(this.sceneUniform('uResolution'), this.width, this.height)
    gl.uniform2f(this.sceneUniform('uJitter'), jitterX, jitterY)
    gl.uniform3fv(this.sceneUniform('uCameraPos'), this.eye)
    gl.uniform3fv(this.sceneUniform('uCameraRight'), right)
    gl.uniform3fv(this.sceneUniform('uCameraUp'), up)
    gl.uniform3fv(this.sceneUniform('uCameraForward'), forward)
    gl.uniform1f(this.sceneUniform('uTanHalfFov'), tanHalfFov)
    gl.uniform3fv(this.sceneUniform('uSunDir'), sun.direction)
    gl.uniform3fv(this.sceneUniform('uSunColor'), sun.color)
    gl.uniform3fv(this.sceneUniform('uSkyZenith'), sun.skyZenith)
    gl.uniform3fv(this.sceneUniform('uSkyHorizon'), sun.skyHorizon)
    gl.uniform3fv(this.sceneUniform('uGroundColor'), sun.ground)
    gl.uniform1f(this.sceneUniform('uSunStrength'), sun.strength)
    gl.uniform1f(this.sceneUniform('uAmbientStrength'), sun.ambient)
    gl.drawArrays(gl.TRIANGLES, 0, 3)

    // Accumulate into the ping-pong history buffer.
    const previous = this.renderTargets.accum[this.accumLatest]
    const destinationIndex = 1 - this.accumLatest
    const destination = this.renderTargets.accum[destinationIndex]
    gl.bindFramebuffer(gl.FRAMEBUFFER, destination.framebuffer)
    gl.viewport(0, 0, this.width, this.height)
    gl.useProgram(this.accumulateProgram)
    gl.activeTexture(gl.TEXTURE0)
    gl.bindTexture(gl.TEXTURE_2D, this.renderTargets.scene.texture)
    gl.activeTexture(gl.TEXTURE1)
    gl.bindTexture(gl.TEXTURE_2D, previous.texture)
    gl.uniform1i(this.accumulateUniform('uScene'), 0)
    gl.uniform1i(this.accumulateUniform('uPrevious'), 1)
    gl.uniform1f(this.accumulateUniform('uWeight'), reset ? 1.0 : 1.0 / (this.sample + 1))
    gl.drawArrays(gl.TRIANGLES, 0, 3)

    this.accumLatest = destinationIndex
    const latest = this.renderTargets.accum[this.accumLatest]

    // A soft, thresholded bloom keeps the oculus and sunbeam luminous.
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.renderTargets.bloom[0].framebuffer)
    gl.viewport(0, 0, this.renderTargets.bloomWidth, this.renderTargets.bloomHeight)
    gl.useProgram(this.brightProgram)
    gl.activeTexture(gl.TEXTURE0)
    gl.bindTexture(gl.TEXTURE_2D, latest.texture)
    gl.uniform1i(this.brightUniform('uSource'), 0)
    gl.uniform2f(this.brightUniform('uTexel'), 1 / this.width, 1 / this.height)
    gl.uniform1f(this.brightUniform('uThreshold'), 2.15)
    gl.drawArrays(gl.TRIANGLES, 0, 3)

    gl.bindFramebuffer(gl.FRAMEBUFFER, this.renderTargets.bloom[1].framebuffer)
    gl.viewport(0, 0, this.renderTargets.bloomWidth, this.renderTargets.bloomHeight)
    gl.useProgram(this.bloomProgram)
    gl.activeTexture(gl.TEXTURE0)
    gl.bindTexture(gl.TEXTURE_2D, this.renderTargets.bloom[0].texture)
    gl.uniform1i(this.bloomUniform('uSource'), 0)
    gl.uniform2f(this.bloomUniform('uTexel'), 1 / this.renderTargets.bloomWidth, 1 / this.renderTargets.bloomHeight)
    gl.uniform2f(this.bloomUniform('uDirection'), 1, 0)
    gl.drawArrays(gl.TRIANGLES, 0, 3)

    gl.bindFramebuffer(gl.FRAMEBUFFER, this.renderTargets.bloom[0].framebuffer)
    gl.viewport(0, 0, this.renderTargets.bloomWidth, this.renderTargets.bloomHeight)
    gl.activeTexture(gl.TEXTURE0)
    gl.bindTexture(gl.TEXTURE_2D, this.renderTargets.bloom[1].texture)
    gl.uniform2f(this.bloomUniform('uDirection'), 0, 1)
    gl.drawArrays(gl.TRIANGLES, 0, 3)

    // Final tone-mapped composition.
    gl.bindFramebuffer(gl.FRAMEBUFFER, null)
    gl.viewport(0, 0, this.width, this.height)
    gl.useProgram(this.postProgram)
    gl.activeTexture(gl.TEXTURE0)
    gl.bindTexture(gl.TEXTURE_2D, latest.texture)
    gl.activeTexture(gl.TEXTURE1)
    gl.bindTexture(gl.TEXTURE_2D, this.renderTargets.bloom[0].texture)
    gl.uniform1i(this.postUniform('uScene'), 0)
    gl.uniform1i(this.postUniform('uBloom'), 1)
    gl.uniform2f(this.postUniform('uResolution'), this.width, this.height)
    gl.uniform2f(this.postUniform('uSceneTexel'), 1 / this.width, 1 / this.height)
    gl.uniform1f(this.postUniform('uExposure'), this.exposure * (this._isInteriorView() ? 1.16 : 0.86))
    gl.uniform1f(this.postUniform('uBloomStrength'), 0.22)
    gl.uniform1f(this.postUniform('uTime'), now * 0.001)
    gl.uniform1f(this.postUniform('uInside'), this._isInteriorView() ? 1 : 0)
    gl.uniform1f(this.postUniform('uLetterbox'), 0)
    gl.drawArrays(gl.TRIANGLES, 0, 3)

    this.resetAccum = false
    this.sample = reset ? 1 : this.sample + 1
    this.lastFrameTime = now

    if (!this.readyNotified) {
      this.readyNotified = true
      this.options.onReady?.()
    }
  }

  _bindEvents() {
    this.onPointerDown = this._onPointerDown.bind(this)
    this.onPointerMove = this._onPointerMove.bind(this)
    this.onPointerUp = this._onPointerUp.bind(this)
    this.onWheel = this._onWheel.bind(this)
    this.onKeyDown = this._onKeyDown.bind(this)
    this.onKeyUp = this._onKeyUp.bind(this)
    this.onWindowBlur = () => this.keys.clear()
    this.onContextMenu = (event) => event.preventDefault()
    this.onVisibility = () => {
      if (document.hidden) this.keys.clear()
      else this._markDirty(false)
    }
    this.onResize = () => this.resize()

    this.canvas.addEventListener('pointerdown', this.onPointerDown)
    this.canvas.addEventListener('pointermove', this.onPointerMove)
    this.canvas.addEventListener('pointerup', this.onPointerUp)
    this.canvas.addEventListener('pointercancel', this.onPointerUp)
    this.canvas.addEventListener('wheel', this.onWheel, { passive: false })
    this.canvas.addEventListener('contextmenu', this.onContextMenu)
    document.addEventListener('visibilitychange', this.onVisibility)
    window.addEventListener('keydown', this.onKeyDown)
    window.addEventListener('keyup', this.onKeyUp)
    window.addEventListener('blur', this.onWindowBlur)

    if ('ResizeObserver' in window) {
      this.resizeObserver = new ResizeObserver(() => this.resize())
      this.resizeObserver.observe(this.canvas)
    } else {
      window.addEventListener('resize', this.onResize)
    }
    this.canvas.style.touchAction = 'none'
    this.canvas.style.cursor = 'grab'
  }

  _notifyCameraBreak() {
    this.options.onCameraBreak?.()
  }

  _pointerPair() {
    return [...this.pointers.values()]
  }

  _isTypingTarget(target) {
    if (!(target instanceof HTMLElement)) return false
    if (target.isContentEditable) return true
    const tag = target.tagName
    if (tag === 'TEXTAREA' || tag === 'SELECT') return true
    if (tag !== 'INPUT') return false
    const type = target.type
    return !['range', 'checkbox', 'radio', 'button', 'submit', 'reset', 'color', 'file'].includes(type)
  }

  _onKeyDown(event) {
    if (event.metaKey || event.ctrlKey || event.altKey || this._isTypingTarget(event.target)) return
    const key = event.key.toLowerCase()
    if (!['w', 'a', 's', 'd', 'shift'].includes(key)) return
    if (key !== 'shift') event.preventDefault()
    if (!this.keys.has(key)) {
      this.keys.add(key)
      if (key !== 'shift') this._notifyCameraBreak()
    }
  }

  _onKeyUp(event) {
    this.keys.delete(event.key.toLowerCase())
  }

  _onPointerDown(event) {
    if (event.button !== 0 && event.button !== 2) return
    event.preventDefault()
    try {
      this.canvas.setPointerCapture(event.pointerId)
    } catch {
      // ignore
    }
    this.pointers.set(event.pointerId, { x: event.clientX, y: event.clientY })
    this.pointerMoved = false

    if (this.pointers.size === 2) {
      const [a, b] = this._pointerPair()
      this.pinchDistance = Math.hypot(a.x - b.x, a.y - b.y)
      this.dragging = false
      this.activePointer = null
      this.options.onCameraBreak?.()
      return
    }

    if (this.pointers.size === 1) {
      this.activePointer = event.pointerId
      this.dragging = true
      this.pinchDistance = 0
      this.lastPointer = { x: event.clientX, y: event.clientY }
      this.canvas.style.cursor = 'grabbing'
    }
  }

  _onPointerMove(event) {
    if (this.pointers.has(event.pointerId)) {
      this.pointers.set(event.pointerId, { x: event.clientX, y: event.clientY })
    }

    if (this.pointers.size >= 2) {
      const [a, b] = this._pointerPair()
      const distance = Math.hypot(a.x - b.x, a.y - b.y)
      if (this.pinchDistance > 0 && distance > 1) {
        // Fingers apart: move forward. Fingers together: move back.
        const amount = (distance - this.pinchDistance) * 0.075
        this._moveAlongView(amount)
      }
      this.pinchDistance = distance
      return
    }

    if (!this.dragging || event.pointerId !== this.activePointer) return
    const dx = event.clientX - this.lastPointer.x
    const dy = event.clientY - this.lastPointer.y
    this.lastPointer = { x: event.clientX, y: event.clientY }
    if (dx === 0 && dy === 0) return

    if (!this.pointerMoved) {
      this.pointerMoved = true
      this._notifyCameraBreak()
    }

    const lookSpeed = 0.0042
    this.yaw -= dx * lookSpeed
    this.pitch = clamp(this.pitch - dy * lookSpeed, -1.45, 1.45)
    this._markDirty(true)
  }

  _onPointerUp(event) {
    if (!this.pointers.has(event.pointerId)) return
    this.pointers.delete(event.pointerId)
    try {
      this.canvas.releasePointerCapture(event.pointerId)
    } catch {
      // no-op
    }

    if (this.pointers.size === 1) {
      const [remainingId] = [...this.pointers.keys()]
      const remaining = this.pointers.get(remainingId)
      this.activePointer = remainingId
      this.dragging = true
      this.lastPointer = { x: remaining.x, y: remaining.y }
      this.pinchDistance = 0
      this.pointerMoved = false
    } else if (this.pointers.size === 0) {
      this.dragging = false
      this.activePointer = null
      this.pinchDistance = 0
      this.canvas.style.cursor = 'grab'
      this._markDirty(false)
    }
  }

  _onWheel(event) {
    event.preventDefault()
    const rawDelta = event.deltaMode === 1
      ? event.deltaY * 33
      : event.deltaMode === 2
        ? event.deltaY * 400
        : event.deltaY
    const amount = -clamp(rawDelta, -180, 180) * 0.02
    this._moveAlongView(amount)
  }

  dispose() {
    if (this.disposed) return
    this.disposed = true
    cancelAnimationFrame(this.raf)
    if (this.resizeObserver) this.resizeObserver.disconnect()
    else window.removeEventListener('resize', this.onResize)
    this.canvas.removeEventListener('pointerdown', this.onPointerDown)
    this.canvas.removeEventListener('pointermove', this.onPointerMove)
    this.canvas.removeEventListener('pointerup', this.onPointerUp)
    this.canvas.removeEventListener('pointercancel', this.onPointerUp)
    this.canvas.removeEventListener('wheel', this.onWheel)
    this.canvas.removeEventListener('contextmenu', this.onContextMenu)
    document.removeEventListener('visibilitychange', this.onVisibility)
    window.removeEventListener('keydown', this.onKeyDown)
    window.removeEventListener('keyup', this.onKeyUp)
    window.removeEventListener('blur', this.onWindowBlur)
    this._disposeTargets()
    const gl = this.gl
    gl.deleteTexture(this.inscriptionTexture)
    for (const program of Object.values(this.scenePrograms || {})) gl.deleteProgram(program)
    gl.deleteProgram(this.accumulateProgram)
    gl.deleteProgram(this.brightProgram)
    gl.deleteProgram(this.bloomProgram)
    gl.deleteProgram(this.postProgram)
    gl.deleteBuffer(this.positionBuffer)
  }
}
