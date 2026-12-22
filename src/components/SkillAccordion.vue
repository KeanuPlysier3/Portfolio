<script setup>
import { ref } from 'vue'
import {
  AccordionRoot,
  AccordionItem,
  AccordionHeader,
  AccordionTrigger,
  AccordionContent,
} from 'reka-ui'
import { SKILL_LIST } from '../data/lists.js'
import Arrow from './Arrow.vue'

//GROUP: GLOBALS
// DESIGN OPENS FRONTEND ON VUE 3
const START_GROUP = SKILL_LIST[1] ?? SKILL_LIST[0]

//GROUP: REFS
const openGroup = ref(START_GROUP?.title)
const selected = ref(START_GROUP?.skills[0]?.title)
const panel = ref(null)

//GROUP: SELECTION
// SHOWS SKILL IN THE PANEL
function selectSkill(title) {
  selected.value = title
  revealPanel()
}

// BRINGS PANEL BACK IF SCROLLED AWAY
function revealPanel() {
  const top = panel.value.getBoundingClientRect().top
  const barHeight = parseFloat(getComputedStyle(document.documentElement).fontSize) * 3.5
  if (top < barHeight) panel.value.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>

<template>
  <div class="skill-accordion">
    <!-- SELECTED SKILL, ALL STACKED SO HEIGHT STAYS -->
    <div ref="panel" class="skill-accordion__panel" aria-live="polite">
      <template v-for="group in SKILL_LIST" :key="group.title">
        <div
          v-for="skill in group.skills"
          :key="skill.title"
          class="skill-accordion__skill"
          :class="{ 'skill-accordion__skill--active': skill.title === selected }"
          :aria-hidden="skill.title !== selected"
        >
          <h3 class="skill-accordion__title">//{{ skill.title }}</h3>
          <!-- TRUSTED STATIC HTML ONLY -->
          <p class="skill-accordion__text" v-html="skill.text"></p>
          <a
            v-if="skill.link"
            class="skill-accordion__link"
            :href="skill.link"
            target="_blank"
            rel="noopener"
            :tabindex="skill.title === selected ? 0 : -1"
            ><span class="skill-accordion__link-text">View project</span
            ><span class="skill-accordion__arrow" aria-hidden="true"><Arrow /></span
          ></a>
        </div>
      </template>
    </div>

    <AccordionRoot v-model="openGroup" class="skill-accordion__groups" type="single" collapsible>
      <AccordionItem
        v-for="group in SKILL_LIST"
        :key="group.title"
        class="skill-accordion__group"
        :value="group.title"
      >
        <AccordionHeader class="skill-accordion__header">
          <AccordionTrigger class="skill-accordion__trigger">
            <span class="skill-accordion__group-title">{{ group.title }}</span>
            <span class="skill-accordion__sign" aria-hidden="true"></span>
          </AccordionTrigger>
        </AccordionHeader>

        <AccordionContent class="skill-accordion__content">
          <ul class="skill-accordion__list">
            <li v-for="skill in group.skills" :key="skill.title" class="skill-accordion__item">
              <button
                class="skill-accordion__button"
                :class="{ 'skill-accordion__button--active': skill.title === selected }"
                type="button"
                :aria-pressed="skill.title === selected"
                @click="selectSkill(skill.title)"
              >
                {{ skill.title }}
              </button>
            </li>
          </ul>
        </AccordionContent>
      </AccordionItem>
    </AccordionRoot>
  </div>
</template>

<style scoped>
.skill-accordion {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

/* BLACK PANEL, SKILLS STACKED IN ONE CELL */
.skill-accordion__panel {
  display: grid;
  padding: 1.25rem 1rem;
  border: var(--line-width) solid var(--color-ink);
  background: var(--color-ink);
  color: var(--color-paper);
  scroll-margin-top: calc(var(--phone-bar-height) + 1rem);
}

.skill-accordion__skill {
  grid-area: 1 / 1;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  opacity: 0;
  visibility: hidden;
  transition:
    opacity 0.3s ease,
    visibility 0s linear 0.3s;
}

.skill-accordion__skill--active {
  opacity: 1;
  visibility: visible;
  transition:
    opacity 0.3s ease 0.1s,
    visibility 0s;
}

.skill-accordion__title {
  margin: 0;
  font-size: 1.75rem;
  font-weight: calc(100 + var(--weight-shift));
  line-height: normal;
  text-transform: uppercase;
}

.skill-accordion__text {
  margin: 0;
  font-size: 0.875rem;
  font-weight: calc(300 + var(--weight-shift));
  line-height: var(--phone-leading);
  letter-spacing: var(--phone-tracking);
}

/* GAP BETWEEN SENTENCES */
.skill-accordion__text :deep(br) {
  content: '';
  display: block;
  margin-bottom: 0.5rem;
}

.skill-accordion__link {
  display: inline-flex;
  align-items: baseline;
  gap: 0.375rem;
  align-self: flex-start;
  padding-block: 0.5rem;
  color: inherit;
  font-size: 0.875rem;
  font-weight: calc(300 + var(--weight-shift));
  letter-spacing: 0.05em;
  text-decoration: none;
  text-transform: uppercase;
}

.skill-accordion__link-text {
  text-decoration: underline;
  text-decoration-thickness: var(--line-width);
  text-underline-offset: 0.25em;
}

/* GROUPS */
.skill-accordion__group {
  border-bottom: var(--line-width) solid var(--color-divider);
}

.skill-accordion__header {
  margin: 0;
}

/* 48 ROW */
.skill-accordion__trigger {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  min-height: 3rem;
  padding: 0;
  border: 0;
  background: none;
  color: var(--color-ink);
  font-size: 1rem;
  font-weight: calc(100 + var(--weight-shift));
  line-height: normal;
  text-align: left;
  text-transform: uppercase;
  cursor: pointer;
}

.skill-accordion__trigger[data-state='open'] {
  font-weight: calc(400 + var(--weight-shift));
}

/* PLUS TURNS INTO MINUS */
.skill-accordion__sign {
  position: relative;
  width: 0.875rem;
  height: 0.875rem;
  margin-right: 0.25rem;
}

.skill-accordion__sign::before,
.skill-accordion__sign::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 0;
  width: 100%;
  height: var(--line-width);
  background: currentColor;
  transition: rotate 0.3s ease;
}

.skill-accordion__sign::after {
  rotate: 90deg;
}

.skill-accordion__trigger[data-state='open'] .skill-accordion__sign::after {
  rotate: 0deg;
}

/* SLIDES OPEN */
.skill-accordion__content {
  overflow: hidden;
}

.skill-accordion__content[data-state='open'] {
  animation: accordion-open 0.3s ease;
}

.skill-accordion__content[data-state='closed'] {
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

.skill-accordion__list {
  margin: 0;
  padding: 0.25rem 0 0.75rem;
  list-style: none;
}

/* TALL ENOUGH TO TAP */
.skill-accordion__button {
  display: flex;
  align-items: center;
  width: 100%;
  min-height: 2.5rem;
  padding: 0;
  border: 0;
  background: none;
  color: var(--color-ink);
  font-size: 1.125rem;
  font-weight: calc(100 + var(--weight-shift));
  line-height: normal;
  text-align: left;
  cursor: pointer;
}

/* DOT BEFORE THE CHOSEN SKILL */
.skill-accordion__button--active {
  font-weight: calc(700 + var(--weight-shift));
}

.skill-accordion__button--active::before {
  content: '•';
  margin-right: 0.375rem;
}

/* REDUCED MOTION */
@media (prefers-reduced-motion: reduce) {
  .skill-accordion__skill,
  .skill-accordion__sign::before,
  .skill-accordion__sign::after {
    transition: none;
  }

  .skill-accordion__content[data-state] {
    animation: none;
  }
}
</style>
