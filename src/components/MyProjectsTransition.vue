<script setup>
import BlurTitle from './BlurTitle.vue'
import CodeText from './CodeText.vue'
import { isPhone } from '../breakpoints.js'
</script>

<template>
  <section id="projectTransition" class="projects-transition">
    <CodeText v-if="!isPhone" class="projects-transition__code" align="right" position="right" />
    <BlurTitle class="projects-transition__title" tag="h2" title1="My" title2="Work" />
  </section>
</template>

<style scoped>
.projects-transition {
  position: relative;
  isolation: isolate;
  height: fit-content;
  min-height: 30rem;
  padding: 9.4dvh 0 0 1.92dvw;
  overflow: hidden;
}

/* CODE BEHIND TITLE */
.projects-transition__code {
  z-index: -1;
}

/* PHONE: ONE LINE TITLE */
@media (width < 48rem) {
  .projects-transition {
    min-height: 0;
    padding: var(--phone-space) 1rem 0;
  }

  .projects-transition__title {
    font-size: clamp(3rem, 18.3dvw, 4.5rem);
    line-height: 0.88;
    letter-spacing: 0;
  }

  /* WORDS SIDE BY SIDE */
  .projects-transition__title :deep(br) {
    display: none;
  }

  .projects-transition__title :deep(.title__word:first-child) {
    margin-right: 0.25em;
  }

  .projects-transition__title :deep(.title__caret) {
    display: none;
  }
}
</style>
