import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vitest'

// Los tests del prerender corren en Node, sin DOM.
const dom = typeof window !== 'undefined'

// jsdom no implementa el scroll.
if (dom) window.scrollTo = vi.fn() as unknown as typeof window.scrollTo

afterEach(() => {
  if (dom) {
    cleanup()
    localStorage.clear()
  }
  vi.unstubAllEnvs()
  vi.unstubAllGlobals()
})

// jsdom no implementa el <dialog> modal: basta con abrirlo y cerrarlo.
if (dom) {
  HTMLDialogElement.prototype.showModal = function (this: HTMLDialogElement) {
    this.open = true
  }
  HTMLDialogElement.prototype.close = function (this: HTMLDialogElement) {
    this.open = false
    this.dispatchEvent(new Event('close'))
  }
}
