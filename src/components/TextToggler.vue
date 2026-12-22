<script setup>
import { ref } from 'vue'

//GROUP: PROPS
const props = defineProps({
  // LIST OF { title, text }
  options: { type: Array, required: true },
})

//GROUP: REFS
const selected = ref(props.options[0]?.title)
</script>

<template>
  <div class="text-toggler">
    <ul class="text-toggler__list">
      <li v-for="option in props.options" :key="option.title" class="text-toggler__item">
        <button
          class="text-toggler__button"
          :class="{ 'text-toggler__button--active': option.title === selected }"
          type="button"
          @click="selected = option.title"
        >
          {{ option.title }}
        </button>
      </li>
    </ul>

    <div class="text-toggler__texts">
      <p
        v-for="option in props.options"
        :key="option.title"
        class="text-toggler__text"
        :class="{ 'text-toggler__text--active': option.title === selected }"
        :aria-hidden="option.title !== selected"
        v-html="option.text"
      ></p>
    </div>
  </div>
</template>

<style scoped>
.text-toggler {
  --toggle-time: 0.35s;

  font-size: 1.25rem;
  line-height: normal;
  letter-spacing: 0.05em;
}

.text-toggler__list {
  display: flex;
  flex-direction: column;
  gap: 0.625rem;
  padding-bottom: 1.25rem;
  border-bottom: calc(var(--line-width) / 2) solid var(--color-ink);
}

.text-toggler__button {
  display: flex;
  align-items: center;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font-weight: calc(100 + var(--weight-shift));
  letter-spacing: inherit;
  text-transform: uppercase;
  cursor: pointer;
  transition: font-weight var(--toggle-time) ease;
}

/* SQUARE GROWS IN */
.text-toggler__button::before {
  content: '';
  width: 0;
  height: 0.3125rem;
  margin-right: 0;
  background: var(--color-ink);
  transition:
    width var(--toggle-time) ease,
    margin-right var(--toggle-time) ease;
}

.text-toggler__button:hover {
  font-weight: calc(200 + var(--weight-shift));
}

/* ACTIVE TAB WITH SQUARE */
.text-toggler__button--active,
.text-toggler__button--active:hover {
  font-weight: calc(300 + var(--weight-shift));
}

.text-toggler__button--active::before {
  width: 0.3125rem;
  margin-right: 0.3125rem;
}

.text-toggler__texts {
  display: grid;
  max-width: 30.8rem;
  margin-top: 1.25rem;
}

/* FADES AND SLIDES OUT */
.text-toggler__text {
  grid-area: 1 / 1;
  font-weight: calc(300 + var(--weight-shift));
  opacity: 0;
  translate: 0 0.5rem;
  visibility: hidden;
  transition:
    opacity var(--toggle-time) ease,
    translate var(--toggle-time) ease,
    visibility 0s linear var(--toggle-time);
}

/* FADES AND SLIDES IN AFTER THE OLD ONE */
.text-toggler__text--active {
  opacity: 1;
  translate: 0 0;
  visibility: visible;
  transition:
    opacity var(--toggle-time) ease calc(var(--toggle-time) / 2),
    translate var(--toggle-time) ease calc(var(--toggle-time) / 2),
    visibility 0s;
}

/* BLANK LINE BETWEEN SENTENCES */
.text-toggler__text :deep(br) {
  content: '';
  display: block;
  margin-bottom: 1lh;
}

@media (prefers-reduced-motion: reduce) {
  .text-toggler {
    --toggle-time: 0s;
  }
}
</style>
