<script setup>
import SOURCE from './EasedCluster.vue?raw'

//GROUP: PROPS
const props = defineProps({
  // TEXT ALIGN, LEFT OR RIGHT
  align: { type: String, default: 'left' },
  // SIDE OF PARENT, LEFT OR RIGHT
  position: { type: String, default: 'left' },
})

//GROUP: GLOBALS
// EASEDCLUSTER SOURCE LINES
const LINES = SOURCE.replace(/\r/g, '').trimEnd().split('\n')

// COPIES FOR SEAMLESS LOOP
const REPEATS = 2
</script>

<template>
  <div
    class="code"
    :class="[`code--align-${props.align}`, `code--${props.position}`]"
    aria-hidden="true"
    :style="{ '--lines': LINES.length }"
  >
    <div class="code__track">
      <template v-for="r in REPEATS" :key="r">
        <p class="code__line" v-for="(line, i) in LINES" :key="r + '-' + i">{{ line }}</p>
      </template>
    </div>
  </div>
</template>

<style scoped>
.code {
  --line-height: 1.875rem;
  --step-time: 1s;

  position: absolute;
  inset: 0 auto 0 0.46dvw;
  width: min(59.4375rem, 100%);
  overflow: hidden;
  color: var(--color-code);
  font-size: 1.5rem;
  font-weight: calc(100 + var(--weight-shift));
  line-height: var(--line-height);

  white-space: pre;
  pointer-events: none;
  user-select: none;
  mask-image: linear-gradient(to bottom, transparent, #000 20%, #000 80%, transparent);
}

/* RIGHT SIDE OF PARENT */
.code--right {
  inset: 0 0 0 auto;
}

.code--align-right {
  text-align: right;
}

/* STEPS ONE LINE AT A TIME */
.code__track {
  animation: code-scroll calc(var(--lines) * var(--step-time)) steps(var(--lines)) infinite;
}

.code__line {
  height: var(--line-height);
  overflow: hidden;
  text-overflow: clip;
}

@keyframes code-scroll {
  to {
    transform: translateY(calc(var(--lines) * var(--line-height) * -1));
  }
}

@media (prefers-reduced-motion: reduce) {
  .code__track {
    animation: none;
  }
}
</style>
