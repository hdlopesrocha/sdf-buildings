import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  // Relative asset URLs keep the same build usable at the domain root and
  // under the /sdf-buildings/ path used by GitHub Pages.
  base: './',
  plugins: [vue()],
})
