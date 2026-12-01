import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, type Plugin } from 'vite'
import { config } from './src/config.ts'

// Fills {{siteName}}, {{tagline}} and {{description}} in index.html from src/config.ts.
function siteMeta(): Plugin {
  return {
    name: 'site-meta',
    transformIndexHtml: {
      order: 'pre',
      handler: (html) =>
        html
          .replaceAll('{{siteName}}', config.siteName)
          .replaceAll('{{tagline}}', config.tagline)
          .replaceAll('{{description}}', config.description),
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), siteMeta()],
})
