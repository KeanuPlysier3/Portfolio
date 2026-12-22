<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { DESIGN_LIST } from '../data/projects.js'
import SectionLabel from './SectionLabel.vue'
import Squigle from './Squigle.vue'
import CodeText from './CodeText.vue'
import Arrow from './Arrow.vue'
import { isPhone } from '../breakpoints.js'

//GROUP: DRAG STATE
const DRAG_THRESHOLD = 5
let pointerId = null
let startX = 0
let startScroll = 0
let hasDragged = false

//GROUP: REFS
const marker = ref(null)
const cards = ref([])
const activeIndex = ref(0)
const listHeight = ref('')

//GROUP: FUNCTIONS
// FINDS CARD AT MARKER
function updateActive() {
  const markerX = marker.value.getBoundingClientRect().left + marker.value.offsetWidth / 2
  let closest = 0
  let smallest = Infinity
  for (let i = 0; i < cards.value.length; i++) {
    const rect = cards.value[i].getBoundingClientRect()
    const distance = Math.abs(rect.left + rect.width / 2 - markerX)
    if (distance < smallest) {
      smallest = distance
      closest = i
    }
  }
  activeIndex.value = closest
}

// WHEEL SCROLLS SIDEWAYS
function onWheel(event) {
  if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return
  const list = event.currentTarget
  const delta = event.deltaMode === 1 ? event.deltaY * 40 : event.deltaY
  const max = list.scrollWidth - list.clientWidth
  const atStart = list.scrollLeft <= 0 && delta < 0
  const atEnd = list.scrollLeft >= max - 1 && delta > 0
  if (atStart || atEnd) return
  event.preventDefault()
  list.scrollLeft += delta
}

//GROUP: HEIGHT
// RESERVES TALLEST CARD HEIGHT
function reserveHeight() {
  let tallest = 0
  for (const card of cards.value) {
    const details = card.querySelector('.design-card__details')
    const clip = card.querySelector('.design-card__clip')
    const expanded = card.offsetHeight - details.offsetHeight + clip.scrollHeight
    tallest = Math.max(tallest, expanded)
  }
  const rootSize = parseFloat(getComputedStyle(document.documentElement).fontSize)
  listHeight.value = Math.ceil(tallest) / rootSize + 'rem'
}

//GROUP: DRAG
// STARTS MOUSE DRAG
function onPointerDown(event) {
  if (event.pointerType !== 'mouse' || event.button !== 0) return
  pointerId = event.pointerId
  startX = event.clientX
  startScroll = event.currentTarget.scrollLeft
  hasDragged = false
}

// MOVES LIST WITH MOUSE
function onPointerMove(event) {
  if (event.pointerId !== pointerId) return
  const list = event.currentTarget
  const distance = event.clientX - startX
  if (!hasDragged && Math.abs(distance) < DRAG_THRESHOLD) return
  if (!hasDragged) {
    hasDragged = true
    list.setPointerCapture(pointerId)
    list.classList.add('design__list--dragging')
  }
  list.scrollLeft = startScroll - distance
}

// ENDS MOUSE DRAG
function onPointerUp(event) {
  if (event.pointerId !== pointerId) return
  pointerId = null
  event.currentTarget.classList.remove('design__list--dragging')
}

// BLOCKS CLICK AFTER DRAG
function onClickCapture(event) {
  if (!hasDragged) return
  event.preventDefault()
  event.stopPropagation()
  hasDragged = false
}

//GROUP: LIFECYCLE
// STARTS MEASURING
function startMeasuring() {
  updateActive()
  reserveHeight()
  window.addEventListener('resize', reserveHeight)
  document.fonts.ready.then(reserveHeight)
}

// STOPS MEASURING
function stopMeasuring() {
  window.removeEventListener('resize', reserveHeight)
}

onMounted(startMeasuring)
onBeforeUnmount(stopMeasuring)
</script>

<template>
  <section id="design" class="design">
    <SectionLabel left>//Design &amp; UX</SectionLabel>
    <div class="design__stage" data-reveal>
      <div ref="marker" class="design__marker"></div>
      <ul
        class="design__list"
        :style="{ minHeight: listHeight }"
        @scroll="updateActive"
        @wheel="onWheel"
        @pointerdown="onPointerDown"
        @pointermove="onPointerMove"
        @pointerup="onPointerUp"
        @pointercancel="onPointerUp"
        @click.capture="onClickCapture"
        @dragstart.prevent
      >
        <li
          v-for="(design, index) in DESIGN_LIST"
          :key="design.title"
          ref="cards"
          class="design-card"
          :class="{ 'design-card--active': index === activeIndex }"
        >
          <img class="design-card__image" draggable="false" :src="design.image" :alt="design.alt" />
          <h3 class="design-card__title">
            <a class="design-card__link" :href="design.link" target="_blank" rel="noopener"
              >//{{ design.title }}</a
            >
          </h3>
          <p class="design-card__subtitle">{{ design.subtitle }} {{ design.year }}</p>
          <div class="design-card__details">
            <div class="design-card__clip">
              <p class="design-card__text">{{ design.text }}</p>
              <span class="design-card__cta" aria-hidden="true"
                ><span class="design-card__cta-text">View project</span
                ><span class="design-card__arrow"><Arrow /></span
              ></span>
            </div>
          </div>
          <div v-if="!isPhone" class="design-card__squigle-box">
            <Squigle :cluster-range="0.35" :radius="3" :max-pull="0.9" :gap="2" :line-width="0.5" />
          </div>
        </li>
        <li class="design__code" aria-hidden="true">
          <CodeText v-if="!isPhone" />
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.design {
  --card-width: min(32rem, 80dvw);
  --gutter: 1.98dvw;

  display: flex;
  flex-direction: column;
  gap: var(--section-gap);
  padding: var(--section-padding);
  padding-inline: 0;
}

