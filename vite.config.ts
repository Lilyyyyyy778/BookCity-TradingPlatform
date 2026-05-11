import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    allowedHosts: true
  },
  css: {
    preprocessorOptions: {
      less: {
        modifyVars: {
          '@brand-color': '#7e22ce',
          '@warning-color': '#f59e0b',
          '@error-color': '#ef4444',
          '@success-color': '#10b981',
          '@bg-color-container': '#ffffff',
          '@bg-color-secondarycontainer': '#f8fafc',
          '@text-color-primary': '#1f2937',
          '@text-color-secondary': '#6b7280'
        },
      },
    },
  },
})