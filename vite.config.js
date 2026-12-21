import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

// MEDIA CHROME WEB COMPONENTS
function isMediaElement(tag) {
  return tag.startsWith('media-')
}

// https://vite.dev/config/
export default defineConfig({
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
