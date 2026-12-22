//GROUP: GLOBALS
let p5Promise = null
let observer = null
let pending = 0
let resolveReady = null
const sketches = new Map()

//GROUP: LOADING
// TAKES DEFAULT EXPORT
function takeDefault(module) {
  return module.default
}

// LOADS P5 ONCE
export function loadP5() {
  if (!p5Promise) p5Promise = import('p5').then(takeDefault)
  return p5Promise
}

//GROUP: VISIBILITY
// LOOPS ONLY VISIBLE SKETCHES
function onIntersect(entries) {
  for (const entry of entries) {
    const p = sketches.get(entry.target)
    if (!p) continue
    if (entry.isIntersecting) p.loop()
    else p.noLoop()
  }
}

// STARTS WATCHING SKETCH
export function watchSketch(element, p) {
  if (!observer) observer = new IntersectionObserver(onIntersect, { rootMargin: '10% 0px' })
  sketches.set(element, p)
  observer.observe(element)
}

// STOPS WATCHING SKETCH
export function unwatchSketch(element) {
  if (!element) return
  observer?.unobserve(element)
  sketches.delete(element)
}

//GROUP: READINESS
// STORES PROMISE RESOLVER
function captureResolve(resolve) {
  resolveReady = resolve
}

// COUNTS A SKETCH TO WAIT FOR
export function expectSketch() {
  pending++
}

// MARKS FIRST FRAME DONE
export function sketchDrawn() {
  pending--
  if (pending <= 0 && resolveReady) resolveReady()
}

// RESOLVES WHEN ALL DRAWN
export function whenSketchesReady() {
  if (pending <= 0) return Promise.resolve()
  return new Promise(captureResolve)
}
