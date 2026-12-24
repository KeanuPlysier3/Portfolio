<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { PHOTO_LIST } from '../data/photos.js'
import PhotoLightbox from './PhotoLightbox.vue'

//GROUP: PROPS
const props = defineProps({
  // PHOTOS IN THE STRIP
  amount: { type: Number, default: 30 },
  // DRIFT SPEED IN REM PER SECOND
  speed: { type: Number, default: 1.5 },
})

//GROUP: GLOBALS
const PHOTOS = pickPhotos(props.amount)
// PAUSE AFTER THE USER LETS GO
const RESUME_DELAY = 0
let frame = null
let lastTime = 0
let position = 0
let pausedUntil = 0
let pxPerMs = 0

//GROUP: REFS
const strip = ref(null)
const activeSrc = ref(null)

//GROUP: PHOTOS
// PICKS DISTINCT RANDOM PHOTOS
function pickPhotos(amount) {
  const pool = PHOTO_LIST.slice()
  const picked = []
  for (let i = 0; i < amount && pool.length; i++) {
    const index = Math.floor(Math.random() * pool.length)
    picked.push(pool[index])
    pool.splice(index, 1)
  }
  return picked
}

//GROUP: DRIFT
// MOVES THE STRIP A LITTLE
function tick(time) {
  const list = strip.value
  if (lastTime && time > pausedUntil) {
    position += (time - lastTime) * pxPerMs
    // SECOND COPY STARTS HALFWAY, JUMP BACK UNSEEN
    const half = list.children[PHOTOS.length].offsetLeft - list.children[0].offsetLeft
    if (position >= half) position -= half
    list.scrollLeft = position
  }
  lastTime = time
  frame = requestAnimationFrame(tick)
}

// HOLDS WHILE A FINGER IS DOWN
function holdDrift() {
  pausedUntil = Infinity
}

// RESUMES SHORTLY AFTER RELEASE
function releaseDrift() {
  pausedUntil = performance.now() + RESUME_DELAY
}

// FOLLOWS THE USER'S OWN SCROLLING
function onScroll() {
  const list = strip.value
  if (Math.abs(list.scrollLeft - position) < 2) return
  position = list.scrollLeft
  if (pausedUntil !== Infinity) releaseDrift()
}

//GROUP: LIGHTBOX
// OPENS TAPPED PHOTO
function openPhoto(event) {
  if (event.target.tagName === 'IMG') activeSrc.value = event.target.src
}

//GROUP: LIFECYCLE
// STARTS DRIFTING
function startDrift() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const rootSize = parseFloat(getComputedStyle(document.documentElement).fontSize)
  pxPerMs = (props.speed * rootSize) / 1000
  frame = requestAnimationFrame(tick)
}

// STOPS DRIFTING
function stopDrift() {
  cancelAnimationFrame(frame)
}

onMounted(startDrift)
onBeforeUnmount(stopDrift)
</script>

<template>
  <ul
    ref="strip"
    class="photo-strip"
    aria-hidden="true"
    @scroll.passive="onScroll"
    @touchstart.passive="holdDrift"
    @touchend.passive="releaseDrift"
    @touchcancel.passive="releaseDrift"
    @mousedown="holdDrift"
    @mouseup="releaseDrift"
    @click="openPhoto"
  >
    <PhotoLightbox v-model="activeSrc" />
    <template v-for="copy in 2" :key="copy">
      <li v-for="src in PHOTOS" :key="copy + src" class="photo-strip__item">
        <img class="photo-strip__photo" :src="src" alt="" loading="lazy" draggable="false" />
      </li>
    </template>
  </ul>
</template>

<style scoped>
/* SWIPE ROW, BLEEDS TO THE RIGHT EDGE */
.photo-strip {
  display: flex;
  gap: 0.5rem;
  margin: 0 -1rem 0 0;
  padding: 0;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  list-style: none;
  scrollbar-width: none;
}

.photo-strip::-webkit-scrollbar {
  display: none;
}

/* NEXT PHOTO PEEKS IN */
.photo-strip__item {
  flex: 0 0 min(66%, 15.625rem);
}

/* STAYS GREY, NO HOVER ON TOUCH */
.photo-strip__photo {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  filter: saturate(0);
  cursor: zoom-in;
}
</style>
