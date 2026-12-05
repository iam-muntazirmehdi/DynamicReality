import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'

export default defineConfig({
  // BASE_PATH lets the same build run at a sub-path (GitHub Pages) or anywhere else.
  base: process.env.BASE_PATH || '/',
  plugins: [react()],
  // '@' alias is required by the Motion Primitives source (imports '@/lib/utils').
  resolve: { alias: { '@': path.resolve(__dirname, 'src') } },
})
