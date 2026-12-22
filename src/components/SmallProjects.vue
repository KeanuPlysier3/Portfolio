<script setup>
import SmallProjectsList from './SmallProjectsList.vue'
import SmallProjectsAccordion from './SmallProjectsAccordion.vue'
import { isPhone } from '../breakpoints.js'
</script>

<template>
  <section id="small-projects" class="small-projects">
    <h2 class="small-projects__label" data-reveal>//Small projects and experiments</h2>
    <SmallProjectsAccordion v-if="isPhone" class="small-projects__list" data-reveal />
    <SmallProjectsList v-else class="small-projects__list" data-reveal />
  </section>
</template>

<style scoped>
.small-projects {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--section-gap);
  padding: var(--section-padding);
}

/* OUTLINED LABEL */
.small-projects__label {
  margin: 0;
  padding: 0.625rem;
  border: var(--line-width) solid var(--color-ink);
  font-size: 1.5rem;
  font-weight: calc(100 + var(--weight-shift));
  line-height: normal;
  text-transform: uppercase;
}

.small-projects__list {
  align-self: stretch;
}

/* PHONE LAYOUT */
@media (width < 48rem) {
  .small-projects {
    gap: var(--phone-gap);
    padding: var(--phone-space) 1rem;
  }

  .small-projects__label {
    max-width: 100%;
    padding: 0.375rem 0.5rem;
    font-size: clamp(0.875rem, 4.6dvw, 1.125rem);
  }
}
</style>
