/* eslint-disable react-refresh/only-export-components -- build-time entry, never hot-reloaded */
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.tsx'
import { CONTENT, type Lang } from './content.ts'

export { CONTENT, EMAIL, LINKS, SITE } from './content.ts'

export function render(lang: Lang): string {
  return renderToString(
    <StrictMode>
      <App c={CONTENT[lang]} />
    </StrictMode>,
  )
}
