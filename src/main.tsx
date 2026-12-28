import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { initializeGoogleAnalytics } from './analytics.ts'
import './index.css'
import App from './App.tsx'

initializeGoogleAnalytics(import.meta.env.VITE_GA_MEASUREMENT_ID)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
