import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { CONTENT } from './content.ts'

const el = document.getElementById('root')!
const app = (
  <StrictMode>
    <App c={CONTENT[document.documentElement.lang === 'pl' ? 'pl' : 'en']} />
  </StrictMode>
)
// Production pages are prerendered (scripts/prerender.mjs); the dev server serves an empty root.
if (el.hasChildNodes()) hydrateRoot(el, app)
else createRoot(el).render(app)
