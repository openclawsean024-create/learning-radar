import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
export default defineConfig({base: '/learning-radar/',
  plugins: [react(),tailwindcss()],server:{port:5187}})
