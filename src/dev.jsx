import ReactDOM from 'react-dom/client'
import { flushSync } from 'react-dom'
import App from './App.jsx'

// Development only: the built page arrives prerendered (scripts/prerender.mjs).
export function mount(container) {
  flushSync(() => ReactDOM.createRoot(container).render(<App />))
}
