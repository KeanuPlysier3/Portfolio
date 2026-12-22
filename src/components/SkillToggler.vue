<script setup>
import { ref, onMounted } from 'vue'
import { SKILL_LIST } from '../data/lists.js'
import Arrow from './Arrow.vue'

//GROUP: REFS
const selected = ref(SKILL_LIST[Math.floor(SKILL_LIST.length / 2)]?.skills[0]?.title)

//GROUP: ELEMENTS
const scroller = ref(null)

//GROUP: SELECTION
// SCROLLS BUTTON TO CENTRE
function centreButton(button, behavior) {
  const list = scroller.value
  const top = button.offsetTop - list.clientHeight / 2 + button.offsetHeight / 2
  list.scrollTo({ top, behavior })
}

// SELECTS AND CENTRES SKILL
function selectSkill(title, e) {
  selected.value = title
  centreButton(e.currentTarget, 'smooth')
}

//GROUP: LIFECYCLE
// CENTRES ACTIVE SKILL
function centreActive() {
  const active = scroller.value.querySelector('.skill-toggler__button--active')
  if (active) centreButton(active, 'instant')
}

onMounted(centreActive)
</script>

<template>
  <div class="skill-toggler">
    <div class="skill-toggler__texts">
      <template v-for="group in SKILL_LIST" :key="group.title">
        <div
          v-for="skill in group.skills"
          :key="skill.title"
          class="skill-toggler__panel"
          :class="{ 'skill-toggler__panel--active': skill.title === selected }"
          :aria-hidden="skill.title !== selected"
        >
          <h3 class="skill-toggler__title">//{{ skill.title }}</h3>
          <!-- TRUSTED STATIC HTML ONLY -->
          <p class="skill-toggler__text" v-html="skill.text"></p>
          <a
            v-if="skill.link"
            class="skill-toggler__link"
            :href="skill.link"
            target="_blank"
            rel="noopener"
            :tabindex="skill.title === selected ? 0 : -1"
            ><span class="skill-toggler__link-text">View project</span
            ><span class="skill-toggler__arrow" aria-hidden="true"><Arrow /></span
          ></a>
        </div>
      </template>
    </div>

    <div class="skill-toggler__frame">
      <div ref="scroller" class="skill-toggler__scroller">
        <div v-for="group in SKILL_LIST" :key="group.title" class="skill-toggler__group">
          <h3 class="skill-toggler__group-title">{{ group.title }}</h3>
          <ul class="skill-toggler__list">
            <li v-for="skill in group.skills" :key="skill.title" class="skill-toggler__item">
              <button
                class="skill-toggler__button"
                :class="{ 'skill-toggler__button--active': skill.title === selected }"
                type="button"
                @click="selectSkill(skill.title, $event)"
              >
                {{ skill.title }}
              </button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.skill-toggler {
  --toggle-time: 0.35s;

  display: flex;
  align-items: stretch;
  /* DESIGN: 162PX GAPS AT 1512 */
  gap: 10.7dvw;
}

/* LEFT: SELECTED SKILL */
.skill-toggler__texts {
  display: grid;
  width: max(22.7dvw, 16rem);
  flex-shrink: 0;
}

/* FADES AND SLIDES OUT */
.skill-toggler__panel {
  grid-area: 1 / 1;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  opacity: 0;
  translate: 0 0.5rem;
  visibility: hidden;
  transition:
    opacity var(--toggle-time) ease,
    translate var(--toggle-time) ease,
    visibility 0s linear var(--toggle-time);
}

/* FADES AND SLIDES IN AFTER THE OLD ONE */
.skill-toggler__panel--active {
  opacity: 1;
  translate: 0 0;
  visibility: visible;
  transition:
    opacity var(--toggle-time) ease calc(var(--toggle-time) / 2),
    translate var(--toggle-time) ease calc(var(--toggle-time) / 2),
    visibility 0s;
}

.skill-toggler__title {
  font-size: 2.25rem;
  font-weight: calc(100 + var(--weight-shift));
  line-height: normal;
  text-transform: uppercase;
}

.skill-toggler__text {
  font-size: 1.25rem;
  font-weight: calc(300 + var(--weight-shift));
  line-height: normal;
  letter-spacing: 0.05em;
}

/* BLANK LINE BETWEEN SENTENCES */
.skill-toggler__text :deep(br) {
  content: '';
  display: block;
  margin-bottom: 1lh;
}

/* UNDERLINED LINK WITH ARROW */
.skill-toggler__link {
  display: inline-flex;
  align-items: baseline;
  gap: 0.375rem;
  align-self: flex-start;
  font-size: 1.25rem;
  font-weight: calc(300 + var(--weight-shift));
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.skill-toggler__link-text {
  text-decoration: underline;
  text-decoration-thickness: var(--line-width);
  text-underline-offset: 0.25em;
}

.skill-toggler__arrow {
  display: inline-block;
  transition: translate var(--toggle-time) ease;
}

/* ARROW NUDGES ON HOVER */
.skill-toggler__link:hover .skill-toggler__arrow {
  translate: 0.15em -0.15em;
}

/* RIGHT: FRAME TAKES TEXT HEIGHT */
.skill-toggler__frame {
  position: relative;
  width: max(24.7dvw, 14rem);
  flex-shrink: 0;
}

/* SCROLLING LIST WITH FADE */
.skill-toggler__scroller {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
  overflow-y: auto;
  scrollbar-width: none;
  mask-image: linear-gradient(to bottom, transparent, #000 30%, #000 70%, transparent);
}

/* LETS FIRST AND LAST ITEM CENTRE */
.skill-toggler__scroller::before,
.skill-toggler__scroller::after {
  content: '';
  flex-shrink: 0;
  height: 40%;
}

.skill-toggler__scroller::-webkit-scrollbar {
  display: none;
}

/* KEEPS GROUPS FROM SQUASHING */
.skill-toggler__group {
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  font-size: 1.5rem;
}

.skill-toggler__group-title {
  font-size: inherit;
  font-weight: calc(400 + var(--weight-shift));
  line-height: normal;
  text-transform: uppercase;
}

.skill-toggler__button {
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font-size: inherit;
  font-weight: calc(100 + var(--weight-shift));
  line-height: 1.4;
  text-align: left;
  cursor: pointer;
  transition: font-weight var(--toggle-time) ease;
}

.skill-toggler__button:hover {
  font-weight: calc(200 + var(--weight-shift));
}

.skill-toggler__button--active,
.skill-toggler__button--active:hover {
  font-weight: calc(400 + var(--weight-shift));
}

@media (prefers-reduced-motion: reduce) {
  .skill-toggler {
    --toggle-time: 0s;
  }
}
</style>
