import { createApp } from 'vue'
// KUMBH SANS, ALL AXES
import '@fontsource-variable/kumbh-sans/full.css'
import './style.css'
import App from './App.vue'
import Squigle from './components/Squigle.vue'
import { trackActiveSection } from './navState.js'
import { loadP5, whenSketchesReady } from './sketches.js'

//GROUP: GLOBALS
// LONGEST WAIT FOR LOADER
const MAX_WAIT = 8000
let loaderApp = null

//GROUP: LOADER
// MOUNTS SQUIGLE IN LOADER
function mountLoaderSquigle() {
  const slot = document.querySelector('.loader__squigle')
  if (!slot) return
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  loaderApp = createApp(Squigle, {
    clusterRange: 0.35,
    radius: 0,
    lazy: false,
    lineWidth: 1,
    frameRate: reduced ? 1 : 10,
  })
  loaderApp.mount(slot)
}

// RESOLVES ON PAGE LOAD
function waitForPage() {
  if (document.readyState === 'complete') return Promise.resolve()
  return new Promise(waitForLoadEvent)
}

// LISTENS FOR LOAD EVENT
function waitForLoadEvent(resolve) {
  window.addEventListener('load', resolve, { once: true })
}

// RESOLVES AFTER DELAY
function waitFor(ms) {
  return new Promise(resolveAfter.bind(null, ms))
}

// STARTS TIMER
function resolveAfter(ms, resolve) {
  setTimeout(resolve, ms)
}

// WAITS FOR ALL ASSETS
function waitForAssets() {
  return Promise.all([waitForPage(), document.fonts.ready, loadP5(), whenSketchesReady()])
}

// FADES OUT LOADER
function hideLoader() {
  const loader = document.querySelector('.loader')
  document.body.classList.remove('is-loading')
  if (!loader) return
  loader.classList.add('loader--done')
  loader.addEventListener('transitionend', removeLoader, { once: true })
}

// REMOVES LOADER NODE
function removeLoader(event) {
  loaderApp?.unmount()
  loaderApp = null
  event.currentTarget.remove()
}

//GROUP: START
mountLoaderSquigle()
createApp(App).mount('#app')
trackActiveSection()
Promise.race([waitForAssets(), waitFor(MAX_WAIT)]).then(hideLoader)
