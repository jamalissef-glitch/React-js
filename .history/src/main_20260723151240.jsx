import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import MouseTracker from './'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MouseTracker />
  </StrictMode>,
)
