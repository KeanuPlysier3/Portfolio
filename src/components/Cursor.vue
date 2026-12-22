<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { gsap } from 'gsap'

//GROUP: PROPS
const props = defineProps({
  // SECONDS TO CATCH UP
  follow: { type: Number, default: 0.15 },
  // SCALE OVER LINKS
  hoverScale: { type: Number, default: 3 },
})

//GROUP: GLOBALS
const INTERACTIVE = 'a, button, [role="button"], input, label, select, textarea, img'
let moveX = null
let moveY = null

//GROUP: REFS
const cursor = ref(null)
const isHovering = ref(false)
const isVisible = ref(false)

//GROUP: POINTER
function onMove(e) {
  isVisible.value = true
  moveX(e.clientX)
  moveY(e.clientY)
  isHovering.value = Boolean(e.target.closest(INTERACTIVE))
}

// HIDES CURSOR
function onLeave() {
  isVisible.value = false
}

//GROUP: LIFECYCLE
// STARTS CURSOR
function mountCursor() {
  if (!window.matchMedia('(pointer: fine)').matches) return
  moveX = gsap.quickTo(cursor.value, 'x', { duration: props.follow, ease: 'power3.out' })
  moveY = gsap.quickTo(cursor.value, 'y', { duration: props.follow, ease: 'power3.out' })
  window.addEventListener('pointermove', onMove)
  document.documentElement.addEventListener('pointerleave', onLeave)
  document.documentElement.classList.add('page--custom-cursor')
}

// STOPS CURSOR
function unmountCursor() {
  window.removeEventListener('pointermove', onMove)
  document.documentElement.removeEventListener('pointerleave', onLeave)
  document.documentElement.classList.remove('page--custom-cursor')
}

onMounted(mountCursor)
onBeforeUnmount(unmountCursor)
</script>

<template>
  <div
    ref="cursor"
    class="cursor"
    :class="{ 'cursor--hover': isHovering, 'cursor--visible': isVisible }"
    :style="{ '--hover-scale': props.hoverScale }"
    aria-hidden="true"
  >
    <span class="cursor__dot"></span>
  </div>
</template>

<style scoped>
.cursor {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 1000;
  opacity: 0;
  pointer-events: none;
  mix-blend-mode: difference;
  transition: opacity 0.2s ease;
}

.cursor--visible {
  opacity: 1;
}

/* SQUARE LIKE THE NAV MARKER */
.cursor__dot {
  display: block;
  width: 0.625rem;
  height: 0.625rem;
  translate: -50% -50%;
  /* FIXED LIGHT, DIFFERENCE INVERTS IT */
  background: var(--color-on-footer);
  transition: scale 0.3s ease;
}

.cursor--hover .cursor__dot {
  scale: var(--hover-scale);
}

@media (prefers-reduced-motion: reduce) {
  .cursor__dot {
    transition: none;
  }
}
</style>

<style>
/* HIDES NATIVE CURSOR */
.page--custom-cursor,
.page--custom-cursor * {
  cursor: none !important;
}
</style>
