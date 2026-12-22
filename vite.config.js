import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

// MEDIA CHROME WEB COMPONENTS
function isMediaElement(tag) {
  return tag.startsWith('media-')
}

// https://vite.dev/config/
export default defineConfig({
  // SUBFOLDER ON GITHUB PAGES
  base: process.env.BASE_PATH ?? '/',
  plugins: [
    vue({
      template: {
        compilerOptions: {
          isCustomElement: isMediaElement,
        },
      },
    }),
  ],
})
