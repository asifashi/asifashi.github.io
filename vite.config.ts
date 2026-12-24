import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  publicDir: false,
  appType: 'mpa',
  plugins: [
    react(),
    {
      name: 'portfolio-development',
      apply: 'serve',
      transformIndexHtml: {
        order: 'pre',
        handler(html) {
          if (!html.includes('data-portfolio')) return html
          // Development uses the live entry point instead of the published snapshot.
          return html.replace(/<link data-bundle[^>]*>/g, '')
            .replace(/<body>[\s\S]*<\/body>/, '<body><div id="root"></div><script type="module" src="/src/client.tsx"></script></body>')
        },
      },
    },
  ],
})
