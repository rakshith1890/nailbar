import { Link } from 'react-router-dom'
import { useBranding } from '../../context/BrandingContext'

export default function Logo({ className = '' }: { className?: string }) {
  const { branding } = useBranding()
  if (branding.logoDataUrl) {
    return (
      <Link to="/" className={`flex items-center ${className}`} aria-label={`${branding.businessName} home`}>
        <img src={branding.logoDataUrl} alt={branding.businessName} className="h-10 w-auto" />
      </Link>
    )
  }
  return (
    <Link
      to="/"
      aria-label={`${branding.businessName} home`}
      className={`group flex items-baseline gap-1.5 py-3 leading-none ${className}`}
    >
      <span className="font-display text-[1.7rem] font-normal italic tracking-tight text-ink">
        bliss
      </span>
      <span className="relative -top-0.5 whitespace-nowrap text-[0.62rem] font-medium uppercase tracking-[0.32em] text-rose-deep">
        nail bar
      </span>
    </Link>
  )
}
