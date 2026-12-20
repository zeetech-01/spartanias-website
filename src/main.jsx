import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

const hideSplash = () => {
  const splash = document.getElementById('splash')
  if (!splash) return

  // Splash stays visible longer so people enjoy the animation
  setTimeout(() => {
    splash.classList.add('opening') // content zooms, then the screen dissolves

    // Bring back page scroll and the WhatsApp button as the dissolve progresses
    setTimeout(() => document.body.classList.remove('splash-active'), 1000)

    // Remove the splash completely after the slower animation ends
    setTimeout(() => splash.remove(), 2600)
  }, 3200)
}

if (document.readyState === 'complete') {
  hideSplash()
} else {
  window.addEventListener('load', hideSplash)
}