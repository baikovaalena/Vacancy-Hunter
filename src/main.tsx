import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './app/styles/variables.scss'
import './app/styles/index.scss'
import App from './app/App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
