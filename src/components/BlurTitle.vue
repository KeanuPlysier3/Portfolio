<script setup>
//GROUP: PROPS
const props = defineProps({
  title1: { type: String, default: '' },
  title2: { type: String, default: '' },
  // HEADING LEVEL
  tag: { type: String, default: 'h1' },
})
</script>

<template>
  <component :is="props.tag" class="title">
    <span v-if="props.title1" class="title__word" data-reveal>{{ props.title1 }}</span>
    <br v-if="props.title2" />
    <span v-if="props.title2" class="title__word" data-reveal
      >{{ props.title2 }}<span class="title__caret"></span
    ></span>
  </component>
</template>

<style scoped>
.title {
  display: inline-block;
  font-size: clamp(4rem, 16.2dvw, 15.33rem);
  font-weight: calc(100 + var(--weight-shift));
  line-height: 0.877;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  white-space: nowrap;
}

/* BLURS WORD ON HOVER */
.title__word {
  display: inline-block;
  transition: filter 0.4s ease;
}

.title__word:hover {
  filter: blur(0.2rem);
}

/* BLINKING CARET */
.title__caret {
  display: inline-block;
  width: 0.0625rem;
  height: 0.81em;
  margin-left: 0.05em;
  background: var(--color-rule);
  animation: caret-blink 1s steps(1) infinite;
}

@keyframes caret-blink {
  50% {
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .title__word {
    transition: none;
  }

  .title__caret {
    animation: none;
  }
}
</style>
