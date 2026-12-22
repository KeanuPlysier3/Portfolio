<script setup>
import ProjectCardList from './ProjectCardList.vue'
import { isPhone } from '../breakpoints.js'
</script>

<template>
  <section id="projects" class="development">
    <h2 class="development__label" data-reveal>//Development</h2>
    <ProjectCardList class="development__list" data-reveal />
    <p v-if="isPhone" class="development__hint" data-reveal>Tap a card to flip</p>
  </section>
</template>

<style scoped>
.development {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--section-gap);
  padding: var(--section-padding);
}

.development__list {
  align-self: stretch;
}

.development__label {
  margin: 0;
  padding: 0.625rem;
  background: var(--color-ink);
  color: var(--color-paper);
  font-size: 1.5rem;
  font-weight: calc(100 + var(--weight-shift));
  line-height: normal;
  text-transform: uppercase;
}

/* PHONE: ROW RUNS EDGE TO EDGE */
@media (width < 48rem) {
  .development {
    gap: var(--phone-gap);
    padding: var(--phone-gap) 0 var(--phone-space);
  }

  .development__label {
    margin-left: 1rem;
    padding: 0.375rem 0.5rem;
    font-size: 1.125rem;
  }

  .development__hint {
    margin: 0 0 0 1rem;
    font-size: 0.75rem;
    font-weight: calc(100 + var(--weight-shift));
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }
}
</style>
