<script setup>
import { ref } from 'vue'
import { MORE_CODE_LIST } from '../data/projects.js'

const openIndex = ref(0)

// OPENS HOVERED CARD
function openCard(index) {
  openIndex.value = index
}
</script>

<template>
  <ul
    class="small-list"
    :class="{ 'small-list--open': openIndex !== null }"
    :style="{ '--count': MORE_CODE_LIST.length }"
  >
    <li
      v-for="(project, index) in MORE_CODE_LIST"
      :key="project.title"
      class="small-card"
      :class="{ 'small-card--open': openIndex === index }"
      @mouseenter="openCard(index)"
      @focusin="openCard(index)"
    >
      <a class="small-card__link" :href="project.link" target="_blank" rel="noopener">
        <div class="small-card__content">
          <div class="small-card__cover">
            <p class="small-card__cta">Check it out</p>
          </div>
          <div class="small-card__info">
            <h3 class="small-card__title">{{ project.title }}</h3>
            <p class="small-card__subtitle">{{ project.subtitle }}</p>
            <p class="small-card__tags">{{ project.tags.join(' - ') }}</p>
          </div>
        </div>
      </a>
    </li>
  </ul>
</template>

<style scoped>
/* ROW WITHOUT GAP */
.small-list {
  /* OPEN CARD NEVER TOO NARROW */
  --open-width: min(100cqw, max(28.9cqw, 20rem));

  container-type: inline-size;
  display: flex;
  min-height: clamp(22rem, 50.9dvh, 31.25rem);
  margin: 0;
  padding: 0;
  border: var(--line-width) solid var(--color-ink);
  list-style: none;
}

/* EQUAL SLATS WHEN NONE OPEN */
.small-card {
  display: flex;
  flex: 0 0 calc(100cqw / var(--count));
  min-width: 0;
  border-right: var(--line-width) solid var(--color-ink);
  overflow: hidden;
  transition: flex-basis 0.6s cubic-bezier(0.65, 0, 0.35, 1);
}

.small-card:last-child {
  border-right: 0;
}

/* OTHERS SHARE THE REST */
.small-list--open .small-card {
  flex-basis: calc((100cqw - var(--open-width)) / (var(--count) - 1));
}

/* OPEN CARD STAYS OPEN */
.small-list--open .small-card--open {
  flex-basis: var(--open-width);
}

.small-card__link {
  display: flex;
  flex: 1;
  color: inherit;
  text-decoration: none;
  outline: none;
}

/* FIXED WIDTH, NO REFLOW WHILE SLIDING */
.small-card__content {
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  width: var(--open-width);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.small-card--open .small-card__content {
  opacity: 1;
  transition-delay: 0.2s;
}

/* GREEN COVER */
.small-card__cover {
  display: grid;
  place-items: center;
  flex: 1 0 auto;
  padding: 1rem;
  border-bottom: var(--line-width) solid var(--color-ink);
  background: var(--color-accent);
  color: var(--color-on-accent);
}

.small-card__cta {
  margin: 0;
  font-size: clamp(1.75rem, 2.65dvw, 2.5rem);
  font-weight: calc(500 + var(--weight-shift));
  text-align: center;
  text-transform: uppercase;
  filter: blur(0.134rem);
}

/* INFO */
.small-card__info {
  padding: 0.5rem;
}

.small-card__title {
  margin: 0;
  font-size: 1.25rem;
  font-weight: calc(300 + var(--weight-shift));
  line-height: normal;
  text-transform: uppercase;
}

.small-card__subtitle {
  margin: 0;
  font-size: 1.25rem;
  font-weight: calc(700 + var(--weight-shift));
  line-height: normal;
  text-transform: uppercase;
}

.small-card__tags {
  margin: 0.5625rem 0 0;
  font-size: 0.9375rem;
  font-weight: calc(100 + var(--weight-shift));
  line-height: normal;
  text-transform: uppercase;
}

/* REDUCED MOTION */
@media (prefers-reduced-motion: reduce) {
  .small-card,
  .small-card__content {
    transition: none;
  }
}
</style>
