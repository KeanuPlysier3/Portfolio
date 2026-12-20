<script setup>
import TextToggler from './TextToggler.vue'
import PhotoGrid from './PhotoGrid.vue'
import { OPTIONS_LIST } from '../data/lists.js'
</script>

<template>
  <section id="about" class="about">
    <h2 class="about__label" data-reveal>//About me</h2>

    <PhotoGrid class="about__photos" data-reveal />

    <TextToggler class="about__toggler" data-reveal :options="OPTIONS_LIST" />
  </section>
</template>

<style scoped>
.about {
  position: relative;
  display: grid;
  grid-template-columns: 42dvw 1fr;
  column-gap: 7dvw;
  align-items: center;
  min-height: 100dvh;
  padding: 21.9dvh 0 10dvh 1.92dvw;
  overflow: hidden;
}

/* BLACK LABEL TOP RIGHT */
.about__label {
  position: absolute;
  top: 16.9dvh;
  right: 0;
  padding: 0.625rem;
  background: var(--color-ink);
  color: var(--color-paper);
  font-size: 1.5rem;
  font-weight: 100;
  line-height: normal;
  text-transform: uppercase;
}

.about__photos {
  min-width: 0;
}

.about__toggler {
  width: min(31.4dvw, 100%);
}

@media (max-width: 60rem) {
  .about {
    grid-template-columns: 1fr;
    row-gap: 3rem;
    padding-inline: 1.92dvw;
  }

  .about__toggler {
    width: 100%;
  }
}
</style>
