import { ref } from 'vue'
import { NAV_LIST } from './data/lists.js'

//GROUP: GLOBALS
// HOW FAR DOWN A SECTION COUNTS AS CURRENT
const READ_LINE = 0.4
let isQueued = false

//GROUP: REFS
export const activeHref = ref('')

//GROUP: FUNCTIONS
// FINDS CURRENT SECTION
function updateActive() {
  isQueued = false
  const line = window.innerHeight * READ_LINE
  const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
  let current = ''
  for (const link of NAV_LIST) {
    const target = document.querySelector(link.href)
    if (!target) continue
    if (atBottom || target.getBoundingClientRect().top <= line) current = link.href
  }
  activeHref.value = current
}

// ONE CHECK PER FRAME
function queueUpdate() {
  if (isQueued) return
  isQueued = true
  requestAnimationFrame(updateActive)
}

// STARTS SCROLL TRACKING
export function trackActiveSection() {
  window.addEventListener('scroll', queueUpdate, { passive: true })
  window.addEventListener('resize', queueUpdate)
  queueUpdate()
}
