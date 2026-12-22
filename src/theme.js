//GROUP: GLOBALS
const STORAGE_KEY = 'theme'
const REVEAL_DURATION = 700
let originX = 0
let originY = 0

//GROUP: THEME
// CHECKS CURRENT THEME
function isDark() {
  return document.documentElement.dataset.theme === 'dark'
}

// FLIPS THE THEME
function applyNextTheme() {
  const next = isDark() ? 'light' : 'dark'
  document.documentElement.dataset.theme = next
  localStorage.setItem(STORAGE_KEY, next)
}

//GROUP: REVEAL
// GROWS CIRCLE FROM SUN
function animateReveal() {
  const radius = Math.hypot(
    Math.max(originX, window.innerWidth - originX),
    Math.max(originY, window.innerHeight - originY),
  )
  document.documentElement.animate(
    {
      clipPath: [
        `circle(0 at ${originX}px ${originY}px)`,
        `circle(${radius}px at ${originX}px ${originY}px)`,
      ],
    },
    {
      duration: REVEAL_DURATION,
      easing: 'cubic-bezier(0.65, 0, 0.35, 1)',
      pseudoElement: '::view-transition-new(root)',
    },
  )
}

// TOGGLES THEME ON CLICK
export function toggleTheme(event) {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!document.startViewTransition || reduceMotion) {
    applyNextTheme()
    return
  }
  const rect = event.currentTarget.getBoundingClientRect()
  originX = rect.left + rect.width / 2
  originY = rect.top + rect.height / 2
  const transition = document.startViewTransition(applyNextTheme)
  transition.ready.then(animateReveal)
}
