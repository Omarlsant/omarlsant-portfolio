import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'

const splitVendorChunks = (id: string): string | undefined => {
  if (!id.includes('node_modules')) return undefined
  if (id.includes('swiper')) return 'vendor-swiper'
  if (id.includes('i18next')) return 'vendor-i18n'
  if (id.includes('react-icons')) return 'vendor-icons'
  if (id.includes('react') || id.includes('scheduler')) return 'vendor-react'
  return undefined
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  base: '/omarlsant-portfolio/',
  build: {
    rollupOptions: {
      output: {
        manualChunks: splitVendorChunks,
      },
    },
  },
})
