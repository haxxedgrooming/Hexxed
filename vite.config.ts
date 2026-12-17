import { resolve } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

/** Adds <link rel="preload"> for the Latin fonts the first screen uses (names are hashed at build time). */
function preloadFonts(): Plugin {
  const wanted = /(instrument-serif-latin-400-normal|geist-latin-wght-normal|geist-mono-latin-400-normal)-.*\.woff2$/
  return {
    name: 'preload-fonts',
    transformIndexHtml(_html, ctx) {
      const files = Object.keys(ctx.bundle ?? {}).filter(f => wanted.test(f))
      return files.map(href => ({
        tag: 'link',
        attrs: { rel: 'preload', as: 'font', type: 'font/woff2', crossorigin: '', href: '/' + href },
        injectTo: 'head' as const,
      }))
    },
  }
}

export default defineConfig({
  plugins: [react(), preloadFonts()],
  build: {
    rollupOptions: {
      input: {
        home: resolve(import.meta.dirname, 'index.html'),
        products: resolve(import.meta.dirname, 'products.html'),
        product: resolve(import.meta.dirname, 'product.html'),
        refund: resolve(import.meta.dirname, 'refund.html'),
        terms: resolve(import.meta.dirname, 'terms.html'),
        privacy: resolve(import.meta.dirname, 'privacy.html'),
        story: resolve(import.meta.dirname, 'story.html'),
        shipping: resolve(import.meta.dirname, 'shipping.html'),
        contact: resolve(import.meta.dirname, 'contact.html'),
        faq: resolve(import.meta.dirname, 'faq.html'),
      },
    },
  },
})
