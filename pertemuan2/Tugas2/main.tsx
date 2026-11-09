import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// @ts-ignore TypeScript may not have declarations for CSS side-effect imports.
import './index.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)