import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { Branding } from '../lib/types'
import { fetchBranding, getCachedBranding, saveBranding } from '../lib/store'

interface BrandingContextValue {
  branding: Branding
  /** Saves to the database (when connected) and updates the site. Throws if saving fails. */
  updateBranding: (next: Branding) => Promise<void>
}

const BrandingContext = createContext<BrandingContextValue | null>(null)

export function BrandingProvider({ children }: { children: ReactNode }) {
  const [branding, setBranding] = useState<Branding>(() => getCachedBranding())

  useEffect(() => {
    let live = true
    fetchBranding().then((b) => live && setBranding(b))
    return () => {
      live = false
    }
  }, [])

  async function updateBranding(next: Branding) {
    await saveBranding(next)
    setBranding(next)
  }

  return <BrandingContext.Provider value={{ branding, updateBranding }}>{children}</BrandingContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useBranding() {
  const ctx = useContext(BrandingContext)
  if (!ctx) throw new Error('useBranding must be used within a BrandingProvider')
  return ctx
}
