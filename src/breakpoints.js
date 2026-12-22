import { ref } from 'vue'

//GROUP: QUERIES
// SAME BREAKPOINT AS THE CSS
const PHONE_QUERY = '(width < 48rem)'
const TOUCH_QUERY = '(hover: none) and (pointer: coarse)'
const PHONE_LIST = window.matchMedia(PHONE_QUERY)
const TOUCH_LIST = window.matchMedia(TOUCH_QUERY)

//GROUP: STATE
export const isPhone = ref(PHONE_LIST.matches)
export const isTouch = ref(TOUCH_LIST.matches)

//GROUP: LISTENERS
// SYNCS PHONE STATE
function updatePhone(event) {
  isPhone.value = event.matches
}

// SYNCS TOUCH STATE
function updateTouch(event) {
  isTouch.value = event.matches
}

PHONE_LIST.addEventListener('change', updatePhone)
TOUCH_LIST.addEventListener('change', updateTouch)
