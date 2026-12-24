<script setup>
import { ref } from 'vue'
import { PHOTO_LIST } from '../data/photos.js'
import PhotoLightbox from './PhotoLightbox.vue'

const props = defineProps({
  // NUMBER OF ROWS
  rows: { type: Number, default: 3 },
  // PHOTOS PER ROW
  perRow: { type: Number, default: 30 },
  // SLOWEST ROW IN REM PER SECOND
  speedMin: { type: Number, default: 1.5 },
  // FASTEST ROW IN REM PER SECOND
  speedMax: { type: Number, default: 6 },
})

const PHOTOS = PHOTO_LIST

const GAP_MIN = 0.9375
const GAP_MAX = 4
const OFFSET_MAX = 0
// PHOTO WIDTH IN REM, 4:3 OF MAX HEIGHT
const PHOTO_WIDTH = 15.75
const ROWS = buildRows()

//GROUP: REFS
const activeSrc = ref(null)

//GROUP: LIGHTBOX
// OPENS CLICKED PHOTO
function openPhoto(event) {
  if (event.target.tagName === 'IMG') activeSrc.value = event.target.src
}

// RANDOM NUMBER IN RANGE
function randomBetween(min, max) {
  return min + Math.random() * (max - min)
}

// PICKS RANDOM PHOTOS
function pickPhotos(amount) {
  const picked = []
  for (let i = 0; i < amount; i++) {
    const src = PHOTOS[Math.floor(Math.random() * PHOTOS.length)]
    picked.push({
      src,
      gap: `${randomBetween(GAP_MIN, GAP_MAX).toFixed(2)}rem`,
      offset: `${randomBetween(-OFFSET_MAX, OFFSET_MAX).toFixed(2)}rem`,
    })
  }
  return picked
}

// SPREADS SPEEDS EVENLY, SHUFFLED
function pickSpeeds(amount) {
  const speeds = []
  for (let i = 0; i < amount; i++) {
    const step = amount > 1 ? i / (amount - 1) : 0
    speeds.push(props.speedMin + step * (props.speedMax - props.speedMin))
  }
  for (let i = speeds.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const swap = speeds[i]
    speeds[i] = speeds[j]
    speeds[j] = swap
  }
  return speeds
}

// LENGTH OF ONE COPY IN REM
function rowLength(photos) {
  let length = 0
  for (const photo of photos) length += PHOTO_WIDTH + parseFloat(photo.gap)
  return length
}

// BUILDS EVERY ROW
function buildRows() {
  const rows = []
  if (!PHOTOS.length) return rows
  const speeds = pickSpeeds(props.rows)
  for (let i = 0; i < props.rows; i++) {
    const photos = pickPhotos(props.perRow)
    rows.push({
      photos,
      duration: `${(rowLength(photos) / speeds[i]).toFixed(1)}s`,
    })
  }
  return rows
}
</script>

<template>
  <div class="photo-grid" aria-hidden="true" @click="openPhoto">
    <PhotoLightbox v-model="activeSrc" />
    <div
      v-for="(row, r) in ROWS"
      :key="r"
      class="photo-grid__row"
      :style="{ '--duration': row.duration }"
    >
      <div class="photo-grid__track">
        <template v-for="copy in 2" :key="copy">
          <img
            v-for="(photo, i) in row.photos"
            :key="`${copy}-${i}`"
            class="photo-grid__photo"
            :src="photo.src"
            :style="{ '--gap': photo.gap, '--offset': photo.offset }"
            alt=""
            loading="lazy"
          />
        </template>
      </div>
    </div>
  </div>
</template>

<style scoped>
.photo-grid {
  /* DESIGN ROW HEIGHT, 189PX AT 1512 */
  --photo-height: clamp(6rem, 12.5dvw, 11.8125rem);

  display: flex;
  flex-direction: column;
  gap: 1rem;
  overflow: hidden;
  /* FADES OUT ON BOTH SIDES */
  mask-image: linear-gradient(to right, transparent, #000 15%, #000 70%, transparent);
}

/* LOOPS LEFT TO RIGHT */
.photo-grid__track {
  display: flex;
  align-items: center;
  width: max-content;
  animation: photo-grid-scroll var(--duration) linear infinite;
}

.photo-grid__photo {
  display: block;
  height: var(--photo-height);
  aspect-ratio: 4 / 3;
  width: auto;
  margin-right: var(--gap);
  translate: 0 var(--offset);
  object-fit: cover;
  filter: saturate(0);
  transition: filter 0.4s ease;
  cursor: zoom-in;
}

/* COLOUR BACK ON HOVER */
.photo-grid__photo:hover {
  filter: saturate(1);
}

@keyframes photo-grid-scroll {
  from {
    transform: translateX(-50%);
  }

  to {
    transform: translateX(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .photo-grid__track {
    animation: none;
  }

  .photo-grid__photo {
    transition: none;
  }
}
</style>
