<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, shallowRef } from 'vue'
import { SCENES, SCENE_LIST } from './data/scenes'
import { PantheonRenderer, QUALITY_LEVELS } from './renderer/PantheonRenderer'

const params = new URLSearchParams(window.location.search)
const requestedScene = params.get('scene')
const hasRequestedScene = Boolean(requestedScene && SCENES[requestedScene])
const initialSceneId = hasRequestedScene ? requestedScene : 'pantheon'
const initialScene = SCENES[initialSceneId]
const requestedView = params.get('view')
const initialView = requestedView && initialScene.views.some((view) => view.id === requestedView)
  ? requestedView
  : initialScene.defaultView
const requestedSun = Number.parseFloat(params.get('sun') ?? '')
const initialSun = Number.isFinite(requestedSun) ? Math.min(1, Math.max(0, requestedSun)) : 0.34

const canvas = ref(null)
const renderer = shallowRef(null)
const home = ref(!hasRequestedScene)
const ready = ref(false)
const loading = ref(!home.value)
const error = ref('')
const activeScene = ref(initialSceneId)
const activeView = ref(initialView)
const freeView = ref(false)
const infoOpen = ref(false)
const qualityOpen = ref(false)
const quality = ref('balanced')
const sunValue = ref(initialSun)
const uiHidden = ref(false)
const wiping = ref(false)
const hintVisible = ref(true)

let readyTimer = null
let hintTimer = null
let wipeTimerA = null
let wipeTimerB = null
let startedAt = 0

const sceneMeta = computed(() => SCENES[activeScene.value])
const views = computed(() => sceneMeta.value.views)
const viewById = computed(() => Object.fromEntries(views.value.map((view) => [view.id, view])))
const currentView = computed(() => (activeView.value ? viewById.value[activeView.value] : null))
const sceneInfo = computed(() => sceneMeta.value.info)
const loadingEyebrow = computed(() => {
  if (sceneMeta.value.loadingEyebrow) return sceneMeta.value.loadingEyebrow
  return activeScene.value === 'parthenon' ? 'ATHENS · 447 BC' : 'ROMA · AD CXXVI'
})
const loadingLine = computed(() => {
  if (sceneMeta.value.loadingLine) return sceneMeta.value.loadingLine
  return activeScene.value === 'parthenon' ? 'Composing the Doric order' : 'Composing the coffered vault'
})
const canvasLabel = computed(() => sceneMeta.value.ariaLabel || `Real-time ray-marched model of the ${sceneMeta.value.name}`)
const locationLabel = computed(() => {
  if (!currentView.value) return 'FREE VIEW'
  return currentView.value.interior ? 'INTERIOR' : 'EXTERIOR'
})
const locationDetail = computed(() => {
  if (!currentView.value) return 'A free camera'
  return currentView.value.detail
})
const sunLabel = computed(() => {
  if (sunValue.value < 0.30) return 'Morning'
  if (sunValue.value > 0.70) return 'Evening'
  return 'Noon'
})
const qualityLabel = computed(() => QUALITY_LEVELS[quality.value]?.label || 'Balanced')

const prefersReducedMotion = typeof window !== 'undefined' && window.matchMedia
  ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
  : false

function syncUrl(sceneId, viewId) {
  const url = new URL(window.location.href)
  if (sceneId && SCENES[sceneId]) {
    url.searchParams.set('scene', sceneId)
    if (viewId) url.searchParams.set('view', viewId)
    else url.searchParams.delete('view')
  } else {
    url.searchParams.delete('scene')
    url.searchParams.delete('view')
  }
  window.history.replaceState(null, '', url)
}

function startHintTimer() {
  window.clearTimeout(hintTimer)
  hintVisible.value = true
  hintTimer = window.setTimeout(() => {
    hintVisible.value = false
  }, 9000)
}

function notifyReady() {
  const minimum = prefersReducedMotion ? 80 : 650
  const remaining = Math.max(0, minimum - (performance.now() - startedAt))
  readyTimer = window.setTimeout(() => {
    ready.value = true
    loading.value = false
  }, remaining)
}

function handleCameraBreak() {
  if (activeView.value) {
    activeView.value = null
    freeView.value = true
    hintVisible.value = false
    syncUrl(activeScene.value, null)
  }
}

function handleContextLost() {
  ready.value = false
  loading.value = true
  wiping.value = false
  error.value = ''
  startedAt = performance.now()
}

