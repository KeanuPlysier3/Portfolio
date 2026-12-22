<script setup>
import SkillToggler from './SkillToggler.vue'
import Squigle from './Squigle.vue'
import SkillAccordion from './SkillAccordion.vue'
import { isPhone } from '../breakpoints.js'
</script>

<template>
  <section id="skills" class="skills">
    <!-- PHONE: LABEL + SQUIGLE, PANEL, ACCORDION -->
    <template v-if="isPhone">
      <div class="skills__head" data-reveal>
        <h2 class="skills__label">//My skills</h2>
        <div class="skills__squigle-box">
          <Squigle :cluster-range="0.35" :radius="3" :max-pull="0.9" :gap="2" :line-width="0.5" />
        </div>
      </div>
      <SkillAccordion class="skills__toggler" data-reveal />
    </template>

    <!-- DESKTOP: SQUIGLE BEHIND, TOGGLER -->
    <template v-else>
      <Squigle class="skills__squigle" :origin-x="0.853" :line-width="1" :opacity="0.6" />
      <h2 class="skills__label" data-reveal>//My skills</h2>
      <SkillToggler class="skills__toggler" data-reveal />
    </template>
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

/* OUTLINED LABEL TOP LEFT */
.skills__label {
  padding: 0.625rem;
  border: var(--line-width) solid var(--color-ink);
  font-size: 1.5rem;
  font-weight: calc(100 + var(--weight-shift));
  line-height: normal;
  text-transform: uppercase;
}

.skills__toggler {
  width: 100%;
}

/* PHONE LAYOUT */
@media (width < 48rem) {
  .skills {
    align-items: stretch;
    gap: 1rem;
    min-height: 0;
    padding: var(--phone-space) 1rem;
  }

  .skills__head {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
  }

  .skills__label {
    padding: 0.375rem 0.5rem;
    font-size: 1.125rem;
  }

  .skills__squigle-box {
    width: 5.875rem;
    aspect-ratio: 1;
  }
}
</style>
