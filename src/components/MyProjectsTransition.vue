<script setup>
import BlurTitle from './BlurTitle.vue'
import CodeText from './CodeText.vue'
</script>

<template>
  <section id="projectTransition" class="projects-transition">
    <CodeText class="projects-transition__code" align="right" position="right" />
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
</style>
