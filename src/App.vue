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
import { onMounted, onBeforeUnmount } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

//GROUP: GLOBALS
let context = null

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

// TIES REVEAL TO SCROLL
function revealOnScroll(item) {
  gsap.from(item, {
    autoAlpha: 0,
    y: '3rem',
    ease: 'power1.out',
    scrollTrigger: {
      trigger: item,
      start: 'top 95%',
      end: 'top 40%',
      // FOLLOWS SCROLL, SMOOTHED 1S
      scrub: 1,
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

//GROUP: LIFECYCLE
// STARTS REVEAL
function mountReveal() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  context = gsap.context(setupReveal)
}

// STOPS REVEAL
function unmountReveal() {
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
</template>

<style scoped></style>
