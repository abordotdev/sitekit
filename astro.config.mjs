import { defineConfig } from 'astro/config'

// konfiguracja bazowa
export default defineConfig({
  output: 'static',
  build: { format: 'directory' },
})
