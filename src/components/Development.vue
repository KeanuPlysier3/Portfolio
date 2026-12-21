<script setup>
import ProjectCardList from './ProjectCardList.vue'
</script>

<template>
  <section id="projects" class="development">
    <h2 class="development__label" data-reveal>//Development</h2>
    <ProjectCardList class="development__list" data-reveal />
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
  font-weight: 100;
  line-height: normal;
  text-transform: uppercase;
}
</style>
