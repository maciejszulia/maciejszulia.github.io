import './index.css'
import { startBoard } from './board.ts'

// Built pages are prerendered and load no React; the dev server serves an empty root.
if (import.meta.env.DEV) {
  const { render } = await import('./entry-server.tsx')
  document.getElementById('root')!.innerHTML = render(location.pathname.startsWith('/pl') ? 'pl' : 'en')
}
startBoard(document.querySelector<HTMLElement>('[data-board]')!)
