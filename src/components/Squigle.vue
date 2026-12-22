<script setup>
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'
import {
  loadP5,
  watchSketch,
  unwatchSketch,
  expectSketch,
  sketchDrawn,
  whenVisible,
} from '../sketches.js'

//GROUP: PROPS
const props = defineProps({
  // TRIANGLE COUNT
  triangleAmount: { type: Number, default: 10 },
  // CORNER SPREAD PER WIDTH
  clusterRange: { type: Number, default: 0.2 },
  // MOUSE REACH PER WIDTH
  radius: { type: Number, default: 0.75 },
  // PULL OF CLOSEST CORNERS
  maxPull: { type: Number, default: 1 },
  // MIN PX TO MOUSE
  gap: { type: Number, default: 10 },
  // FRAMES PER SECOND
  frameRate: { type: Number, default: 10 },
  // WIDTH, NULL FILLS
  width: { type: Number, default: null },
  // HEIGHT, NULL FILLS
  height: { type: Number, default: null },
  // STROKE COLOUR
  color: { type: String, default: null },
  // STROKE WEIGHT
  lineWidth: { type: Number, default: 1 },
  // STROKE OPACITY
  opacity: { type: Number, default: 1 },
  // ORIGIN X FRACTION
  originX: { type: Number, default: 0.5 },
  // ORIGIN Y FRACTION
  originY: { type: Number, default: 0.5 },
  // WAITS UNTIL NEAR SCREEN
  lazy: { type: Boolean, default: true },
})

//GROUP: GLOBALS
let instance = null
let hasDrawn = false
let isGone = false
let isCounted = false

//GROUP: REFS
const container = ref(null)

//GROUP: WATCHERS
watch(() => props.frameRate, updateFrameRate)
watch(() => [props.width, props.height], resize)

//GROUP: TRIANGLES
// BUILDS NEW TRIANGLES
function buildTriangles() {
  const p = instance
  const reach = p.width * props.clusterRange
  const triangles = []
  for (let i = 0; i < props.triangleAmount; i++) {
    const t = []
    for (let j = 0; j < 3; j++) {
      t.push([p.random(-reach, reach), p.random(-reach, reach)])
    }
    const cx = (t[0][0] + t[1][0] + t[2][0]) / 3
    const cy = (t[0][1] + t[1][1] + t[2][1]) / 3
    for (const pt of t) {
      pt[0] -= cx
      pt[1] -= cy
    }
    triangles.push(t)
  }
  return triangles
}

// PULLS CORNER TO MOUSE
function pullCorner(pt, mx, my) {
  const radius = instance.width * props.radius
  const dx = mx - pt[0]
  const dy = my - pt[1]
  const d = Math.sqrt(dx * dx + dy * dy)
  if (d >= radius || d <= props.gap) return

  const strength = props.maxPull * Math.pow(1 - d / radius, 2)
  const newD = Math.max(d * (1 - strength), props.gap)
  pt[0] = mx - (dx / d) * newD
  pt[1] = my - (dy / d) * newD
}

//GROUP: CANVAS
// GETS CANVAS SIZE
function canvasSize() {
  return [props.width ?? container.value.clientWidth, props.height ?? container.value.clientHeight]
}

// RESIZES CANVAS
function resize() {
  instance?.resizeCanvas(...canvasSize())
}

// UPDATES FRAME RATE
function updateFrameRate() {
  instance?.frameRate(props.frameRate)
}

//GROUP: COLOUR
// PROP OR THEME INK
function strokeColor() {
  return props.color ?? getComputedStyle(container.value).color
}

//GROUP: SKETCH
// SETS UP CANVAS
function setup() {
  instance.createCanvas(...canvasSize())
  instance.frameRate(props.frameRate)
}

// DRAWS A FRAME
function draw() {
  const p = instance
  const stroke = p.color(strokeColor())
  stroke.setAlpha(props.opacity * 255)
  const ox = p.width * props.originX
  const oy = p.height * props.originY

  p.clear()
  p.noFill()
  p.stroke(stroke)
  p.strokeWeight(props.lineWidth)
  p.translate(ox, oy)

  // MOUSE FROM ORIGIN
  const mx = p.mouseX - ox
  const my = p.mouseY - oy

  for (const t of buildTriangles()) {
    for (const pt of t) pullCorner(pt, mx, my)
    p.triangle(t[0][0], t[0][1], t[1][0], t[1][1], t[2][0], t[2][1])
  }
  markDrawn()
}

// BINDS P5 HOOKS
function sketch(p) {
  instance = p
  p.setup = setup
  p.draw = draw
  p.windowResized = resize
}

//GROUP: LIFECYCLE
// MARKS FIRST FRAME
function markDrawn() {
  if (hasDrawn) return
  hasDrawn = true
  if (isCounted) sketchDrawn()
}

// STARTS SKETCH
async function mountSketch() {
  if (props.lazy) await whenVisible(container.value)
  else {
    isCounted = true
    expectSketch()
  }
  if (isGone) return
  const p5 = await loadP5()
  if (isGone) return markDrawn()
  new p5(sketch, container.value)
  watchSketch(container.value, instance)
}

// STOPS SKETCH
function unmountSketch() {
  isGone = true
  unwatchSketch(container.value)
  markDrawn()
  instance?.remove()
  instance = null
}

onMounted(mountSketch)
onBeforeUnmount(unmountSketch)
</script>

<template>
  <div ref="container" class="squigle" aria-hidden="true"></div>
</template>

<style scoped>
.squigle {
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.squigle :deep(canvas) {
  display: block;
}
</style>
