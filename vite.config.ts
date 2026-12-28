import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const base = process.env.GITHUB_ACTIONS === 'true' ? '/aa-auto/' : '/'

export default defineConfig({
  base,
  plugins: [react()],
})
