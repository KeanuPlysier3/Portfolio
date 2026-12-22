<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import 'media-chrome'
import MOTION_VIDEO from '../assets/videos/motionVideo.mp4'
import MOTION_POSTER from '../assets/videos/motionPoster.avif'
import { MOTION_OPTIONS } from '../data/projects.js'
import Squigle from './Squigle.vue'
import TextToggler from './TextToggler.vue'
import TextTabs from './TextTabs.vue'
import { isPhone } from '../breakpoints.js'

const SIDE_LINES = ['Mot', 'ion', 'gra', 'phic.']

//GROUP: REFS
const video = ref(null)

//GROUP: PRELOAD
// BUFFERS WHOLE VIDEO
function preloadVideo() {
  if (video.value) video.value.preload = 'auto'
}

//GROUP: LIFECYCLE
// WAITS FOR PAGE LOAD
function schedulePreload() {
  if (document.readyState === 'complete') preloadVideo()
  else window.addEventListener('load', preloadVideo, { once: true })
}

// DROPS PENDING LISTENER
function cancelPreload() {
  window.removeEventListener('load', preloadVideo)
}

onMounted(schedulePreload)
onBeforeUnmount(cancelPreload)
</script>

<template>
  <section id="motion" class="motion-section">
    <h2 class="motion-section__label" data-reveal>//Design, motion &amp; UX</h2>

    <div class="motion-section__player-wrap" data-reveal>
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
          ref="video"
          slot="media"
          class="motion-section__video"
          :src="MOTION_VIDEO"
          :poster="MOTION_POSTER"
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

      <div v-if="!isPhone" class="motion-section__meta" data-reveal>
        <ul class="motion-section__places">
          <li class="motion-section__place">
            <svg
              class="motion-section__icon"
              width="19"
              height="30"
              viewBox="0 0 18.653 29.97"
              aria-hidden="true"
            >
              <path
                fill="currentColor"
                fill-rule="evenodd"
                d="M0 0h18.653v29.97h-18.653zM2.11 2.98h2.487v2.487h-2.487zM2.11 6.09h2.487v2.487h-2.487zM2.11 9.2h2.487v2.487h-2.487zM2.11 12.31h2.487v2.487h-2.487zM2.11 15.42h2.487v2.487h-2.487zM2.11 18.52h2.487v2.487h-2.487zM5.84 2.98h2.487v2.487h-2.487zM5.84 6.09h2.487v2.487h-2.487zM5.84 9.2h2.487v2.487h-2.487zM5.84 12.31h2.487v2.487h-2.487zM5.84 15.42h2.487v2.487h-2.487zM5.84 18.52h2.487v2.487h-2.487zM10.19 2.98h2.487v2.487h-2.487zM10.19 6.09h2.487v2.487h-2.487zM10.19 9.2h2.487v2.487h-2.487zM10.19 12.31h2.487v2.487h-2.487zM10.19 15.42h2.487v2.487h-2.487zM10.19 18.52h2.487v2.487h-2.487zM14.05 2.98h2.487v2.487h-2.487zM14.05 6.09h2.487v2.487h-2.487zM14.05 9.2h2.487v2.487h-2.487zM14.05 12.31h2.487v2.487h-2.487zM14.05 15.42h2.487v2.487h-2.487zM14.05 18.52h2.487v2.487h-2.487zM6.84 25.49h2.487v4.477h-2.487zM9.32 25.49h2.487v4.477h-2.487z"
              />
            </svg>
            Belfort tower
          </li>
          <li class="motion-section__place">
            <svg
              class="motion-section__icon"
              width="18"
              height="27"
              viewBox="0 0 17.9453 27.1992"
              aria-hidden="true"
            >
              <path
                fill="currentColor"
                d="M8.97266 0C13.9279 0.000119572 17.9453 4.01739 17.9453 8.97266C17.9453 8.99123 17.9444 9.00978 17.9443 9.02832H17.9453C17.9453 9.13762 17.9403 9.24912 17.9346 9.3623C17.8983 10.2106 17.7432 11.0275 17.4873 11.7988C15.6594 18.1559 8.97266 27.1992 8.97266 27.1992C8.9456 27.1631 2.01442 17.9131 0.354492 11.4717C0.160692 10.8022 0.0418913 10.1009 0.00976562 9.37695C0.00380288 9.25896 3.41424e-08 9.14253 0 9.02832H0.000976562C0.00086342 9.00978 4.48091e-07 8.99123 0 8.97266C0 4.01739 4.01742 0.00011934 8.97266 0ZM8.97266 5.86816C7.25866 5.86816 5.86835 7.25773 5.86816 8.97168C5.86816 10.6858 7.25854 12.0762 8.97266 12.0762C10.6866 12.0759 12.0762 10.6857 12.0762 8.97168C12.076 7.25786 10.6865 5.86839 8.97266 5.86816Z"
              />
            </svg>
            Kortrijk city centre
          </li>
        </ul>
        <div class="motion-section__squigle-box">
          <Squigle :cluster-range="0.35" :radius="3" :max-pull="0.9" :gap="2" :line-width="0.5" />
        </div>
      </div>

      <TextTabs
        v-if="isPhone"
        class="motion-section__toggler"
        :options="MOTION_OPTIONS"
        data-reveal
      />
      <TextToggler v-else class="motion-section__toggler" :options="MOTION_OPTIONS" data-reveal />
    </div>
  </section>
