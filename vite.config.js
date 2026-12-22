import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

const BASE = process.env.BASE_PATH ?? '/'

// MEDIA CHROME WEB COMPONENTS
function isMediaElement(tag) {
  return tag.startsWith('media-')
}

// CHUNK HOLDS P5
function holdsP5(chunk) {
  return chunk.type === 'chunk' && chunk.moduleIds.some(isP5Module)
}

// MODULE IS P5
function isP5Module(id) {
  return id.includes('/node_modules/p5/')
}

// BUILDS PRELOAD TAG
function preloadTag(chunk) {
  return {
    tag: 'link',
    attrs: { rel: 'modulepreload', crossorigin: true, href: BASE + chunk.fileName },
    injectTo: 'head',
  }
}

// PRELOADS P5 CHUNK
function addP5Preload(html, context) {
  if (!context.bundle) return []
  return Object.values(context.bundle).filter(holdsP5).map(preloadTag)
}

// FETCHES P5 WITH THE PAGE
function preloadP5() {
  return {
    name: 'preload-p5',
    transformIndexHtml: { order: 'post', handler: addP5Preload },
  }
}

// https://vite.dev/config/
export default defineConfig({
  // SUBFOLDER ON GITHUB PAGES
  base: BASE,
  plugins: [
    vue({
      template: {
        compilerOptions: {
          isCustomElement: isMediaElement,
        },
      },
    }),
    preloadP5(),
  ],
})
