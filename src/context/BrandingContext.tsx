import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { Branding } from '../lib/types'
import { getBranding, setBranding as persistBranding } from '../lib/store'

interface BrandingContextValue {
  branding: Branding
  updateBranding: (next: Branding) => void
}

const BrandingContext = createContext<BrandingContextValue | null>(null)

export function BrandingProvider({ children }: { children: ReactNode }) {
  const [branding, setBranding] = useState<Branding>(() => getBranding())

  useEffect(() => {
    persistBranding(branding)
  }, [branding])

  function updateBranding(next: Branding) {
    setBranding(next)
  }

  return (
    <BrandingContext.Provider value={{ branding, updateBranding }}>
      {children}
    </BrandingContext.Provider>
  )
}

export function useBranding() {
  const ctx = useContext(BrandingContext)
  if (!ctx) throw new Error('useBranding must be used within a BrandingProvider')
  return ctx
}
