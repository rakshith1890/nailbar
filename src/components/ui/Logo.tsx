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
      className={`inline-flex flex-col items-center py-1.5 leading-none ${className}`}
    >
      <span className="font-display text-[2rem] leading-[0.95] tracking-tight text-ink">Bliss</span>
      <span className="mt-1.5 flex items-center gap-1.5 whitespace-nowrap text-[0.56rem] font-medium uppercase text-rose-deep before:h-px before:w-3 before:bg-rose-glaze after:h-px after:w-3 after:bg-rose-glaze">
        {/* the negative margin drops the spacing after the last letter, which would push it off centre */}
        <span className="-mr-[0.3em] tracking-[0.3em]">Nail Bar</span>
      </span>
    </Link>
  )
}
