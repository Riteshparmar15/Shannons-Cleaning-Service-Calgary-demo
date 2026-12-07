import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const isVercel = Boolean(
  (globalThis as { process?: { env?: Record<string, string | undefined> } })
    .process?.env?.VERCEL
)

export default defineConfig({
  base: isVercel ? '/' : './',
  plugins: [react(), tailwindcss()],
})
