import { Link } from 'react-router-dom'
import { useBranding } from '../../context/BrandingContext'
import { business, openStatus, telHref } from '../../data/business'
import Container from '../ui/Container'
import { ButtonA } from '../ui/Button'
import Icon from '../ui/Icon'
import Logo from '../ui/Logo'

export default function Footer() {
  const { branding } = useBranding()
  const status = openStatus()

  return (
    <footer className="relative mt-10 overflow-hidden pb-28 pt-20 md:pb-10">
      <div className="blob left-[-10%] top-0 h-80 w-80 bg-ballet" />
      <div className="blob bottom-0 right-[-5%] h-96 w-96 bg-lilac" style={{ animationDelay: '-6s' }} />
      <div className="blob left-1/3 top-1/3 h-56 w-56 bg-champagne/80" style={{ animationDelay: '-12s' }} />

      <Container className="relative">
        <div className="glass grid gap-10 rounded-[2rem] p-7 sm:p-10 lg:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs font-script text-3xl leading-tight text-rose-deep">
              {branding.tagline}
            </p>
            <ButtonA href={telHref(branding.phone)} className="mt-6">
              <Icon name="phone" className="h-4 w-4" /> {branding.phone}
            </ButtonA>
            <p className="mt-3 flex items-center gap-2 text-sm text-ink-soft">
              <span className={`h-2 w-2 rounded-full ${status.open ? 'bg-emerald-500' : 'bg-rose-glaze'}`} />
              {status.label}
            </p>
          </div>

          <div className="space-y-6 text-sm">
            <div>
              <h2 className="text-[0.7rem] font-medium uppercase tracking-[0.24em] text-rose-deep">Visit</h2>
              <a
                href={business.googleReviewsUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-1 block py-2 text-ink hover:text-rose-deep"
              >
                {branding.address}
              </a>
              <a href={`mailto:${branding.email}`} className="block break-all py-2 text-ink-soft hover:text-rose-deep">
                {branding.email}
              </a>
            </div>
            <div>
              <h2 className="text-[0.7rem] font-medium uppercase tracking-[0.24em] text-rose-deep">Hours</h2>
              <ul className="mt-2 space-y-1">
                {branding.hours.map((h) => (
                  <li key={h.day} className="flex gap-3">
                    <span className="w-24 text-ink-soft">{h.day}</span>
                    <span className="text-ink">{h.hours}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="overflow-hidden rounded-[1.5rem] border border-white/70 bg-white/40">
            <iframe
              title={`Map to ${branding.businessName}`}
              src={business.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-56 w-full grayscale-[35%] sepia-[15%] lg:h-full lg:min-h-56"
            />
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-xs text-ink-soft sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {branding.businessName} · {business.city}
          </p>
          <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-5">
            <Link to="/services" className="inline-block py-3 hover:text-rose-deep">Menu</Link>
            <Link to="/gallery" className="inline-block py-3 hover:text-rose-deep">Gallery</Link>
            <Link to="/about" className="inline-block py-3 hover:text-rose-deep">About</Link>
            <a href={business.googleReviewsUrl} target="_blank" rel="noreferrer" className="inline-block py-3 hover:text-rose-deep">Google</a>
            <a href={business.yelpUrl} target="_blank" rel="noreferrer" className="inline-block py-3 hover:text-rose-deep">Yelp</a>
            <Link to="/admin/login" className="inline-block py-3 hover:text-rose-deep">Staff</Link>
          </nav>
        </div>
      </Container>
    </footer>
  )
}
