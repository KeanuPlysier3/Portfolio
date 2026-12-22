<script setup>
import Sun from './Sun.vue'
import { toggleTheme } from '../theme.js'
import { NAV_LIST } from '../data/lists.js'
import { activeHref } from '../navState.js'
</script>

<template>
  <nav class="nav" aria-label="Main">
    <ul class="nav__list">
      <li v-for="link in NAV_LIST" :key="link.label" class="nav__item" data-reveal>
        <a
          class="nav__link"
          :class="{ 'nav__link--active': link.href === activeHref }"
          :href="link.href"
          >{{ link.label }}</a
        >
      </li>
      <li class="nav__item" data-reveal>
        <button
          class="nav__toggle"
          type="button"
          aria-label="Toggle dark mode"
          @click="toggleTheme"
        >
          <Sun class="nav__sun" />
        </button>
      </li>
    </ul>
  </nav>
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
  font-weight: calc(200 + var(--weight-shift));
  text-transform: uppercase;
  line-height: normal;
}

.nav__link--active {
  font-weight: calc(400 + var(--weight-shift));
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
  color: inherit;
  cursor: pointer;
}

.nav__sun {
  transition: rotate 0.6s cubic-bezier(0.65, 0, 0.35, 1);
}

/* SUN SPINS ON HOVER */
.nav__toggle:hover .nav__sun,
.nav__toggle:focus-visible .nav__sun {
  rotate: 90deg;
}

/* REDUCED MOTION */
@media (prefers-reduced-motion: reduce) {
  .nav__sun {
    transition: none;
  }
}
</style>
