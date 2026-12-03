import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Saved progress belongs to one browser address (including the port).
// A fixed port keeps "npm run dev" and "npm run preview" on the same data.
// 5317 avoids Vite's default 5173, which your booking-engine frontend will use.
export default defineConfig({
  plugins: [react()],
  server: { port: 5317, strictPort: true },
  preview: { port: 5317, strictPort: true },
})
