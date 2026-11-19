import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useBranding } from '../../context/BrandingContext'
import Container from '../ui/Container'
import { ButtonLink } from '../ui/Button'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const { branding } = useBranding()
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-charcoal/10 bg-ivory/90 backdrop-blur">
      <Container className="flex h-18 items-center justify-between py-3">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          {branding.logoDataUrl ? (
            <img
              src={branding.logoDataUrl}
              alt={branding.businessName}
              className="h-10 w-10 rounded-full object-cover"
            />
          ) : (
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blush font-display text-lg text-charcoal">
              {branding.businessName.charAt(0)}
            </span>
          )}
          <span className="font-display text-xl font-medium text-charcoal">
            {branding.businessName}
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-sm font-medium tracking-wide transition-colors ${
                  isActive ? 'text-rose' : 'text-charcoal-soft hover:text-charcoal'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:block">
          <ButtonLink to="/book" variant="primary" className="px-5 py-2.5">
            Book Appointment
          </ButtonLink>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/20 md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          <div className="flex flex-col gap-1.5">
            <span className="block h-0.5 w-5 bg-charcoal" />
            <span className="block h-0.5 w-5 bg-charcoal" />
            <span className="block h-0.5 w-5 bg-charcoal" />
          </div>
        </button>
      </Container>

      {open && (
        <div className="border-t border-charcoal/10 bg-ivory md:hidden">
          <Container className="flex flex-col gap-4 py-5">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `text-base font-medium ${isActive ? 'text-rose' : 'text-charcoal'}`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <ButtonLink to="/book" variant="primary" className="w-full" >
              Book Appointment
            </ButtonLink>
          </Container>
        </div>
      )}
    </header>
  )
}
