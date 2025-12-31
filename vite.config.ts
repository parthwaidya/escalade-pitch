import { defineConfig } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

function figmaAssetStub() {
  const placeholderSvg =
    "<svg xmlns='http://www.w3.org/2000/svg' width='512' height='128' viewBox='0 0 512 128'><rect width='512' height='128' fill='#f1f5f9'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='#64748b' font-family='system-ui, -apple-system, Segoe UI, Roboto, Arial' font-size='20'>figma:asset placeholder</text></svg>"
  const placeholderDataUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(placeholderSvg)}`

  return {
    name: 'figma-asset-stub',
    resolveId(id: string) {
      if (id.startsWith('\0figma-asset:')) return id
      if (id.startsWith('figma:asset/')) return `\0figma-asset:${id}`
      return null
    },
    load(id: string) {
      if (!id.startsWith('\0figma-asset:figma:asset/')) return null
      return `export default ${JSON.stringify(placeholderDataUrl)};`
    },
  }
}

export default defineConfig({
  // Use a relative base so the built site works when hosted under a subpath
  // (e.g. GitHub Pages) without extra configuration.
  base: './',
  plugins: [
    // The React and Tailwind plugins are both required for Make, even if
    // Tailwind is not being actively used – do not remove them
    react(),
    tailwindcss(),
    // Local dev/build helper: the target environment resolves these imports,
    // but a plain Vite build does not.
    figmaAssetStub(),
  ],
  resolve: {
    alias: {
      // Alias @ to the src directory
      '@': path.resolve(__dirname, './src'),
    },
  },
})
