import { Link } from 'react-router-dom'
import { useBranding } from '../../context/BrandingContext'
import Container from '../ui/Container'

export default function Footer() {
  const { branding } = useBranding()

  return (
    <footer className="mt-24 border-t border-charcoal/10 bg-ivory-dark">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <span className="font-display text-xl font-medium text-charcoal">
            {branding.businessName}
          </span>
          <p className="mt-3 max-w-xs text-sm text-charcoal-soft">{branding.tagline}</p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-charcoal">Visit</h3>
          <p className="mt-3 text-sm text-charcoal-soft">{branding.address}</p>
          <p className="mt-2 text-sm text-charcoal-soft">{branding.phone}</p>
          <p className="mt-2 text-sm text-charcoal-soft">{branding.email}</p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-charcoal">Hours</h3>
          <ul className="mt-3 space-y-2 text-sm text-charcoal-soft">
            {branding.hours.map((h) => (
              <li key={h.day} className="flex justify-between gap-4">
                <span>{h.day}</span>
                <span>{h.hours}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-charcoal">Follow</h3>
          <p className="mt-3 text-sm text-charcoal-soft">{branding.instagram}</p>
          <Link
            to="/book"
            className="mt-4 inline-block text-sm font-semibold text-rose hover:underline"
          >
            Book an appointment &rarr;
          </Link>
        </div>
      </Container>

      <Container className="border-t border-charcoal/10 py-6">
        <p className="text-xs text-charcoal-soft">
          &copy; {new Date().getFullYear()} {branding.businessName}. All rights reserved.{' '}
          <Link to="/admin" className="underline-offset-2 hover:underline">
            Staff login
          </Link>
        </p>
      </Container>
    </footer>
  )
}
