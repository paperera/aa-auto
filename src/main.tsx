import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { initializeGoogleTagManager } from './analytics.ts'
import './index.css'
import App from './App.tsx'

initializeGoogleTagManager(import.meta.env.VITE_GTM_ID)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
