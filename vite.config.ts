import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react' // or whichever plugin you are using

export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: true
  }
})
