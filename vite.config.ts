import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  base: '/omarlsant-portfolio/',
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-swiper': ['swiper', 'swiper/modules'],
          'vendor-i18n': ['i18next', 'i18next-browser-languagedetector'],
        },
      },
    },
  },
})
