<script setup>
import { ref } from 'vue'
import {
  DialogRoot,
  DialogTrigger,
  DialogPortal,
  DialogOverlay,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from 'reka-ui'
import Sun from './Sun.vue'
import { toggleTheme } from '../theme.js'
import { NAV_LIST, SOCIAL_LIST, EMAIL } from '../data/lists.js'
import { activeHref } from '../navState.js'

//GROUP: GLOBALS
// SECTION TO SCROLL TO AFTER CLOSING
let pendingTarget = null

//GROUP: REFS
const isOpen = ref(false)

//GROUP: NAVIGATION
// CLOSES MENU BEFORE JUMPING
function goTo(event) {
  const href = event.currentTarget.getAttribute('href')
  if (!href.startsWith('#')) return
  event.preventDefault()
  pendingTarget = href
  isOpen.value = false
}

// SCROLLS ONCE MENU IS GONE
function scrollToTarget(event) {
  if (!pendingTarget) return
  event.preventDefault()
  document.querySelector(pendingTarget)?.scrollIntoView()
  history.replaceState(null, '', pendingTarget)
  pendingTarget = null
}
</script>

<template>
  <DialogRoot v-model:open="isOpen">
    <div class="phone-bar">
      <button
        class="phone-bar__button phone-bar__button--theme"
        type="button"
        aria-label="Toggle dark mode"
        @click="toggleTheme"
      >
        <Sun class="phone-bar__sun" />
      </button>

      <DialogTrigger class="phone-bar__button">
        <span class="phone-bar__label">Menu</span>
        <svg class="phone-bar__icon" width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M2 6H18M2 10H18M2 14H18" stroke="currentColor" stroke-width="1.2" />
        </svg>
      </DialogTrigger>
    </div>

    <DialogPortal>
      <DialogOverlay class="phone-menu__overlay" />
      <DialogContent class="phone-menu" @close-auto-focus="scrollToTarget">
        <div class="phone-bar phone-bar--menu">
          <DialogTitle class="phone-bar__label phone-bar__title">Menu</DialogTitle>
          <DialogClose class="phone-bar__button">
            <span class="phone-bar__label">Close</span>
            <svg
              class="phone-bar__icon"
              width="20"
              height="20"
              viewBox="0 0 20 20"
              aria-hidden="true"
            >
              <path d="M4 4L16 16M16 4L4 16" stroke="currentColor" stroke-width="1.2" />
            </svg>
          </DialogClose>
        </div>
        <DialogDescription class="visually-hidden">Jump to a section of the site</DialogDescription>

        <nav class="phone-menu__nav" aria-label="Main">
          <ul class="phone-menu__list">
            <li v-for="link in NAV_LIST" :key="link.label" class="phone-menu__item">
              <a
                class="phone-menu__link"
                :class="{ 'phone-menu__link--active': link.href === activeHref }"
                :href="link.href"
                @click="goTo"
                >{{ link.label }}</a
              >
            </li>
          </ul>
        </nav>

        <div class="phone-menu__contact">
          <a class="phone-menu__small-link" :href="'mailto:' + EMAIL">{{ EMAIL }}</a>
          <ul class="phone-menu__socials">
            <li v-for="link in SOCIAL_LIST" :key="link.label" class="phone-menu__social">
              <a class="phone-menu__small-link" :href="link.href" target="_blank" rel="noopener">{{
                link.label
              }}</a>
            </li>
          </ul>
        </div>
      </DialogContent>
    </DialogPortal>
  </DialogRoot>
</template>

<style scoped>
/* FIXED TOP BAR */
.phone-bar {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  height: var(--phone-bar-height);
  padding: 0 0.5rem 0 1rem;
  border-bottom: var(--line-width) solid var(--color-ink);
  background: var(--color-paper);
  color: var(--color-ink);
}

/* SAME BAR INSIDE THE MENU */
.phone-bar--menu {
  position: static;
  flex-shrink: 0;
}

/* 44 TAP TARGET */
.phone-bar__button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.375rem;
  min-width: 2.75rem;
  height: 2.75rem;
  padding: 0 0.625rem;
  border: 0;
  background: none;
  color: inherit;
  cursor: pointer;
}

.phone-bar__button--theme {
  margin-left: -0.625rem;
}

.phone-bar__sun {
  width: 1.5rem;
  height: 1.5rem;
  transition: rotate 0.6s cubic-bezier(0.65, 0, 0.35, 1);
}

/* SUN TURNS ON PRESS */
.phone-bar__button--theme:active .phone-bar__sun {
  rotate: 90deg;
}

.phone-bar__label {
  font-size: 0.75rem;
  font-weight: calc(200 + var(--weight-shift));
  line-height: normal;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.phone-bar__title {
  margin: 0;
}

.phone-bar__icon {
  width: 1.25rem;
  height: 1.25rem;
}

/* MENU SHEET */
.phone-menu__overlay {
  position: fixed;
  inset: 0;
  z-index: 60;
  background: var(--color-paper);
}

.phone-menu {
  position: fixed;
  inset: 0;
  z-index: 61;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  background: var(--color-paper);
  color: var(--color-ink);
  outline: none;
}

.phone-menu[data-state='open'] {
  animation: menu-in 0.35s cubic-bezier(0.65, 0, 0.35, 1);
}

.phone-menu[data-state='closed'] {
  animation: menu-out 0.25s ease-in;
}

.phone-menu__overlay[data-state='closed'] {
  animation: menu-out 0.25s ease-in;
}

@keyframes menu-in {
  from {
    opacity: 0;
    translate: 0 -1rem;
  }
}

@keyframes menu-out {
  to {
    opacity: 0;
  }
}

.phone-menu__nav {
  padding: 1rem 1rem 0;
}

.phone-menu__list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.phone-menu__item {
  border-bottom: var(--line-width) solid var(--color-divider);
}

.phone-menu__link {
  display: block;
  padding: 0.875rem 0;
  color: inherit;
  font-size: clamp(2rem, 9.7dvw, 2.375rem);
  font-weight: calc(100 + var(--weight-shift));
  line-height: normal;
  text-decoration: none;
  text-transform: uppercase;
}

.phone-menu__link--active {
  font-weight: calc(300 + var(--weight-shift));
}

/* CONTACT AT THE BOTTOM */
.phone-menu__contact {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
  margin-top: auto;
  padding: 2.5rem 1rem 2rem;
}

.phone-menu__socials {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 1.25rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.phone-menu__small-link {
  display: inline-block;
  padding-block: 0.25rem;
  color: inherit;
  font-size: 0.8125rem;
  font-weight: calc(300 + var(--weight-shift));
  text-decoration: none;
}

/* REDUCED MOTION */
@media (prefers-reduced-motion: reduce) {
  .phone-bar__sun {
    transition: none;
  }

  .phone-menu[data-state],
  .phone-menu__overlay[data-state] {
    animation: none;
  }
}
</style>
