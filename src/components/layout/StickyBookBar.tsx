import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useBranding } from '../../context/BrandingContext'
import { smsHref, telHref } from '../../data/business'
import Icon from '../ui/Icon'

/** Phones: sticky Call · Text · Request bar. Desktop: floating "Call to book" pill after scrolling. */
export default function StickyBookBar() {
  const { branding } = useBranding()
  const [showPill, setShowPill] = useState(false)
  const onBooking = useLocation().pathname === '/book'

  useEffect(() => {
    const onScroll = () => setShowPill(window.scrollY > 520)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {!onBooking && (
        <nav
          aria-label="Book by phone"
          className="glass fixed inset-x-3 bottom-3 z-40 grid grid-cols-3 gap-1.5 rounded-full p-1.5 md:hidden"
          style={{ paddingBottom: 'max(0.375rem, env(safe-area-inset-bottom))' }}
        >
          <a
            href={telHref(branding.phone)}
            className="btn-jelly flex min-h-11 items-center justify-center gap-1.5 rounded-full text-sm font-medium"
          >
            <Icon name="phone" className="h-4 w-4" /> Call
          </a>
          <a
            href={smsHref(branding.phone)}
            className="flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-white/70 text-sm font-medium text-ink"
          >
            <Icon name="chat" className="h-4 w-4" /> Text
          </a>
          <Link
            to="/book"
            className="flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-white/70 text-sm font-medium text-ink"
          >
            <Icon name="calendar" className="h-4 w-4" /> Request
          </Link>
        </nav>
      )}

      <a
        href={telHref(branding.phone)}
        aria-label={`Call to book: ${branding.phone}`}
        tabIndex={showPill ? 0 : -1}
        className={`btn-jelly sheen fixed bottom-6 right-6 z-40 hidden items-center gap-2 rounded-full px-5 py-3.5 text-sm font-medium transition-all duration-500 md:inline-flex ${
          showPill ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
        }`}
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inset-0 animate-ping rounded-full bg-white/80" />
          <span className="relative h-2.5 w-2.5 rounded-full bg-white" />
        </span>
        Call to book · {branding.phone}
      </a>
    </>
  )
}
