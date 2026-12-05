import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'

export default defineConfig({
  plugins: [react()],
  // '@' alias is required by the Motion Primitives source (imports '@/lib/utils').
  resolve: { alias: { '@': path.resolve(__dirname, 'src') } },
})
