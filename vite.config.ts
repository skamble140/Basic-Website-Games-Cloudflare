import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: '/', // Use relative paths for deployment (works for both Vercel and Netlify)
  plugins: [
    react(),
  ],
  resolve: {
    alias: {
      // Simple aliases - Vite will handle these relative to project root
      '@': '/src',
      '@components': '/src/components',
      '@pages': '/src/pages',
      '@contexts': '/src/contexts',
      '@lib': '/src/lib',
      '@utils': '/src/utils',
      '@types': '/src/types',
      '@hooks': '/src/hooks',
      '@services': '/src/services',
      '@styles': '/src/styles',
    }
  },
  server: {
    port: 3000,
    open: true
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'ui-vendor': ['framer-motion', 'lucide-react']
        }
      }
    }
  },
  preview: {
    port: 3000
  }
})