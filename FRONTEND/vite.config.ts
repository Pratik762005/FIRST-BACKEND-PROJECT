import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// vite.config.js
export default defineConfig({
  server: {
    proxy: {
      // Directs any call starting with /api to the backend
      '/first_Page': 'https://first-backend-project-three.vercel.app', 
    },
  },
  plugins: [react()],
});
