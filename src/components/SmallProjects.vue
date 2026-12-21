<script setup>
import SmallProjectsList from './SmallProjectsList.vue'
</script>

<template>
  <section id="small-projects" class="small-projects">
    <h2 class="small-projects__label" data-reveal>//Small projects and experiments</h2>
    <SmallProjectsList class="small-projects__list" data-reveal />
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
  font-weight: 100;
  line-height: normal;
  text-transform: uppercase;
}

.small-projects__list {
  align-self: stretch;
}
</style>
