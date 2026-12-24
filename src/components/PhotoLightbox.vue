<script setup>
import { ref, computed, watch } from 'vue'
import {
  DialogRoot,
  DialogPortal,
  DialogOverlay,
  DialogContent,
  DialogTitle,
  DialogClose,
  VisuallyHidden,
} from 'reka-ui'

//GROUP: PROPS
const model = defineModel({ type: String, default: null })

//GROUP: REFS
const shownSrc = ref('')

//GROUP: WATCHERS
watch(model, keepSource)

//GROUP: COMPUTED
const isOpen = computed(() => model.value !== null)

//GROUP: FUNCTIONS
// KEEPS PHOTO WHILE FADING OUT
function keepSource(src) {
  if (src) shownSrc.value = src
}

// CLEARS PHOTO ON CLOSE
function setOpen(open) {
  if (!open) model.value = null
}
</script>

<template>
  <DialogRoot :open="isOpen" @update:open="setOpen">
    <DialogPortal>
      <DialogOverlay class="lightbox__overlay" />
      <DialogContent class="lightbox__content" :aria-describedby="undefined">
        <VisuallyHidden>
          <DialogTitle>Photo</DialogTitle>
        </VisuallyHidden>
        <img class="lightbox__image" :src="shownSrc" alt="" />
        <DialogClose class="lightbox__close" aria-label="Close">
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
            <path d="M5 5L19 19M19 5L5 19" stroke="currentColor" stroke-width="1.5" fill="none" />
          </svg>
        </DialogClose>
      </DialogContent>
    </DialogPortal>
  </DialogRoot>
</template>

<style scoped>
.lightbox__overlay {
  position: fixed;
  inset: 0;
  z-index: 200;
  background: rgb(0 0 0 / 0.85);
}

.lightbox__content {
  position: fixed;
  top: 50%;
  left: 50%;
  z-index: 201;
  translate: -50% -50%;
  outline: none;
}

.lightbox__image {
  display: block;
  max-width: 90dvw;
  max-height: 85dvh;
  border: var(--line-width) solid var(--color-paper);
  object-fit: contain;
}

.lightbox__close {
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
  display: grid;
  place-items: center;
  width: 2.5rem;
  height: 2.5rem;
  padding: 0;
  border: var(--line-width) solid var(--color-ink);
  background: var(--color-paper);
  color: var(--color-ink);
  font-size: 0.875rem;
  font-weight: calc(300 + var(--weight-shift));
  letter-spacing: 0.1em;
  line-height: 1;
  text-transform: uppercase;
  cursor: pointer;
}

.lightbox__close:focus-visible {
  outline: var(--line-width) solid var(--color-paper);
  outline-offset: 0.25rem;
}

.lightbox__overlay[data-state='open'],
.lightbox__content[data-state='open'] {
  animation: lightbox-fade 0.3s ease;
}

.lightbox__overlay[data-state='closed'],
.lightbox__content[data-state='closed'] {
  animation: lightbox-fade 0.2s ease reverse;
}

@keyframes lightbox-fade {
  from {
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .lightbox__overlay,
  .lightbox__content {
    animation: none !important;
  }
}
</style>
