import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    // Allow all hosts
    allowedHosts: true,
    
    // Listen on all network interfaces
    host: true,
    
    // Port configuration
    port: 5173,
    
    // Don't fail if port is taken, try next available
    strictPort: false,
    
    // Enable CORS for all origins
    cors: true,
    
    // Optional: Configure CORS more specifically if needed
    /* cors: {
      origin: '*',
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization']
    }, */
  },
  // Optional: Preview configuration for production build preview
  preview: {
    host: true,
    port: 4173,
    allowedHosts: true
  }
})