/// <reference types="vite/client" />
// src/main.tsx - titik masuk aplikasi (bawaan Vite, tidak perlu diubah)
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
