import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { login } from '../lib/store'
import { useBranding } from '../context/BrandingContext'
import Container from '../components/ui/Container'
import { Button } from '../components/ui/Button'

export default function AdminLogin() {
  const { branding } = useBranding()
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (login(username, password)) {
      navigate('/admin/appointments', { replace: true })
    } else {
      setError('Incorrect username or password.')
    }
  }

  return (
    <Container className="flex min-h-[70vh] items-center justify-center py-16">
      <form
        onSubmit={handleSubmit}
        className="flex w-full max-w-sm flex-col gap-4 rounded-2xl border border-charcoal/10 p-8"
      >
        <h1 className="font-display text-2xl text-charcoal">{branding.businessName} Admin</h1>
        <p className="text-sm text-charcoal-soft">
          Staff login to view appointments, leads, and site settings.
        </p>

        {error && (
          <p className="rounded-lg bg-red-50 px-4 py-2 text-sm text-red-700">{error}</p>
        )}

        <label className="flex flex-col gap-1 text-sm font-medium text-charcoal">
          Username
          <input
            required
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="rounded-lg border border-charcoal/20 bg-ivory px-4 py-2.5 text-charcoal outline-none focus:border-rose"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm font-medium text-charcoal">
          Password
          <input
            required
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="rounded-lg border border-charcoal/20 bg-ivory px-4 py-2.5 text-charcoal outline-none focus:border-rose"
          />
        </label>
        <Button type="submit" className="mt-2">
          Log in
        </Button>
        <p className="text-xs text-charcoal-soft">
          Demo credentials: <code>admin</code> / <code>nailbar2024</code>
        </p>
      </form>
    </Container>
  )
}
