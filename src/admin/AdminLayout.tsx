import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { logout } from '../lib/store'
import { useBranding } from '../context/BrandingContext'
import Container from '../components/ui/Container'

const links = [
  { to: '/admin/appointments', label: 'Appointments' },
  { to: '/admin/leads', label: 'Leads' },
  { to: '/admin/settings', label: 'Settings' },
]

export default function AdminLayout() {
  const { branding } = useBranding()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/admin/login', { replace: true })
  }

  return (
    <div className="min-h-screen bg-ivory-dark">
      <header className="border-b border-charcoal/10 bg-ivory">
        <Container className="flex h-16 items-center justify-between">
          <span className="font-display text-lg text-charcoal">
            {branding.businessName} &middot; Admin
          </span>
          <button
            type="button"
            onClick={handleLogout}
            className="text-sm font-medium text-charcoal-soft hover:text-charcoal"
          >
            Log out
          </button>
        </Container>
      </header>

      <Container className="flex flex-col gap-8 py-10 lg:flex-row">
        <nav className="flex gap-2 overflow-x-auto lg:w-48 lg:flex-col">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `rounded-lg px-4 py-2.5 text-sm font-medium whitespace-nowrap ${
                  isActive ? 'bg-charcoal text-ivory' : 'text-charcoal-soft hover:bg-charcoal/5'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex-1">
          <Outlet />
        </div>
      </Container>
    </div>
  )
}
