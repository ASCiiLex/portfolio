import '@fontsource-variable/inter'
import '@fontsource-variable/jetbrains-mono'
import '@fontsource-variable/space-grotesk'
import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { App } from './App'
import { normalize } from './routes'
import './styles.css'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Hidrata solo el HTML prerenderizado de esta ruta: 404.html se sirve para cualquier URL.
const prerendered = root.dataset.path
if (prerendered && normalize(prerendered) === normalize(location.pathname)) hydrateRoot(root, app)
else createRoot(root).render(app)
