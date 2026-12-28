import { useEffect, useState, type FormEvent } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useAccount } from '../context/AccountContext'
import {
  accountsEnabled,
  googleEnabled,
  googleFailed,
  sendCode,
  signInWithGoogle,
  verifyCode,
} from '../lib/account'
import Container from '../components/ui/Container'
import { Button } from '../components/ui/Button'
import GoogleButton from '../components/ui/GoogleButton'
import Icon from '../components/ui/Icon'
import { inputClass } from '../components/ui/input'
import Loading from '../components/ui/Loading'

/** Supabase won't send another code to the same address sooner than this. */
const RESEND_SECONDS = 60

export default function SignIn() {
  const { status } = useAccount()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')
  const [sentTo, setSentTo] = useState('')
  const [wait, setWait] = useState(0)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(() =>
    googleFailed() ? 'Google sign-in was cancelled or didn’t go through. Try again, or use your email.' : '',
  )

  // take Google's error out of the address, so a refresh doesn't show it again
  useEffect(() => {
    if (googleFailed()) navigate('/sign-in', { replace: true })
  }, [navigate])

  useEffect(() => {
    if (wait <= 0) return
    const t = setTimeout(() => setWait(wait - 1), 1000)
    return () => clearTimeout(t)
  }, [wait])

  if (!accountsEnabled) return <Navigate to="/" replace />
  if (status === 'in') return <Navigate to="/account" replace />
  if (status === 'checking') return <Loading />

  async function run(task: () => Promise<void>) {
    if (busy) return
    setBusy(true)
    setError('')
    try {
      await task()
    } catch (e) {
      setError((e as Error).message)
    } finally {
      setBusy(false)
    }
  }

  const send = (to: string) =>
    run(async () => {
      await sendCode(to)
      setSentTo(to)
      setCode('')
      setWait(RESEND_SECONDS)
    })

  function submit(e: FormEvent) {
    e.preventDefault()
    // signing in updates the account, which sends us on to /account
    if (sentTo) void run(() => verifyCode(sentTo, code))
    else void send(email.trim())
  }

  return (
    <section className="relative -mt-16 overflow-hidden pb-32 pt-28 md:-mt-20 md:pb-24 md:pt-36">
      <div className="absolute inset-0 bg-gradient-to-b from-blush/80 via-porcelain to-porcelain" />
      <div className="blob -left-20 top-0 h-80 w-80 bg-ballet" />
      <div className="blob right-[-6rem] top-10 h-96 w-96 bg-lilac" style={{ animationDelay: '-6s' }} />
      <Container className="relative">
        <form onSubmit={submit} className="glass mx-auto max-w-md rounded-[2rem] p-7 sm:p-9">
          <p className="font-script text-4xl text-rose-deep">{sentTo ? 'check your email' : 'hello, gorgeous'}</p>
          <h1 className="mt-1 font-display text-3xl font-light text-ink">
            {sentTo ? 'Enter your code' : 'Sign in or join'}
          </h1>
          <p className="mt-2 text-sm text-ink-soft" role="status">
            {sentTo ? (
              <>
                We sent a code to <strong className="break-words font-medium text-ink">{sentTo}</strong>. It can
                take a minute, and may be in your spam folder.
              </>
            ) : (
              `See your bookings and save your details. ${
                googleEnabled ? 'Use Google, or we’ll' : 'We’ll'
              } email you a one-time code, so there’s no new password to remember.`
            )}
          </p>

          {error && (
            <p role="alert" className="mt-5 rounded-2xl bg-blush px-4 py-3 text-sm text-rose-deep">
              {error}
            </p>
          )}

          {googleEnabled && !sentTo && (
            <div className="mt-6">
              <GoogleButton disabled={busy} onClick={() => run(signInWithGoogle)} />
              <p className="mt-5 flex items-center gap-3 text-sm text-ink-soft before:h-px before:flex-1 before:bg-ink/10 after:h-px after:flex-1 after:bg-ink/10">
                or use your email
              </p>
            </div>
          )}

          {sentTo ? (
            <label key="code" className="mt-6 flex flex-col gap-1.5 text-sm font-medium text-ink">
              Code
              <input
                required
                autoFocus
                inputMode="numeric"
                autoComplete="one-time-code"
                pattern="[0-9]{6,10}"
                title="The numbers from the email"
                maxLength={10}
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
                className={`${inputClass} text-center text-2xl tracking-[0.35em]`}
              />
            </label>
          ) : (
            <label key="email" className="mt-6 flex flex-col gap-1.5 text-sm font-medium text-ink">
              Email
              <input
                required
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClass}
              />
            </label>
          )}

          <Button type="submit" disabled={busy} className="mt-6 w-full text-base">
            {busy ? 'One moment…' : sentTo ? 'Sign in' : 'Email me a code'}{' '}
            <Icon name="arrow" className="h-4 w-4" />
          </Button>

          {sentTo && (
            <div className="mt-4 flex flex-wrap justify-between gap-x-4 text-sm">
              <button
                type="button"
                disabled={busy || wait > 0}
                onClick={() => send(sentTo)}
                className="min-h-11 text-rose-deep underline-offset-4 hover:underline disabled:text-ink-soft disabled:no-underline"
              >
                {wait > 0 ? `Send again in ${wait}s` : 'Send a new code'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setSentTo('')
                  setError('')
                }}
                className="min-h-11 text-rose-deep underline-offset-4 hover:underline"
              >
                Use another email
              </button>
            </div>
          )}
        </form>
      </Container>
    </section>
  )
}
