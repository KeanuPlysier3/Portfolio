<script setup>
import SkillToggler from './SkillToggler.vue'
import Squigle from './Squigle.vue'
</script>

<template>
  <section id="skills" class="skills">
    <Squigle class="skills__squigle" :origin-x="0.853" :line-width="1" :opacity="0.6" />

    <h2 class="skills__label" data-reveal>//My skills</h2>

    <SkillToggler class="skills__toggler" data-reveal />
  </section>
</template>

<style scoped>
.skills {
  position: relative;
  isolation: isolate;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  /* LABEL HIGHER, TOGGLER WHERE IT WAS */
  gap: calc(5.9dvh + 1.25rem);
  min-height: 100dvh;
  padding: 16.9dvh 0 10dvh 1.92dvw;
  overflow: hidden;
}

/* CANVAS BEHIND CONTENT */
.skills__squigle {
  position: absolute;
  inset: 0;
  z-index: -1;
}

/* BLACK LABEL TOP LEFT */
.skills__label {
  padding: 0.625rem;
  background: var(--color-ink);
  color: var(--color-paper);
  font-size: 1.5rem;
  font-weight: 100;
  line-height: normal;
  text-transform: uppercase;
}

.skills__toggler {
  width: 100%;
}
</style>
