import { MotionConfig } from 'framer-motion'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { AudioProvider } from './audio/AudioProvider'
import { handleResetParam } from './lib/storage'
import './index.css'

handleResetParam()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <AudioProvider>
        <App />
      </AudioProvider>
    </MotionConfig>
  </StrictMode>,
)
