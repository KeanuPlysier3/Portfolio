//GROUP: GLOBALS
let p5Promise = null
let observer = null
let pending = 0
let resolveReady = null
const sketches = new Map()
const waiting = new Map()
let seenObserver = null

//GROUP: LOADING
// TAKES P5, NO FRIENDLY ERRORS
function takeDefault(module) {
  module.default.disableFriendlyErrors = true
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
  seenObserver?.unobserve(element)
  waiting.delete(element)
  if (!element) return
  observer?.unobserve(element)
  sketches.delete(element)
}

// RESOLVES WHEN SEEN
function onFirstSeen(entries) {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue
    seenObserver.unobserve(entry.target)
    const resolve = waiting.get(entry.target)
    waiting.delete(entry.target)
    if (resolve) resolve()
  }
}

// REGISTERS ELEMENT TO WAIT FOR
function registerWait(element, resolve) {
  waiting.set(element, resolve)
  seenObserver.observe(element)
}

// WAITS UNTIL NEAR SCREEN
export function whenVisible(element) {
  if (!seenObserver) seenObserver = new IntersectionObserver(onFirstSeen, { rootMargin: '200px' })
  return new Promise(registerWait.bind(null, element))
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
