import path from 'node:path'
import { existsSync, readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const projectRoot = path.dirname(fileURLToPath(import.meta.url))

function resumeRevision(filename: string): string | null {
  const file = path.resolve(projectRoot, 'public', filename)
  if (!existsSync(file)) return null
  return createHash('sha256').update(readFileSync(file)).digest('hex').slice(0, 12)
}

// https://vite.dev/config/
export default defineConfig({
  base: '/',
  build: {
    rolldownOptions: {
      input: ['index.html', 'privacy.html', 'privacy-en.html'].map(file => path.join(projectRoot, file)),
    },
  },
  define: {
    __RESUME_RU_REVISION__: JSON.stringify(resumeRevision('resume.pdf')),
    __RESUME_EN_REVISION__: JSON.stringify(resumeRevision('resume-en.pdf')),
  },
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(projectRoot, './src'),
    },
  },
})
