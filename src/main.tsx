import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { App } from './App'
import './styles/index.css'

const root = document.getElementById('root')
if (!root) throw new Error('The #root element is missing')

const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// The production page is prerendered. The development server starts with an empty root.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
