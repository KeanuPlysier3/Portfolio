import { createApp } from 'vue'
// KUMBH SANS, ALL AXES
import '@fontsource-variable/kumbh-sans/full.css'
import './style.css'
import App from './App.vue'
import { trackActiveSection } from './navState.js'

//GROUP: LOADER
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
  event.currentTarget.remove()
}

createApp(App).mount('#app')
trackActiveSection()

if (document.readyState === 'complete') hideLoader()
else window.addEventListener('load', hideLoader, { once: true })
