import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: (id) => {
          // Keep framer-motion in its own chunk
          if (id.includes('framer-motion')) return 'framer-motion';
          // Keep react and react-dom together
          if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) return 'react-vendor';
          // Keep react-router in its own chunk
          if (id.includes('react-router')) return 'router';
          // Keep lucide-react in its own chunk so it tree-shakes better
          if (id.includes('lucide-react')) return 'lucide';
          // Keep fontsource fonts in CSS, no JS chunk needed
        }
      }
    }
  }
})