function handleRenderError(caught) {
  error.value = caught instanceof Error ? caught.message : String(caught)
  loading.value = false
  ready.value = false
}

async function startRenderer(sceneId, viewId) {
  if (!canvas.value) return
  try {
    const instance = new PantheonRenderer(canvas.value, {
      onReady: notifyReady,
      onCameraBreak: handleCameraBreak,
      onContextLost: handleContextLost,
      onError: handleRenderError,
    })
    renderer.value = instance
    const loaded = await instance.setScene(sceneId)
    if (!loaded || renderer.value !== instance) return
    instance.setView(viewById.value[viewId] || views.value[0], true)
    instance.setSun(sunValue.value)
    instance.setQuality(quality.value)
  } catch (caught) {
    error.value = caught instanceof Error ? caught.message : String(caught)
    loading.value = false
  }
}

async function enterScene(id) {
  const next = SCENES[id]
  if (!next) return
  const view = next.views.find((entry) => entry.id === next.defaultView) || next.views[0]
  window.clearTimeout(readyTimer)
  window.clearTimeout(wipeTimerA)
  window.clearTimeout(wipeTimerB)
  wiping.value = false
  activeScene.value = id
  activeView.value = view.id
  freeView.value = false
  infoOpen.value = false
  qualityOpen.value = false
  uiHidden.value = false
  error.value = ''
  ready.value = false
  loading.value = true
  startedAt = performance.now()
  document.title = `${next.name} — An SDF Study`
  syncUrl(id, view.id)
  startHintTimer()

  if (!home.value && renderer.value) {
    const instance = renderer.value
    try {
      ready.value = false
      loading.value = true
      startedAt = performance.now()
      const loaded = await instance.setScene(id)
      if (!loaded || renderer.value !== instance) return
      instance.setView(view, true)
    } catch (caught) {
      error.value = caught instanceof Error ? caught.message : String(caught)
      loading.value = false
    }
    return
  }

  home.value = false
  await nextTick()
  // Let the loading screen paint before the large shader compiles.
  await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
  await startRenderer(id, view.id)
}

function goHome() {
  window.clearTimeout(readyTimer)
  window.clearTimeout(hintTimer)
  window.clearTimeout(wipeTimerA)
  window.clearTimeout(wipeTimerB)
  renderer.value?.dispose()
  renderer.value = null
  ready.value = false
  loading.value = false
  error.value = ''
  wiping.value = false
  infoOpen.value = false
  qualityOpen.value = false
  uiHidden.value = false
  home.value = true
  document.title = 'SDF Studies — Monuments in Light'
  syncUrl(null, null)
}

onMounted(async () => {
  startedAt = performance.now()
  if (home.value) {
    document.title = 'SDF Studies — Monuments in Light'
    return
  }
  document.title = `${sceneMeta.value.name} — An SDF Study`
  startHintTimer()
  await nextTick()
  await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
  await startRenderer(activeScene.value, activeView.value)
})

onBeforeUnmount(() => {
  window.clearTimeout(readyTimer)
  window.clearTimeout(hintTimer)
  window.clearTimeout(wipeTimerA)
  window.clearTimeout(wipeTimerB)
  renderer.value?.dispose()
})

function selectScene(id) {
  if (wiping.value || loading.value || !renderer.value || id === activeScene.value || !SCENES[id]) return
  const next = SCENES[id]
  wiping.value = true
  infoOpen.value = false
  qualityOpen.value = false
  wipeTimerA = window.setTimeout(async () => {
    const instance = renderer.value
    if (!instance) {
      wiping.value = false
      return
    }
    activeScene.value = id
    document.title = `${next.name} — An SDF Study`
    const view = next.views.find((entry) => entry.id === next.defaultView) || next.views[0]
    activeView.value = view.id
    ready.value = false
    loading.value = true
    wiping.value = false
    startedAt = performance.now()
    // Let the static loading screen paint before the driver starts compiling;
    // otherwise that first paint can block behind the shader compile and trip
    // the GPU watchdog.
    await nextTick()
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
    if (!renderer.value || renderer.value !== instance) return
    try {
      const loaded = await instance.setScene(id)
      if (!loaded || renderer.value !== instance) return
      instance.setView(view, true)
      syncUrl(id, view.id)
      startHintTimer()
      freeView.value = false
    } catch (caught) {
      error.value = caught instanceof Error ? caught.message : String(caught)
      loading.value = false
    }
  }, 210)
}

