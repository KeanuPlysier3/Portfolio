<script setup>
import 'media-chrome'
import MOTION_VIDEO from '../assets/videos/motionVideo.mp4'
import BUILDING_ICON from '../assets/icons/building.svg'
import PIN_ICON from '../assets/icons/pin.svg'
import { MOTION_OPTIONS } from '../data/projects.js'
import Squigle from './Squigle.vue'
import TextToggler from './TextToggler.vue'

const SIDE_LINES = ['Mot', 'ion', 'gra', 'phic.']
</script>

<template>
  <section id="motion" class="motion-section">
    <h2 class="motion-section__label" data-reveal>//Design, motion &amp; UX</h2>

    <div class="motion-section__player-wrap">
      <div class="motion-section__side">
        <p class="motion-section__side-text" aria-label="Motion graphic">
          <span
            v-for="line in SIDE_LINES"
            :key="line"
            class="motion-section__side-line"
            aria-hidden="true"
            >{{ line }}</span
          >
        </p>
      </div>

      <media-controller class="motion-section__player" autohide="2" novolumepref>
        <video
          slot="media"
          class="motion-section__video"
          :src="MOTION_VIDEO"
          playsinline
          muted
          preload="metadata"
        ></video>

        <media-play-button slot="centered-chrome" class="motion-section__play">
          <span slot="play" class="motion-section__triangle" aria-hidden="true"></span>
          <span slot="pause" class="motion-section__pause" aria-hidden="true"></span>
        </media-play-button>

        <media-control-bar class="motion-section__bar">
          <media-time-range class="motion-section__range"></media-time-range>
          <media-mute-button class="motion-section__mute"></media-mute-button>
        </media-control-bar>
      </media-controller>
    </div>

    <div class="motion-section__info">
      <hgroup class="motion-section__heading" data-reveal>
        <h3 class="motion-section__title">//Detroit through motion</h3>
        <p class="motion-section__subtitle">//Made for WONDER festival</p>
      </hgroup>

      <div class="motion-section__meta" data-reveal>
        <ul class="motion-section__places">
          <li class="motion-section__place">
            <img class="motion-section__icon" :src="BUILDING_ICON" alt="" width="19" height="30" />
            Belfort tower
          </li>
          <li class="motion-section__place">
            <img class="motion-section__icon" :src="PIN_ICON" alt="" width="18" height="27" />
            Kortrijk city centre
          </li>
        </ul>
        <div class="motion-section__squigle-box">
          <Squigle :cluster-range="0.35" :radius="3" :max-pull="0.9" :gap="2" :line-width="0.5" />
        </div>
      </div>

      <TextToggler class="motion-section__toggler" :options="MOTION_OPTIONS" data-reveal />
    </div>
  </section>
</template>

<style scoped>
.motion-section {
  display: grid;
  grid-template-columns: 40% 60%;
  row-gap: clamp(3rem, 10.2dvh, 6.25rem);
  padding: 15.3dvh 1.98dvw 8dvh;
}

/* TITLE CARD */
.motion-section__label {
  grid-column: 1 / -1;
  justify-self: start;
  margin: 0;
  padding: 0.625rem;
  background: var(--color-ink);
  color: var(--color-paper);
  font-size: 1.5rem;
  font-weight: 100;
  line-height: normal;
  text-transform: uppercase;
}

/* RIGHT COLUMN */
.motion-section__info {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2.5rem;
  padding-left: clamp(2rem, 9.6dvw, 9.125rem);
}

.motion-section__heading {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
  margin: 0;
}

.motion-section__title {
  margin: 0;
  font-size: clamp(1.5rem, 2.1dvw, 2rem);
  font-weight: 500;
  line-height: normal;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.motion-section__subtitle {
  margin: 0;
  font-size: clamp(1.5rem, 2.1dvw, 2rem);
  font-weight: 100;
  line-height: normal;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

/* LOCATIONS AND SQUIGLE */
.motion-section__meta {
  display: flex;
  align-items: flex-start;
  gap: 2.5rem;
}

.motion-section__places {
  display: flex;
  flex-direction: column;
  gap: 0.625rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.motion-section__place {
  display: flex;
  align-items: center;
  gap: 0.625rem;
  font-size: 0.8125rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.motion-section__icon {
  width: 1.15rem;
  height: auto;
}

.motion-section__squigle-box {
  width: clamp(3rem, 4.35dvw, 4.125rem);
  aspect-ratio: 1;
}

.motion-section__toggler {
  width: min(100%, 30.8rem);
}

.motion-section__player-wrap {
  display: flex;
  height: clamp(30rem, 85dvh, 60rem);
}

/* SIDE PANEL */
.motion-section__side {
  display: flex;
  justify-content: center;
  flex: 0 0 24%;
  padding: 1.5rem 0.625rem;
  border: var(--line-width) solid var(--color-ink);
  border-right: 0;
  background: var(--color-paper);
}

.motion-section__side-text {
  display: flex;
  flex-direction: column;
  justify-content: space-evenly;
  align-items: flex-start;
  width: fit-content;
  margin-right: -0.18em;
  margin-block: 0;
  margin-left: 0;
  color: var(--color-ink);
  font-size: clamp(1.375rem, 2.4dvw, 2.25rem);
  font-weight: 400;
  line-height: 1;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.motion-section__side-line {
  display: block;
}

/* PLAYER FRAME */
.motion-section__player {
  --media-control-background: transparent;
  --media-control-hover-background: transparent;
  --media-range-track-background: var(--color-rule);
  --media-range-bar-color: var(--color-paper);
  --media-range-thumb-opacity: 0;
  --media-range-track-height: 0.1875rem;
  --media-range-padding: 0;
  display: block;
  flex: 1;
  min-width: 0;
  height: 100%;
  border: var(--line-width) solid var(--color-ink);
  background: var(--color-paper);
}

.motion-section__video {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* SOLID TRIANGLE */
.motion-section__play {
  padding: 0;
}

.motion-section__triangle {
  display: block;
  width: clamp(4rem, 8.5dvw, 8.0625rem);
  aspect-ratio: 129 / 147;
  background: var(--color-paper);
  clip-path: polygon(0 0, 100% 50%, 0 100%);
}

/* PAUSE BARS */
.motion-section__pause {
  display: block;
  width: clamp(3rem, 6dvw, 5.5rem);
  aspect-ratio: 1;
  background: linear-gradient(
    to right,
    var(--color-paper) 0 35%,
    transparent 35% 65%,
    var(--color-paper) 65% 100%
  );
  mix-blend-mode: difference;
}

/* MUTE BUTTON */
.motion-section__mute {
  --media-icon-color: var(--color-paper);
  --media-button-icon-width: 1.25rem;
  --media-button-icon-height: 1.25rem;
  padding: 0.5rem;
}

/* PROGRESS AT BOTTOM EDGE */
.motion-section__bar {
  width: 100%;
}

.motion-section__range {
  flex: 1;
}
</style>
