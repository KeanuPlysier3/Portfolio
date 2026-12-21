<script setup>
import Sun from './Sun.vue'
</script>

<template>
  <nav class="nav" aria-label="Main">
    <ul class="nav__list">
      <li class="nav__item" data-reveal>
        <a class="nav__link nav__link--active" href="#about">About me</a>
      </li>
      <li class="nav__item" data-reveal><a class="nav__link" href="#projects">My work</a></li>
      <li class="nav__item" data-reveal><a class="nav__link" href="#contact">Contact</a></li>
      <li class="nav__item" data-reveal><a class="nav__link" href="/terminal">Terminal</a></li>
      <li class="nav__item" data-reveal>
        <button class="nav__toggle" type="button" aria-label="Toggle dark mode"><Sun /></button>
      </li>
    </ul>
  </nav>

  <p class="tagline" data-reveal>Developer with Design and UX experience.</p>
</template>

<style scoped>
.nav {
  position: absolute;
  top: 0;
  left: 2.25dvw;
}

/* CENTRES ITEMS IN THE TOP CELL ROW */
.nav__list {
  display: flex;
  align-items: center;
  margin-block: calc((var(--nav-cell) - 2rem) / 2);
}

.nav__link,
.nav__toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.3125rem;
  cursor: pointer;
  width: var(--nav-cell);
  font-size: 1.25rem;
  font-weight: 200;
  text-transform: uppercase;
  line-height: normal;
}

.nav__link--active {
  font-weight: 400;
}

.nav__link--active::before {
  content: '';
  width: 0.3125rem;
  height: 0.3125rem;
  background: var(--color-ink);
}

.nav__toggle {
  border: 0;
  background: none;
  cursor: pointer;
}

.tagline {
  position: absolute;
  top: 0;
  right: 0;
  display: flex;
  align-items: center;
  width: var(--nav-cell);
  height: var(--nav-cell);
  padding: 0.625rem 0.8125rem;
  background: var(--color-ink);
  color: var(--color-paper);
  font-size: 1.25rem;
  font-weight: 200;
  line-height: normal;
}
</style>
