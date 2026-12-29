import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'

// Reveal-on-scroll hides content only once we know JS can show it again.
if ('IntersectionObserver' in window) document.documentElement.classList.add('js-motion')
import { AccountProvider } from './context/AccountContext'
import { BrandingProvider } from './context/BrandingContext'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <BrandingProvider>
        <AccountProvider>
          <App />
        </AccountProvider>
      </BrandingProvider>
    </BrowserRouter>
  </StrictMode>,
)