function selectView(id) {
  if (wiping.value || loading.value || !renderer.value) return
  const view = viewById.value[id]
  if (!view) return
  if (activeView.value === id) {
    // Re-select the active view to gently return after free camera movement.
    wiping.value = true
    wipeTimerA = window.setTimeout(() => {
      renderer.value.setView(view, true)
      wiping.value = false
    }, 180)
    return
  }

  wiping.value = true
  infoOpen.value = false
  qualityOpen.value = false
  wipeTimerA = window.setTimeout(() => {
    renderer.value.setView(view, true)
    activeView.value = id
    freeView.value = false
    syncUrl(activeScene.value, id)
    wipeTimerB = window.setTimeout(() => {
      wiping.value = false
    }, 120)
  }, 210)
}

function updateSun(event) {
  const value = Number(event.target.value)
  sunValue.value = value
  renderer.value?.setSun(value)
}

function chooseQuality(key) {
  if (!QUALITY_LEVELS[key]) return
  quality.value = key
  qualityOpen.value = false
  renderer.value?.setQuality(key)
}

function toggleInfo() {
  infoOpen.value = !infoOpen.value
  qualityOpen.value = false
}

function toggleUi() {
  uiHidden.value = !uiHidden.value
  infoOpen.value = false
  qualityOpen.value = false
}

function onKeydown(event) {
  const target = event.target
  if (target instanceof HTMLElement && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) {
    if (event.key === 'Escape') {
      infoOpen.value = false
      qualityOpen.value = false
    }
    return
  }

  if (event.key >= '1' && event.key <= '8') {
    const view = views.value[Number(event.key) - 1]
    if (view) selectView(view.id)
    return
  }

  if (event.key.toLowerCase() === 'h') {
    toggleUi()
    return
  }

  if (event.key.toLowerCase() === 'i') {
    toggleInfo()
    return
  }

  if (event.key === 'Escape') {
    infoOpen.value = false
    qualityOpen.value = false
  }

  if (event.key.toLowerCase() === 'q') {
    const keys = Object.keys(QUALITY_LEVELS)
    const index = keys.indexOf(quality.value)
    chooseQuality(keys[(index + 1) % keys.length])
  }
}