.design__stage {
  position: relative;
  padding-top: 4rem;
}

.design__marker {
  position: absolute;
  top: 0;
  left: calc(var(--gutter) + var(--card-width) / 2);
  translate: -50% 0;
  width: 0;
  height: 0;
  border-left: 1.25rem solid transparent;
  border-right: 1.25rem solid transparent;
  border-top: 2.25rem solid var(--color-ink);
}

.design__list {
  display: flex;
  align-items: flex-start;
  gap: 3rem;
  margin: 0;
  padding: 0 0 0 var(--gutter);
  overflow-x: auto;
  scrollbar-width: none;
  list-style: none;
  mask-image: linear-gradient(to right, transparent, black var(--gutter), black 88%, transparent);
}

/* GRAB CURSOR */
.design__list {
  cursor: grab;
}

/* WHILE DRAGGING */
.design__list--dragging {
  cursor: grabbing;
  user-select: none;
}

.design__list::-webkit-scrollbar {
  display: none;
}

.design__code {
  position: relative;
  flex: 0 0 max(0rem, calc(100dvw - var(--gutter) - var(--card-width) - 3rem));
  align-self: stretch;
}

.design-card {
  position: relative;
  flex: 0 0 var(--card-width);
  padding: 2.25rem;
  border: var(--line-width) solid var(--color-ink);
}

.design-card__image {
  display: block;
  width: 100%;
  margin-bottom: 2rem;
  aspect-ratio: 501 / 330;
  object-fit: cover;
}

.design-card__title,
.design-card__subtitle {
  margin: 0;
  font-size: 0.875rem;
  line-height: 1.2;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.design-card__title {
  font-weight: calc(500 + var(--weight-shift));
}

.design-card__subtitle {
  font-weight: calc(300 + var(--weight-shift));
}

.design-card__link {
  color: inherit;
  text-decoration: none;
}

.design-card__link::after {
  content: '';
  position: absolute;
  inset: 0;
}

.design-card__link:focus-visible {
  outline: var(--line-width) solid var(--color-ink);
  outline-offset: 0.25rem;
}

/* COLLAPSED DETAILS */
.design-card__details {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.4s ease;
}

/* EXPANDED DETAILS */
.design-card--active .design-card__details {
  grid-template-rows: 1fr;
}

.design-card__clip {
  min-height: 0;
  overflow: hidden;
}

.design-card__text {
  max-width: 76%;
  margin: 0;
  padding-top: 1.75rem;
  font-size: 0.875rem;
  font-weight: calc(400 + var(--weight-shift));
  line-height: 1.2;
  letter-spacing: 0.12em;
}

.design-card__cta {
  display: inline-flex;
  align-items: baseline;
  gap: 0.375rem;
  padding-top: 1rem;
  font-size: 0.875rem;
  font-weight: calc(400 + var(--weight-shift));
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.design-card__cta-text {
  text-decoration: underline;
  text-decoration-thickness: var(--line-width);
  text-underline-offset: 0.25em;
}

.design-card__arrow {
  display: inline-block;
  transition: translate 0.35s ease;
}

/* ARROW NUDGES ON HOVER */
.design-card:hover .design-card__arrow {
  translate: 0.15em -0.15em;
}

.design-card__squigle-box {
  position: absolute;
  right: 0.5rem;
  bottom: 0.5rem;
  width: clamp(3rem, 4.35dvw, 4.125rem);
  aspect-ratio: 1;
}

/* PHONE SNAP CAROUSEL */
@media (width < 48rem) {
  .design {
    --card-width: 80dvw;
    --gutter: calc((100dvw - var(--card-width)) / 2);
    gap: var(--phone-gap);
    padding: var(--phone-space) 0;
  }

  .design__stage {
    padding-top: 0;
  }

  /* HIDDEN BUT STILL MEASURED */
  .design__marker {
    visibility: hidden;
  }

  .design__list {
    gap: 1rem;
    overscroll-behavior-x: contain;
    scroll-snap-type: x mandatory;
    mask-image: linear-gradient(to right, transparent, #000 8%, #000 92%, transparent);
  }

  .design__code {
    flex: 0 0 calc(100dvw - var(--gutter) - var(--card-width) - 1rem);
  }

  .design-card {
    padding: 1rem;
    scroll-snap-align: center;
  }

  .design-card__image {
    margin-bottom: 0.75rem;
    aspect-ratio: 266 / 177;
  }

  .design-card__text {
    max-width: none;
    padding-top: 0.75rem;
    line-height: var(--phone-leading);
    letter-spacing: 0.1em;
  }

  .design-card__cta {
    padding-top: 0.625rem;
    font-weight: calc(300 + var(--weight-shift));
    letter-spacing: 0.05em;
  }
}
</style>
