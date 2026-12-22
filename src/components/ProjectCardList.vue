<script setup>
import { PROJECT_LIST } from '../data/projects.js'
import Squigle from './Squigle.vue'
import Arrow from './Arrow.vue'
import { ref } from 'vue'
import { isTouch } from '../breakpoints.js'

//GROUP: REFS
// CARD FLIPPED BY TAP
const flipped = ref(null)

//GROUP: FLIP
// TAP FLIPS, TAP AGAIN FLIPS BACK
function toggleCard(title, event) {
  if (!isTouch.value || event.target.closest('a')) return
  flipped.value = flipped.value === title ? null : title
}
</script>

<template>
  <ul class="project-list">
    <li
      v-for="project in PROJECT_LIST"
      :key="project.title"
      class="project-card"
      :class="{ 'project-card--flipped': flipped === project.title }"
      tabindex="0"
      @click="toggleCard(project.title, $event)"
    >
      <div class="project-card__inner">
        <!-- FRONT -->
        <div class="project-card__face project-card__face--front">
          <div class="project-card__media">
            <img class="project-card__image" :src="project.image" :alt="project.title" />
            <Squigle
              class="project-card__squiggle"
              :cluster-range="0.35"
              :origin-x="0.62"
              :origin-y="0.38"
              :radius="3"
              :max-pull="0.9"
              :gap="2"
              :line-width="0.5"
            />
          </div>
          <div class="project-card__info">
            <h3 class="project-card__title">{{ project.title }}</h3>
            <p class="project-card__subtitle">{{ project.subtitle }}</p>
            <p class="project-card__tags">{{ project.tags.join(' - ') }}</p>
          </div>
        </div>

        <!-- BACK -->
        <div class="project-card__face project-card__face--back">
          <p class="project-card__back-title" aria-hidden="true">//{{ project.title }}</p>
          <!-- TRUSTED STATIC HTML ONLY -->
          <p class="project-card__text" v-html="project.text"></p>
          <a class="project-card__link" :href="project.link" target="_blank" rel="noopener"
            ><span class="project-card__link-text">View project</span
            ><span class="project-card__arrow" aria-hidden="true"><Arrow /></span
          ></a>
        </div>
      </div>
    </li>
  </ul>
</template>

<style scoped>
/* LIST */
.project-list {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 34rem));
  justify-content: center;
  grid-auto-rows: 1fr;
  gap: max(1rem, 6.28dvw);
  margin: 0;
  padding: 0;
  list-style: none;
}

