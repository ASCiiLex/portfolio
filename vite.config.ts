/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

// Fontsource fija font-display: swap. Con optional, una fuente que no llega en el primer instante no se
// cambia después (esa visita sigue con el respaldo ajustado): nunca hay salto al cargarla.
const fontDisplayOptional = (): Plugin => ({
  name: 'font-display-optional',
  transform(code, id) {
    if (!/@fontsource-variable\/.+\.css$/.test(id)) return
    const out = code.replace(/font-display:\s*swap/g, 'font-display: optional')
    if (out === code && code.includes('@font-face')) {
      throw new Error(`font-display: swap no encontrado en ${id}: revisa el plugin`)
    }
    return out
  },
})

export default defineConfig({
  plugins: [react(), fontDisplayOptional()],
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
  },
})
