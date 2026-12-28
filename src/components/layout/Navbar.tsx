import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useAccount } from '../../context/AccountContext'
import { useBranding } from '../../context/BrandingContext'
import { telHref } from '../../data/business'
import { accountsEnabled } from '../../lib/account'
import Container from '../ui/Container'
import { ButtonA, ButtonLink } from '../ui/Button'
import Icon from '../ui/Icon'
import Logo from '../ui/Logo'

const navItems = [
  { to: '/services', label: 'Menu' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Visit' },
]

export default function Navbar() {
  const { branding } = useBranding()
  const signedIn = useAccount().status === 'in'
  const account = signedIn
    ? { to: '/account', label: 'My account' }
    : { to: '/join', label: 'Join us' }
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
          scrolled || open
            ? 'bg-porcelain/75 shadow-[0_8px_30px_-18px_rgba(59,47,63,0.35)] backdrop-blur-xl'
            : 'bg-transparent'
        }`}
      >
        <Container className="flex h-16 items-center justify-between gap-4 md:h-20">
          <Logo />

          <nav aria-label="Main" className="hidden items-center gap-6 md:flex lg:gap-9">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `group relative py-2 text-[0.72rem] font-medium uppercase tracking-[0.24em] transition-colors ${
                    isActive ? 'text-rose-deep' : 'text-ink/80 hover:text-ink'
                  }`
                }
              >
                {item.label}
                <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-rose-glaze transition-transform duration-300 group-hover:scale-x-100" />
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {accountsEnabled && (
              <Link
                to={account.to}
                aria-label={account.label}
                title={account.label}
                onClick={() => setOpen(false)}
                className={`glass relative flex h-11 min-w-11 shrink-0 items-center justify-center gap-2 rounded-full text-sm font-medium text-ink ${
                  signedIn ? '' : 'lg:px-4'
                }`}
              >
                <Icon name="user" className="h-5 w-5" />
                {!signedIn && <span className="hidden lg:inline">{account.label}</span>}
                {signedIn && (
                  <span className="absolute right-0.5 top-0.5 h-2.5 w-2.5 rounded-full bg-rose-deep ring-2 ring-white" />
                )}
              </Link>
            )}
            <span className="hidden md:block">
              <ButtonA href={telHref(branding.phone)} className="px-5">
                <Icon name="phone" className="h-4 w-4" />
                <span className="lg:hidden">Call</span>
                <span className="hidden lg:inline">Call to book · {branding.phone}</span>
              </ButtonA>
            </span>
            {/* phones: call is one tap away in the first screen */}
            <a
              href={telHref(branding.phone)}
              aria-label={`Call ${branding.businessName} at ${branding.phone}`}
              className="btn-jelly flex h-11 w-11 shrink-0 items-center justify-center rounded-full md:hidden"
            >
              <Icon name="phone" className="h-5 w-5" />
            </a>
            <button
              type="button"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="glass flex h-11 w-11 shrink-0 items-center justify-center rounded-full md:hidden"
              onClick={() => setOpen((v) => !v)}
            >
              <Icon name={open ? 'close' : 'menu'} className="h-5 w-5" />
            </button>
          </div>
        </Container>
      </header>

      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-porcelain/95 backdrop-blur-xl md:hidden"
        >
          <div className="blob left-[-20%] top-10 h-64 w-64 bg-ballet" />
          <div className="blob bottom-20 right-[-15%] h-56 w-56 bg-lilac" />
          <Container className="relative flex flex-col gap-1 py-8">
            {[{ to: '/', label: 'Home' }, ...navItems, ...(accountsEnabled ? [account] : [])].map((item, i) => (
              <NavLink
                key={item.to}
                to={item.to}
                end
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `word-rise border-b border-ink/10 py-4 font-display text-4xl font-light ${
                    isActive ? 'italic text-rose-deep' : 'text-ink'
                  }`
                }
                style={{ ['--i' as string]: i }}
              >
                {item.label}
              </NavLink>
            ))}
            <div className="mt-8 grid gap-3" onClick={() => setOpen(false)}>
              <ButtonA href={telHref(branding.phone)} className="w-full">
                <Icon name="phone" className="h-4 w-4" /> Call {branding.phone}
              </ButtonA>
              <ButtonLink to="/book" variant="ghost" className="w-full">
                Request a time
              </ButtonLink>
            </div>
            <p className="mt-8 font-script text-3xl text-rose-deep">see you soon, gorgeous</p>
          </Container>
        </div>
      )}
    </>
  )
}