/* PHONE: CENTRED CARD, NEIGHBOURS FADE AT THE EDGES */
@media (width < 48rem) {
  .project-list {
    --card-width: 80dvw;
    --side: calc((100dvw - var(--card-width)) / 2);

    display: flex;
    /* CENTRED ROW WOULD HIDE THE LEFT OVERFLOW */
    justify-content: flex-start;
    align-items: stretch;
    /* SAME AS THE SIDE MARGIN */
    gap: 1rem;
    padding: 0 0 0.125rem var(--side);
    overflow-x: auto;
    overscroll-behavior-x: contain;
    scroll-snap-type: x mandatory;
    scrollbar-width: none;
    /* SAME EDGE FADE AS THE DESKTOP SCROLL ROWS */
    mask-image: linear-gradient(to right, transparent, #000 8%, #000 92%, transparent);
  }

  .project-list::-webkit-scrollbar {
    display: none;
  }

  /* END SPACER SO THE LAST CARD CAN CENTRE */
  .project-list::after {
    content: '';
    flex: 0 0 calc(var(--side) - 1rem);
  }

  .project-list .project-card {
    flex: 0 0 var(--card-width);
    scroll-snap-align: center;
  }

  /* HEIGHT FROM CONTENT, NOT A FIXED SHAPE */
  .project-list .project-card__inner {
    aspect-ratio: auto;
  }
}

/* CARD */
.project-card {
  position: relative;
  display: grid;
  min-width: 0;
  width: 100%;
  perspective: 125rem;
  outline: none;
}

.project-card__inner {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  /* MINIMUM SHAPE, GROWS WITH TEXT */
  aspect-ratio: 421 / 600;
  transform-style: preserve-3d;
  transition: transform 0.8s cubic-bezier(0.65, 0, 0.35, 1);
}

/* FLIPPING CARD ON TOP */
.project-card--flipped,
.project-card:focus-visible,
.project-card:has(:focus-visible) {
  z-index: 1;
}

/* TAP OR KEYBOARD FLIP */
.project-card--flipped .project-card__inner,
.project-card:focus-visible .project-card__inner,
.project-card:has(:focus-visible) .project-card__inner {
  transform: rotateY(180deg);
}

/* HOVER FLIP, MOUSE ONLY */
@media (hover: hover) {
  .project-card:hover {
    z-index: 1;
  }

  .project-card:hover .project-card__inner {
    transform: rotateY(180deg);
  }
}

/* STACKED FACES */
.project-card__face {
  grid-area: 1 / 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  border: var(--line-width) solid var(--color-ink);
  background: var(--color-paper);
  color: var(--color-ink);
  backface-visibility: hidden;
}

.project-card__face--back {
  justify-content: safe center;
  gap: 1.25rem;
  padding: 1.5rem 1.25rem;
  transform: rotateY(180deg);
}

/* FRONT */
.project-card__media {
  position: relative;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  aspect-ratio: 421 / 450;
  border-bottom: var(--line-width) solid var(--color-ink);
  overflow: hidden;
}

.project-card__image {
  position: absolute;
  inset: 0;
  margin: auto;
  max-width: 92.6%;
  max-height: 87.3%;
  object-fit: contain;
}

/* CORNER SQUIGLE */
.project-card__media .project-card__squiggle {
  position: absolute;
  top: 0;
  right: 0;
  width: 15.7%;
  height: auto;
  aspect-ratio: 1;
}

.project-card__info {
  flex-grow: 1;
  padding: 0.625rem;
}

/* TYPE */
.project-card__title {
  margin: 0;
  font-size: 1.25rem;
  font-weight: calc(300 + var(--weight-shift));
  line-height: normal;
  text-transform: uppercase;
}

.project-card__subtitle {
  margin: 0;
  font-size: 1.25rem;
  font-weight: calc(700 + var(--weight-shift));
  line-height: normal;
  text-transform: uppercase;
}

.project-card__tags {
  margin: 0.5625rem 0 0;
  font-size: 0.9375rem;
  font-weight: calc(100 + var(--weight-shift));
  line-height: normal;
  text-transform: uppercase;
}

/* BACK: SKILL PANEL STYLE */
.project-card__back-title {
  margin: 0;
  font-size: clamp(1.5rem, 2.2dvw, 2.25rem);
  font-weight: calc(100 + var(--weight-shift));
  line-height: normal;
  text-transform: uppercase;
}

.project-card__text {
  margin: 0;
  font-size: clamp(0.8125rem, 1.05dvw, 1rem);
  font-weight: calc(300 + var(--weight-shift));
  line-height: normal;
  letter-spacing: 0.05em;
}

/* BLANK LINE BETWEEN SENTENCES */
.project-card__text :deep(br) {
  content: '';
  display: block;
  margin-bottom: 1lh;
}

/* LINK */
.project-card__link {
  display: inline-flex;
  align-items: baseline;
  gap: 0.375rem;
  align-self: flex-start;
  color: inherit;
  font-size: 1.25rem;
  font-weight: calc(300 + var(--weight-shift));
  letter-spacing: 0.05em;
  text-decoration: none;
  text-transform: uppercase;
}

.project-card__link-text {
  text-decoration: underline;
  text-decoration-thickness: var(--line-width);
  text-underline-offset: 0.25em;
}

.project-card__arrow {
  display: inline-block;
  transition: translate 0.35s ease;
}

/* ARROW NUDGES ON HOVER */
.project-card__link:hover .project-card__arrow {
  translate: 0.15em -0.15em;
}

/* REDUCED MOTION */
@media (prefers-reduced-motion: reduce) {
  .project-card__inner {
    transition: none;
  }
}
</style>
