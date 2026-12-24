<script setup>
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'
import { loadP5, watchSketch, unwatchSketch, expectSketch, sketchDrawn } from '../sketches.js'

//GROUP: PROPS
const props = defineProps({
  // MAX CORNER DRIFT IN PX
  wobble: { type: Number, default: 40 },
  // CORNER SPREAD PER WIDTH
  clusterReach: { type: Number, default: 0.8 },
  // FRAMES PER SECOND
  frameRate: { type: Number, default: 30 },
  // MAX TURN PER FRAME
  turnSpeed: { type: Number, default: 0.005 },
  // TRIANGLE COUNT
  triangleAmount: { type: Number, default: 15 },
  // WIDTH, NULL FILLS
  width: { type: Number, default: null },
  // HEIGHT, NULL FILLS
  height: { type: Number, default: null },
  // STROKE COLOUR
  color: { type: String, default: null },
  // STROKE WEIGHT
  lineWidth: { type: Number, default: 0.2 },
  // STROKE OPACITY
  opacity: { type: Number, default: 1 },
  // ORIGIN X FRACTION
  originX: { type: Number, default: 0.9 },
  // ORIGIN Y FRACTION
  originY: { type: Number, default: 0.5 },
})

//GROUP: GLOBALS
// DRIFT SPEED
const SPEED = 0.01
let instance = null
let hasDrawn = false
let isGone = false
let resizeWatcher = null
let triangles = []
let angles = []

//GROUP: REFS
const container = ref(null)

//GROUP: WATCHERS
watch(() => props.frameRate, updateFrameRate)
watch(() => [props.triangleAmount, props.clusterReach], buildTriangles)
watch(() => [props.width, props.height], resize)

//GROUP: TRIANGLES
// BUILDS TRIANGLES
function buildTriangles() {
  if (!instance) return
  const p = instance
  const reach = p.width * props.clusterReach
  triangles = []
  angles = []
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
    angles.push(p.random(p.TWO_PI))
  }
}

// DRIFTS A CORNER
function noisyPoint(pt, id) {
  const p = instance
  const time = p.frameCount * SPEED
  const dx = (p.noise(id * 10, time) - 0.5) * 2 * props.wobble
  const dy = (p.noise(id * 10 + 5, time) - 0.5) * 2 * props.wobble
  return [pt[0] + dx, pt[1] + dy]
}

//GROUP: CANVAS
// GETS CANVAS SIZE
function canvasSize() {
  return [props.width ?? container.value.clientWidth, props.height ?? container.value.clientHeight]
}

// RESIZES, KEEPS SHAPES
function resize() {
  if (!instance) return
  const [width, height] = canvasSize()
  if (width === instance.width && height === instance.height) return
  const widthChanged = width !== instance.width
  instance.resizeCanvas(width, height)
  if (widthChanged) buildTriangles()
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
  buildTriangles()
}

// DRAWS A FRAME
function draw() {
  const p = instance
  const stroke = p.color(strokeColor())
  stroke.setAlpha(props.opacity * 255)

  p.noFill()
  p.stroke(stroke)
  p.strokeWeight(props.lineWidth)
  p.clear()
  p.translate(p.width * props.originX, p.height * props.originY)

  for (let i = 0; i < triangles.length; i++) {
    const t = triangles[i]
    angles[i] += (p.noise(1000 + i * 50, p.frameCount * 0.005) - 0.5) * 2 * props.turnSpeed

    p.push()
    p.rotate(angles[i])
    const a = noisyPoint(t[0], i * 3)
    const b = noisyPoint(t[1], i * 3 + 1)
    const c = noisyPoint(t[2], i * 3 + 2)
    p.triangle(a[0], a[1], b[0], b[1], c[0], c[1])
    p.pop()
  }
  markDrawn()
}

// BINDS P5 HOOKS
function sketch(p) {
  instance = p
  p.setup = setup
  p.draw = draw
}

//GROUP: LIFECYCLE
// MARKS FIRST FRAME
function markDrawn() {
  if (hasDrawn) return
  hasDrawn = true
  sketchDrawn()
}

// STARTS SKETCH
async function mountSketch() {
  expectSketch()
  const p5 = await loadP5()
  if (isGone) return markDrawn()
  new p5(sketch, container.value)
  watchSketch(container.value, instance)
  resizeWatcher = new ResizeObserver(resize)
  resizeWatcher.observe(container.value)
}

// STOPS SKETCH
function unmountSketch() {
  isGone = true
  unwatchSketch(container.value)
  resizeWatcher?.disconnect()
  markDrawn()
  instance?.remove()
  instance = null
}

onMounted(mountSketch)
onBeforeUnmount(unmountSketch)
</script>

<template>
  <div ref="container" class="eased-cluster" aria-hidden="true"></div>
</template>

<style scoped>
.eased-cluster {
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
}

.eased-cluster :deep(canvas) {
  display: block;
}
</style>
