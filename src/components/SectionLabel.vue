<script setup>
//GROUP: PROPS
const props = defineProps({
  left: { type: Boolean, default: false },
  right: { type: Boolean, default: false },
})
</script>

<template>
  <h2 class="section-label" :class="{ 'section-label--right': props.right }">
    <slot />
  </h2>
</template>

<style scoped>
.section-label {
  display: block;
  width: fit-content;
  margin: 0 0 0 1.98dvw;
  padding: 0.625rem;
  border: var(--line-width) solid var(--color-ink);
  font-size: 1.5rem;
  font-weight: calc(100 + var(--weight-shift));
  line-height: normal;
  text-transform: uppercase;
}

.section-label--right {
  margin: 0 0 0 auto;
}
</style>