</template>

<style scoped>
.motion-section {
  display: grid;
  grid-template-columns: 40% 60%;
  row-gap: var(--section-gap);
  padding: var(--section-padding);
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
  font-weight: calc(100 + var(--weight-shift));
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
  font-weight: calc(500 + var(--weight-shift));
  line-height: normal;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.motion-section__subtitle {
  margin: 0;
  font-size: clamp(1.5rem, 2.1dvw, 2rem);
  font-weight: calc(100 + var(--weight-shift));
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
  flex-shrink: 0;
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
  font-weight: calc(400 + var(--weight-shift));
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

/* PHONE LAYOUT */
@media (width < 48rem) {
  .motion-section {
    display: flex;
    flex-direction: column;
    gap: var(--phone-gap);
    padding: var(--phone-space) 1rem;
  }

  .motion-section__label {
    padding: 0.375rem 0.5rem;
    font-size: 1.125rem;
  }

  /* SIDE PANEL BECOMES TOP STRIP */
  .motion-section__player-wrap {
    flex-direction: column;
    height: auto;
    border: var(--line-width) solid var(--color-ink);
  }

  .motion-section__side {
    flex: none;
    justify-content: flex-start;
    padding: 0.5rem 0.75rem;
    border: 0;
    border-bottom: var(--line-width) solid var(--color-ink);
  }

  .motion-section__side-text {
    flex-direction: row;
    margin: 0;
    font-size: 0.9375rem;
    font-weight: calc(300 + var(--weight-shift));
    letter-spacing: 0.18em;
  }

  .motion-section__side-line {
    display: inline;
  }

  .motion-section__player {
    height: auto;
    border: 0;
  }

  .motion-section__video {
    display: block;
    aspect-ratio: 359 / 340;
    height: auto;
  }

  .motion-section__triangle {
    width: 2.75rem;
  }

  .motion-section__pause {
    width: 2.25rem;
  }

  .motion-section__bar {
    align-items: center;
    padding-left: 0.75rem;
  }

  /* 44 TAP TARGET */
  .motion-section__mute {
    min-width: 2.75rem;
    min-height: 2.75rem;
    --media-button-icon-width: 1.125rem;
    --media-button-icon-height: 1.125rem;
  }

  .motion-section__info {
    gap: 1.25rem;
    padding-left: 0;
  }

  .motion-section__heading {
    gap: 0.25rem;
  }

  .motion-section__title {
    font-size: 1.25rem;
    letter-spacing: 0.1em;
  }

  .motion-section__subtitle {
    font-size: 1rem;
    letter-spacing: 0.1em;
  }

  .motion-section__toggler {
    width: 100%;
  }
}
</style>
