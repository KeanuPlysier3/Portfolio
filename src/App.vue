<script setup>
import Hero from './components/Hero.vue'
import Cursor from './components/Cursor.vue'
import AboutMe from './components/AboutMe.vue'
import Skills from './components/skills.vue'
import MyProjectsTransition from './components/MyProjectsTransition.vue'
import Development from './components/Development.vue'
import SmallProjects from './components/SmallProjects.vue'
import Motion from './components/Motion.vue'
import Design from './components/Design.vue'
import Contact from './components/Contact.vue'
import { onMounted, onBeforeUnmount, watch, nextTick } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { isPhone } from './breakpoints.js'

gsap.registerPlugin(ScrollTrigger)

//GROUP: GLOBALS
let context = null
let resizeWatcher = null
let refreshCall = null

//GROUP: WATCHERS
// LAYOUT SWAP BRINGS NEW ELEMENTS
watch(isPhone, rebuildReveal)

//GROUP: REVEAL
// FADES HERO IN ON LOAD
function revealIntro(items) {
  gsap.from(items, {
    autoAlpha: 0,
    y: '3rem',
    duration: 1.2,
    ease: 'power3.out',
    stagger: 0.08,
  })
}

// FADES IN ONCE ON ENTRY
function revealOnScroll(item) {
  gsap.from(item, {
    autoAlpha: 0,
    y: '3rem',
    duration: 0.9,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: item,
      start: 'top 92%',
      once: true,
    },
  })
}

// SPLITS HERO FROM REST
function setupReveal() {
  const intro = []
  for (const item of document.querySelectorAll('[data-reveal]')) {
    if (item.closest('.hero')) intro.push(item)
    else revealOnScroll(item)
  }
  revealIntro(intro)
}

// SCROLL REVEALS ONLY, NO INTRO REPLAY
function setupScrollReveal() {
  for (const item of document.querySelectorAll('[data-reveal]')) {
    if (!item.closest('.hero')) revealOnScroll(item)
  }
}

// WAITS FOR THE NEW LAYOUT, THEN RESTARTS
async function rebuildReveal() {
  if (!context) return
  context.revert()
  await nextTick()
  context = gsap.context(setupScrollReveal)
  ScrollTrigger.refresh()
}

//GROUP: REFRESH
// REMEASURES TRIGGERS
function refreshTriggers() {
  ScrollTrigger.refresh()
}

// DEBOUNCES REFRESH
function scheduleRefresh() {
  refreshCall?.kill()
  refreshCall = gsap.delayedCall(0.2, refreshTriggers)
}

//GROUP: LIFECYCLE
// STARTS REVEAL
function mountReveal() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  context = gsap.context(setupReveal)
  resizeWatcher = new ResizeObserver(scheduleRefresh)
  resizeWatcher.observe(document.body)
}

// STOPS REVEAL
function unmountReveal() {
  resizeWatcher?.disconnect()
  refreshCall?.kill()
  context?.revert()
  context = null
}

onMounted(mountReveal)
onBeforeUnmount(unmountReveal)
</script>

<template>
  <Cursor />

  <header>
    <Hero />
  </header>

  <main>
    <AboutMe />
    <Skills />
    <MyProjectsTransition />
    <Development />
    <SmallProjects />
    <Motion />
    <Design />
  </main>

  <footer>
    <Contact />
  </footer>
</template>

<style scoped></style>
