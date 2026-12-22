<script setup>
import TextToggler from './TextToggler.vue'
import PhotoGrid from './PhotoGrid.vue'
import TextTabs from './TextTabs.vue'
import PhotoStrip from './PhotoStrip.vue'
import { OPTIONS_LIST } from '../data/lists.js'
import { isPhone } from '../breakpoints.js'
</script>

<template>
  <section id="about" class="about">
    <h2 class="about__label" data-reveal>//About me</h2>

    <!-- PHONE: TABS ABOVE A SWIPE STRIP -->
    <template v-if="isPhone">
      <TextTabs class="about__toggler" data-reveal :options="OPTIONS_LIST" />
      <PhotoStrip class="about__photos" data-reveal />
    </template>

    <!-- DESKTOP: MARQUEE NEXT TO TOGGLER -->
    <template v-else>
      <PhotoGrid class="about__photos" data-reveal />
      <TextToggler class="about__toggler" data-reveal :options="OPTIONS_LIST" />
    </template>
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
  font-weight: calc(100 + var(--weight-shift));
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

/* PHONE LAYOUT */
@media (width < 48rem) {
  .about {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: var(--phone-gap);
    min-height: 0;
    padding: var(--phone-space) 1rem;
  }

  .about__label {
    position: static;
    align-self: flex-start;
    padding: 0.375rem 0.5rem;
    font-size: 1.125rem;
  }
}
</style>
