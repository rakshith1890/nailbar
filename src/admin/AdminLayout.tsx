import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { logout } from '../lib/store'
import { useBranding } from '../context/BrandingContext'
import Icon, { type IconName } from '../components/ui/Icon'
import { useAdminData } from './data'

const links: { to: string; label: string; icon: IconName; end?: boolean }[] = [
  { to: '/admin', label: 'Overview', icon: 'grid', end: true },
  { to: '/admin/requests', label: 'Requests', icon: 'calendar' },
  { to: '/admin/customers', label: 'Customers', icon: 'users' },
  { to: '/admin/settings', label: 'Settings', icon: 'gear' },
]

export default function AdminLayout() {
  const { branding } = useBranding()
  const navigate = useNavigate()
  const { appointments } = useAdminData()
  const pending = appointments.filter((a) => a.status === 'pending').length

  async function handleLogout() {
    await logout()
    navigate('/admin/login', { replace: true })
  }

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `flex min-h-11 shrink-0 items-center gap-3 whitespace-nowrap rounded-full px-4 text-sm transition-colors ${
      isActive ? 'btn-jelly font-medium' : 'text-ink-soft hover:bg-white/70 hover:text-ink'
    }`

  const badge = (to: string) =>
    to === '/admin/requests' && pending > 0 ? (
      <span className="ml-auto flex h-5 min-w-5 items-center justify-center rounded-full bg-ink px-1.5 text-[0.7rem] text-porcelain">
        {pending}
      </span>
    ) : null

  return (
    <div className="relative min-h-screen overflow-x-clip bg-porcelain">
      <div className="blob -left-32 top-0 h-[26rem] w-[26rem] bg-blush" />
      <div
        className="blob right-[-8rem] top-1/3 h-[30rem] w-[30rem] bg-lilac/70"
        style={{ animationDelay: '-7s' }}
      />

      {/* phones & tablets: top bar + scrolling tabs */}
      <header className="glass sticky top-0 z-30 lg:hidden">
        <div className="flex h-16 items-center justify-between px-4">
          <Link to="/admin" className="flex items-baseline gap-1.5">
            <span className="font-display text-2xl italic text-ink">bliss</span>
            <span className="text-[0.6rem] font-medium uppercase tracking-[0.3em] text-rose-deep">admin</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex min-h-11 items-center gap-2 rounded-full px-3 text-sm text-ink-soft hover:text-ink"
          >
            <Icon name="logout" className="h-4 w-4" /> Log out
          </button>
        </div>
        <nav
          aria-label="Admin"
          className="flex gap-1 overflow-x-auto px-3 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>
              <Icon name={l.icon} className="h-4 w-4" /> {l.label}
              {badge(l.to)}
            </NavLink>
          ))}
        </nav>
      </header>

      <div className="relative mx-auto flex max-w-7xl gap-8 px-4 py-6 sm:px-6 lg:py-8">
        {/* desktop sidebar */}
        <aside className="glass sticky top-8 hidden h-[calc(100vh-4rem)] w-60 shrink-0 flex-col rounded-[2rem] p-4 lg:flex">
          <Link to="/admin" className="flex items-baseline gap-1.5 px-3 py-3">
            <span className="font-display text-3xl italic text-ink">bliss</span>
            <span className="text-[0.6rem] font-medium uppercase tracking-[0.3em] text-rose-deep">admin</span>
          </Link>
          <nav aria-label="Admin" className="mt-6 flex flex-col gap-1">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>
                <Icon name={l.icon} className="h-4 w-4" /> {l.label}
                {badge(l.to)}
              </NavLink>
            ))}
          </nav>
          <div className="mt-auto space-y-1 border-t border-ink/10 pt-4">
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="flex min-h-11 items-center gap-3 rounded-full px-4 text-sm text-ink-soft hover:bg-white/70 hover:text-ink"
            >
              <Icon name="arrow" className="h-4 w-4 -rotate-45" /> View site
            </a>
            <button
              type="button"
              onClick={handleLogout}
              className="flex min-h-11 w-full items-center gap-3 rounded-full px-4 text-sm text-ink-soft hover:bg-white/70 hover:text-ink"
            >
              <Icon name="logout" className="h-4 w-4" /> Log out
            </button>
            <p className="px-4 pt-2 text-xs text-ink-soft/80">{branding.businessName}</p>
          </div>
        </aside>

        <main className="min-w-0 flex-1 pb-10">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
