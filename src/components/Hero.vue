<script setup>
import Nav from './Nav.vue'
import EasedCluster from './EasedCluster.vue'
import BlurTitle from './BlurTitle.vue'
import CodeText from './CodeText.vue'
</script>

<template>
  <div class="hero">
    <EasedCluster :line-width="0.2" :opacity="0.45" :origin-x="1" />
    <CodeText />
    <Nav />

    <section class="hero__content">
      <BlurTitle class="hero__title" title1="Keanu" title2="Plysier" />

      <ul class="hero__tags">
        <li class="hero__tag" data-reveal>//Keanu Plysier</li>
        <li class="hero__tag" data-reveal>//Devine student</li>
        <li class="hero__tag" data-reveal>//Computer science</li>
      </ul>
    </section>

    <a class="hero__scroll" data-reveal href="#about" aria-label="Scroll to about me">
      <svg
        width="50"
        height="44"
        viewBox="0 0 50 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M25 44L3.19049e-08 -4.37114e-06L50 0L25 44Z" fill="currentColor" />
      </svg>
    </a>
  </div>
</template>

<style scoped>
.hero {
  position: relative;
  height: 100dvh;
  min-height: 40rem;
  overflow: hidden;
  border-bottom: var(--line-width) solid var(--color-rule);
}

/* FINE GRID, LOWEST LAYER */
.hero::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -2;
  background-image:
    linear-gradient(to right, var(--color-grid) var(--line-width), transparent var(--line-width)),
    linear-gradient(to bottom, var(--color-grid) var(--line-width), transparent var(--line-width));
  background-size: var(--grid-cell) var(--grid-cell);
  pointer-events: none;
}

.hero__content {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 0 1.98dvw 7.64dvh;
  pointer-events: none;
}

/* LETS CLICKS REACH THE NAV */
.hero__title,
.hero__tags {
  pointer-events: auto;
}

.hero__title {
  align-self: flex-start;
  margin: 0 0 auto 0.25rem;
  margin-top: 29.8dvh;
}

.hero__tags {
  font-size: 1.5rem;
  font-weight: 200;
  line-height: normal;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.hero__scroll {
  position: absolute;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: var(--nav-cell);
  height: var(--nav-cell);
  color: var(--color-ink);
}
</style>
