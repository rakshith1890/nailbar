import { useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { login } from '../lib/store'
import { usingSupabase } from '../lib/supabase'
import { useBranding } from '../context/BrandingContext'
import { Button } from '../components/ui/Button'
import Icon from '../components/ui/Icon'

const inputClass =
  'min-h-12 w-full rounded-2xl border border-ink/10 bg-white/80 px-4 py-3 text-base text-ink shadow-[inset_0_1px_2px_rgba(59,47,63,0.08)] outline-none transition-[box-shadow,border-color] focus:border-rose-glaze focus:ring-4 focus:ring-ballet/50'

export default function AdminLogin() {
  const { branding } = useBranding()
  const navigate = useNavigate()
  const from = (useLocation().state as { from?: { pathname: string } } | null)?.from?.pathname
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setBusy(true)
    setError('')
    const res = await login(username.trim(), password)
    setBusy(false)
    if (res.ok) navigate(from && from.startsWith('/admin') ? from : '/admin', { replace: true })
    else setError(res.error ?? 'Could not sign in.')
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-porcelain px-4 py-16">
      <div className="blob -left-24 top-0 h-96 w-96 bg-ballet" />
      <div
        className="blob bottom-[-6rem] right-[-4rem] h-[28rem] w-[28rem] bg-lilac"
        style={{ animationDelay: '-6s' }}
      />
      <div className="blob left-1/3 top-1/2 h-60 w-60 bg-champagne/80" style={{ animationDelay: '-11s' }} />

      <div className="relative w-full max-w-md">
        <Link to="/" className="mx-auto mb-8 flex w-fit items-baseline gap-1.5 py-2">
          <span className="font-display text-4xl italic text-ink">bliss</span>
          <span className="text-[0.65rem] font-medium uppercase tracking-[0.32em] text-rose-deep">
            nail bar
          </span>
        </Link>

        <form onSubmit={handleSubmit} className="glass rounded-[2rem] p-7 sm:p-9">
          <p className="font-script text-4xl text-rose-deep">welcome back</p>
          <h1 className="mt-1 font-display text-3xl font-light text-ink">Staff sign in</h1>
          <p className="mt-2 text-sm text-ink-soft">
            Requests, customers and site settings for {branding.businessName}.
          </p>

          {error && (
            <p role="alert" className="mt-5 rounded-2xl bg-blush px-4 py-3 text-sm text-rose-deep">
              {error}
            </p>
          )}

          <div className="mt-6 space-y-4">
            <label className="flex flex-col gap-1.5 text-sm font-medium text-ink">
              {usingSupabase ? 'Email' : 'Username'}
              <input
                required
                type={usingSupabase ? 'email' : 'text'}
                autoComplete={usingSupabase ? 'email' : 'username'}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className={inputClass}
              />
            </label>
            <label className="flex flex-col gap-1.5 text-sm font-medium text-ink">
              Password
              <span className="relative">
                <input
                  required
                  type={show ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`${inputClass} pr-20`}
                />
                <button
                  type="button"
                  onClick={() => setShow((s) => !s)}
                  className="absolute right-2 top-1/2 min-h-9 -translate-y-1/2 rounded-full px-3 text-xs font-medium text-ink-soft hover:bg-white hover:text-ink"
                >
                  {show ? 'Hide' : 'Show'}
                </button>
              </span>
            </label>
          </div>

          <Button type="submit" disabled={busy} className="mt-7 w-full text-base">
            {busy ? 'Signing in…' : 'Sign in'} <Icon name="arrow" className="h-4 w-4" />
          </Button>

          {import.meta.env.DEV && !usingSupabase && (
            <p className="mt-5 rounded-2xl border border-dashed border-ink/20 px-4 py-3 text-xs text-ink-soft">
              Dev preview only: <code className="text-ink">admin</code> /{' '}
              <code className="text-ink">nailbar2024</code>. Real staff accounts come with the backend.
            </p>
          )}
        </form>

        <Link
          to="/"
          className="mx-auto mt-6 flex w-fit items-center gap-2 py-2 text-sm text-ink-soft hover:text-ink"
        >
          <Icon name="arrow" className="h-4 w-4 rotate-180" /> Back to the site
        </Link>
      </div>
    </div>
  )
}