window.addEventListener('keydown', onKeydown)
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <div v-if="home" class="landing">
    <div class="landing-grain" aria-hidden="true"></div>
    <header class="landing-hero">
      <div class="landing-topline">
        <span class="eyebrow-dot"></span>
        <span>SDF Studies</span>
        <span class="landing-topline-sep">/</span>
        <span>Real-time WebGL2</span>
      </div>
      <h1>Monuments,<br /><em>drawn in light.</em></h1>
      <p class="landing-intro">
        Five reconstructions built from signed distance fields — no meshes, no textures,
        only mathematics, light and atmosphere. Choose a monument to step inside.
      </p>
      <div class="landing-scroll-hint" aria-hidden="true">
        <span class="landing-scroll-rule"></span>
        <span>Scroll to explore</span>
      </div>
    </header>

    <main class="scene-index" aria-label="Monuments">
      <article
        v-for="scene in SCENE_LIST"
        :key="scene.id"
        class="scene-section"
        :style="{ '--accent': scene.accent }"
      >
        <div class="scene-section-number">{{ scene.homeNumber }}</div>
        <div class="scene-section-main">
          <div class="scene-section-meta">
            <span>{{ scene.eyebrow[1] }}</span>
            <span class="scene-meta-dot" aria-hidden="true"></span>
            <span>{{ scene.year }}</span>
          </div>
          <h2>{{ scene.name }}</h2>
          <p>{{ scene.summary }}</p>
          <button class="scene-enter" type="button" @click="enterScene(scene.id)">
            <span>Enter the scene</span>
            <svg viewBox="0 0 18 18" aria-hidden="true">
              <path d="M4 14 14 4M6 4h8v8" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
        </div>
        <div class="scene-section-mark" aria-hidden="true">
          <span class="scene-mark-label">Height</span>
          <span class="scene-mark-value">{{ scene.scaleLabel }}</span>
        </div>
      </article>
    </main>

    <footer class="landing-footer">
      <span>Pantheon · Parthenon · Babel · Pharos · Eiffel</span>
      <span>Ray-marched in WebGL2</span>
    </footer>
  </div>

  <div
    v-else
    class="experience"
    :class="{
      'is-ready': ready,
      'ui-hidden': uiHidden,
      'is-wiping': wiping,
      'is-loading': loading,
    }"
  >
    <canvas ref="canvas" class="canvas" :aria-label="canvasLabel"></canvas>

    <div class="cinematic-falloff" aria-hidden="true"></div>
    <div class="grain" aria-hidden="true"></div>

    <div class="ui" :aria-hidden="uiHidden" :inert="uiHidden ? '' : null">
      <header class="masthead">
        <button class="home-link" type="button" @click="goHome">
          <span aria-hidden="true">←</span>
          <span>All scenes</span>
        </button>
        <div class="eyebrow">
          <span class="eyebrow-dot"></span>
          <span>{{ sceneMeta.eyebrow[0] }}</span>
          <span class="eyebrow-slash">/</span>
          <span>{{ sceneMeta.eyebrow[1] }}</span>
        </div>
        <div class="title-row">
          <h1>{{ sceneMeta.name }}</h1>
          <span class="title-year">{{ sceneMeta.year }}</span>
        </div>
        <div class="masthead-meta">
          <span class="rule"></span>
          <p>{{ sceneMeta.subtitle }}</p>
        </div>

        <div class="scene-tabs" role="tablist" aria-label="Choose a monument">
          <template v-for="(scene, index) in SCENE_LIST" :key="scene.id">
            <span v-if="index > 0" class="scene-tab-separator" aria-hidden="true">/</span>
            <button
              class="scene-tab"
              :class="{ active: activeScene === scene.id }"
              type="button"
              role="tab"
              :aria-selected="activeScene === scene.id"
              @click="selectScene(scene.id)"
            >
              {{ scene.tab || scene.name }}
            </button>
          </template>
        </div>
      </header>

      <div class="top-tools">
        <div class="render-badge">
          <span class="pulse-dot"></span>
          <span>WebGL2</span>
          <span class="badge-divider"></span>
          <span>SDF</span>
        </div>

        <div class="tool-wrap">
          <button
            class="tool-button quality-button"
            type="button"
            :aria-expanded="qualityOpen"
            aria-label="Choose render quality"
            @click="qualityOpen = !qualityOpen; infoOpen = false"
          >
            <span class="tool-caption">Render</span>
            <span>{{ qualityLabel }}</span>
            <svg class="chevron" :class="{ open: qualityOpen }" viewBox="0 0 12 8" aria-hidden="true">
              <path d="M1 1.5 6 6l5-4.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
          <transition name="small-fade">
            <div v-if="qualityOpen" class="quality-menu">
              <button
                v-for="(level, key) in QUALITY_LEVELS"
                :key="key"
                type="button"
                class="quality-option"
                :class="{ active: quality === key }"
                @click="chooseQuality(key)"
              >
                <span>{{ level.label }}</span>
                <span class="quality-dots" aria-hidden="true">
                  <i v-for="n in (key === 'speed' ? 1 : key === 'balanced' ? 2 : 3)" :key="n"></i>
                </span>
              </button>
              <p class="quality-note">Progressive samples refine when still.</p>
            </div>
          </transition>
        </div>

        <button
          class="tool-button icon-button"
          :class="{ active: infoOpen }"
          type="button"
          aria-label="About the model and its dimensions"
          @click="toggleInfo"
        >
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <circle cx="10" cy="10" r="7.2" fill="none" stroke="currentColor" stroke-width="1.3" />
            <circle cx="10" cy="6.4" r="0.9" fill="currentColor" />
            <path d="M10 9.1v5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
          </svg>
        </button>
      </div>

      <aside class="info-drawer" :class="{ open: infoOpen }" aria-label="Model information">
        <div class="info-topline">
          <span>Measured model</span>
          <button class="close-button" type="button" aria-label="Close information" @click="infoOpen = false">
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M2.5 2.5l11 11M13.5 2.5l-11 11" fill="none" stroke="currentColor" stroke-width="1.2" />
            </svg>
          </button>
        </div>
        <h2>{{ sceneInfo.heading[0] }}<br />{{ sceneInfo.heading[1] }}</h2>
        <p class="info-intro">{{ sceneInfo.intro }}</p>

        <div class="dimension-grid">
          <div class="dimension" v-for="dimension in sceneInfo.dimensions" :key="dimension.label">
            <span>{{ dimension.label }}</span>
            <strong>{{ dimension.value }} <em v-if="dimension.unit">{{ dimension.unit }}</em></strong>
          </div>
        </div>

        <ul class="detail-list">
          <li v-for="fact in sceneInfo.facts" :key="fact[0]">
            <span>{{ fact[0] }}</span><span>{{ fact[1] }}</span>
          </li>
        </ul>

        <p class="info-footnote">{{ sceneInfo.footnote }}</p>

        <div class="info-actions">
          <button type="button" class="text-link" @click="infoOpen = false; selectView(sceneInfo.actionView)">
            {{ sceneInfo.actionLabel }}
            <span aria-hidden="true">↗</span>
          </button>
        </div>
      </aside>

      <div class="place-label" aria-live="polite">
        <span class="place-kicker">{{ locationLabel }}</span>
        <span class="place-detail">{{ locationDetail }}</span>
      </div>

      <div class="sun-panel">
        <div class="sun-heading">
          <span class="sun-icon" aria-hidden="true">
            <svg viewBox="0 0 20 20">
              <circle cx="10" cy="10" r="3.1" fill="none" stroke="currentColor" stroke-width="1.2" />
              <path d="M10 1v2.2M10 16.8V19M1 10h2.2M16.8 10H19M3.6 3.6l1.6 1.6M14.8 14.8l1.6 1.6M16.4 3.6l-1.6 1.6M5.2 14.8l-1.6 1.6" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" />
            </svg>
          </span>
          <span class="sun-label">Sunlight</span>
          <span class="sun-value">{{ sunLabel }}</span>
        </div>
        <input
          class="sun-range"
          type="range"
          min="0"
          max="1"
          step="0.001"
          :value="sunValue"
          aria-label="Sunlight angle"
          @input="updateSun"
        />
        <div class="sun-scale" aria-hidden="true">
          <span>MORNING</span>
          <span>NOON</span>
          <span>EVENING</span>
        </div>
      </div>

      <nav class="view-dock" aria-label="Camera views">
        <button
          v-for="view in views"
          :key="view.id"
          type="button"
          class="view-button"
          :class="{ active: activeView === view.id }"
          @click="selectView(view.id)"
        >
          <span class="view-number">{{ view.number }}</span>
          <span class="view-name">{{ view.name }}</span>
          <span class="view-active-line"></span>
        </button>
      </nav>

      <footer class="footer">
        <div class="interaction-hint" :class="{ 'soft-hide': !hintVisible || infoOpen }">
          <span class="mouse-glyph" aria-hidden="true">
            <span></span>
          </span>
          <span>WASD to walk&nbsp;&nbsp;·&nbsp;&nbsp;Drag to look&nbsp;&nbsp;·&nbsp;&nbsp;Scroll or pinch to move</span>
        </div>
        <button class="hide-ui-button" type="button" @click="toggleUi">
          Hide interface <kbd>H</kbd>
        </button>
      </footer>

      <div class="free-view-note" v-if="freeView">
        <span></span>
        Free camera
      </div>
    </div>

    <button v-if="uiHidden" class="ui-restore" type="button" @click="toggleUi">
      Show interface <kbd>H</kbd>
    </button>

    <transition name="veil-fade">
      <div v-if="loading && !error" class="loading-screen">
        <div class="loading-mark">
          <span class="loading-eyebrow">{{ loadingEyebrow }}</span>
          <h1>{{ sceneMeta.name }}</h1>
          <div class="loading-rule"><span></span></div>
          <p>{{ loadingLine }}</p>
        </div>
        <div class="loading-corner loading-corner-left">SDF / {{ sceneMeta.scaleLabel }}</div>
        <div class="loading-corner loading-corner-right">WEBGL2</div>
      </div>
    </transition>

    <div class="wipe" :class="{ active: wiping }" aria-hidden="true"></div>

    <transition name="error-fade">
      <div v-if="error" class="error-screen">
        <div class="error-inner">
          <span class="loading-eyebrow">UNABLE TO RENDER</span>
          <h1>The light did not enter.</h1>
          <p>This model needs WebGL2 and hardware acceleration. Try a current Chrome, Edge, Firefox or Safari build with acceleration enabled.</p>
          <pre>{{ error }}</pre>
        </div>
      </div>
    </transition>
  </div>
</template>
