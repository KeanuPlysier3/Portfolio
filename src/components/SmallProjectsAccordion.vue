<script setup>
import { ref } from 'vue'
import {
  AccordionRoot,
  AccordionItem,
  AccordionHeader,
  AccordionTrigger,
  AccordionContent,
} from 'reka-ui'
import Arrow from './Arrow.vue'
import { MORE_CODE_LIST } from '../data/projects.js'

//GROUP: REFS
// FIRST PROJECT OPEN, LIKE THE DESIGN
const openProject = ref(MORE_CODE_LIST[0]?.title)
</script>

<template>
  <AccordionRoot v-model="openProject" class="small-accordion" type="single" collapsible>
    <AccordionItem
      v-for="project in MORE_CODE_LIST"
      :key="project.title"
      class="small-accordion__item"
      :value="project.title"
    >
      <AccordionHeader class="small-accordion__header">
        <AccordionTrigger class="small-accordion__trigger">
          <span class="small-accordion__name">{{ project.title }}</span>
          <span class="small-accordion__sign" aria-hidden="true"></span>
        </AccordionTrigger>
      </AccordionHeader>

      <AccordionContent class="small-accordion__content">
        <!-- WHOLE COVER IS THE LINK -->
        <a class="small-accordion__cover" :href="project.link" target="_blank" rel="noopener">
          <span class="small-accordion__cta"
            >Check it out <Arrow class="small-accordion__cta-arrow"
          /></span>
        </a>
        <div class="small-accordion__info">
          <p class="small-accordion__title">{{ project.title }}</p>
          <p class="small-accordion__subtitle">{{ project.subtitle }} · {{ project.year }}</p>
          <p class="small-accordion__tags">{{ project.tags.join(' - ') }}</p>
          <a class="small-accordion__link" :href="project.link" target="_blank" rel="noopener"
            >View project <Arrow
          /></a>
        </div>
      </AccordionContent>
    </AccordionItem>
  </AccordionRoot>
</template>

<style scoped>
.small-accordion {
  border: var(--line-width) solid var(--color-ink);
  color: var(--color-ink);
}

.small-accordion__item {
  border-bottom: var(--line-width) solid var(--color-ink);
}

.small-accordion__item:last-child {
  border-bottom: 0;
}

.small-accordion__header {
  margin: 0;
}

/* 52 ROW */
.small-accordion__trigger {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  width: 100%;
  min-height: 3.25rem;
  padding: 0 0.75rem;
  border: 0;
  background: none;
  color: inherit;
  font-size: 0.9375rem;
  font-weight: calc(300 + var(--weight-shift));
  line-height: normal;
  text-align: left;
  text-transform: uppercase;
  cursor: pointer;
}

.small-accordion__trigger[data-state='open'] {
  font-weight: calc(500 + var(--weight-shift));
}

.small-accordion__name {
  flex: 1;
  min-width: 0;
}

/* PLUS TURNS INTO MINUS */
.small-accordion__sign {
  position: relative;
  flex-shrink: 0;
  width: 0.625rem;
  height: 0.625rem;
}

.small-accordion__sign::before,
.small-accordion__sign::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 0;
  width: 100%;
  height: var(--line-width);
  background: currentColor;
  transition: rotate 0.3s ease;
}

.small-accordion__sign::after {
  rotate: 90deg;
}

.small-accordion__trigger[data-state='open'] .small-accordion__sign::after {
  rotate: 0deg;
}

/* SLIDES OPEN */
.small-accordion__content {
  overflow: hidden;
}

.small-accordion__content[data-state='open'] {
  animation: accordion-open 0.3s ease;
}

.small-accordion__content[data-state='closed'] {
  animation: accordion-close 0.3s ease;
}

@keyframes accordion-open {
  from {
    height: 0;
  }

  to {
    height: var(--reka-accordion-content-height);
  }
}

@keyframes accordion-close {
  from {
    height: var(--reka-accordion-content-height);
  }

  to {
    height: 0;
  }
}

/* GREEN COVER */
.small-accordion__cover {
  display: grid;
  place-items: center;
  height: 10.625rem;
  border-block: var(--line-width) solid var(--color-ink);
  background: var(--color-accent);
  color: var(--color-on-accent);
  text-decoration: none;
}

.small-accordion__cta {
  font-size: clamp(1.5rem, 7.6dvw, 1.875rem);
  font-weight: calc(500 + var(--weight-shift));
  line-height: normal;
  text-transform: uppercase;
  white-space: nowrap;
  filter: blur(0.066rem);
}

.small-accordion__cover:focus-visible {
  outline: var(--line-width) solid var(--color-ink);
  outline-offset: -0.375rem;
}

/* INFO */
.small-accordion__info {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
  padding: 1rem 0.75rem 1.25rem;
  line-height: 1.45;
  letter-spacing: var(--phone-tracking);
  text-transform: uppercase;
}

.small-accordion__title,
.small-accordion__subtitle,
.small-accordion__tags {
  margin: 0;
}

.small-accordion__title {
  font-size: 1rem;
  font-weight: calc(300 + var(--weight-shift));
}

.small-accordion__subtitle {
  font-size: 1rem;
  font-weight: calc(700 + var(--weight-shift));
}

.small-accordion__tags {
  margin-top: 0.25rem;
  font-size: 0.75rem;
  font-weight: calc(100 + var(--weight-shift));
}

/* ARROW NEXT TO CTA */
.small-accordion__cta-arrow {
  margin-left: 0.25em;
}

/* PLAIN PROJECT LINK */
.small-accordion__link {
  display: inline-flex;
  align-self: flex-start;
  align-items: center;
  gap: 0.25rem;
  margin-top: 0.375rem;
  padding-block: 0.5rem;
  color: inherit;
  font-size: 0.875rem;
  font-weight: calc(400 + var(--weight-shift));
  text-decoration: underline;
  text-decoration-thickness: var(--line-width);
  text-underline-offset: 0.2em;
  text-transform: uppercase;
}

/* REDUCED MOTION */
@media (prefers-reduced-motion: reduce) {
  .small-accordion__sign::before,
  .small-accordion__sign::after {
    transition: none;
  }

  .small-accordion__content[data-state] {
    animation: none;
  }
}
</style>
