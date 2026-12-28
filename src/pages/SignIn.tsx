import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAccount } from '../context/AccountContext'
import {
  accountsEnabled,
  googleEnabled,
  googleFailed,
  join,
  logIn,
  resendJoinCode,
  sendResetCode,
  setPassword as savePassword,
  signInWithGoogle,
  signOutCustomer,
  verifyCode,
} from '../lib/account'
import Container from '../components/ui/Container'
import { Button } from '../components/ui/Button'
import GoogleButton from '../components/ui/GoogleButton'
import Icon from '../components/ui/Icon'
import { inputClass } from '../components/ui/input'
import Loading from '../components/ui/Loading'
import PasswordField from '../components/ui/PasswordField'

/** Supabase won't send another code to the same address sooner than this. */
const RESEND_SECONDS = 60

/**
 * join / login: email and password. forgot: ask for a reset code. confirm: the code that finishes joining.
 * reset: the code plus a new password. password: the code was right, but the password still has to be saved.
 */
type Step = 'join' | 'login' | 'forgot' | 'confirm' | 'reset' | 'password'

const text: Record<Step, { script: string; title: string; button: string }> = {
  join: { script: 'hello, gorgeous', title: 'Join us', button: 'Join us' },
  login: { script: 'welcome back', title: 'Log in', button: 'Log in' },
  forgot: { script: 'no worries', title: 'Forgot your password?', button: 'Email me a code' },
  confirm: { script: 'check your email', title: 'Enter your code', button: 'Confirm my email' },
  reset: { script: 'check your email', title: 'Choose a new password', button: 'Save and log in' },
  password: { script: 'almost there', title: 'Choose a password', button: 'Save password' },
}

const linkClass =
  'min-h-11 text-rose-deep underline-offset-4 hover:underline disabled:text-ink-soft disabled:no-underline'

export default function SignIn({ joining = false }: { joining?: boolean }) {
  const { status } = useAccount()
  const navigate = useNavigate()
  const typedEmail = (useLocation().state as { email?: string } | null)?.email ?? ''
  const [step, setStep] = useState<Step>(joining ? 'join' : 'login')
  const [email, setEmail] = useState(typedEmail)
  const [password, setPassword] = useState('')
  const [code, setCode] = useState('')
  const [wait, setWait] = useState(0)
  const [busy, setBusy] = useState(false)
  // a right code signs in at once; stay here until the password is saved too
  const [saving, setSaving] = useState(false)
  // signed in by a code, but the password isn't saved yet
  const unsaved = useRef(false)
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

  // leaving without saving a password signs out again, so nobody stays in thinking it was changed
  useEffect(
    () => () => {
      if (unsaved.current) void signOutCustomer()
    },
    [],
  )

  if (!accountsEnabled) return <Navigate to="/" replace />
  if (status === 'in' && !saving) return <Navigate to="/account" replace />
  if (status === 'checking') return <Loading />

  const address = email.trim()
  const hasCode = step === 'confirm' || step === 'reset'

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

  function go(next: Step) {
    setStep(next)
    setError('')
    setCode('')
    if (next === 'confirm' || next === 'reset') setWait(RESEND_SECONDS)
    if (next === 'login' || next === 'forgot' || next === 'reset') setPassword('')
  }

  async function finish(type: 'signup' | 'recovery') {
    setSaving(true)
    try {
      await verifyCode(address, code, type)
    } catch (e) {
      setSaving(false)
      throw e
    }
    // also when joining: someone else may have started an account with this address and their own password
    unsaved.current = true
    setStep('password')
    await finishPassword()
  }

  async function finishPassword() {
    await savePassword(password)
    unsaved.current = false
    setSaving(false)
  }

  const submitStep: Record<Step, () => Promise<void>> = {
    join: async () => {
      await join(address, password)
      go('confirm')
    },
    login: async () => {
      if (await logIn(address, password)) return
      await resendJoinCode(address)
      go('confirm')
    },
    forgot: async () => {
      await sendResetCode(address)
      go('reset')
    },
    confirm: () => finish('signup'),
    reset: () => finish('recovery'),
    password: finishPassword,
  }

  const resend = () =>
    run(async () => {
      await (step === 'reset' ? sendResetCode(address) : resendJoinCode(address))
      setCode('')
      setWait(RESEND_SECONDS)
    })

  function submit(e: FormEvent) {
    e.preventDefault()
    void run(submitStep[step])
  }

  const sentTo = <strong className="break-words font-medium text-ink">{address}</strong>

  return (
    <section className="relative -mt-16 overflow-hidden pb-32 pt-28 md:-mt-20 md:pb-24 md:pt-36">
      <div className="absolute inset-0 bg-gradient-to-b from-blush/80 via-porcelain to-porcelain" />
      <div className="blob -left-20 top-0 h-80 w-80 bg-ballet" />
      <div className="blob right-[-6rem] top-10 h-96 w-96 bg-lilac" style={{ animationDelay: '-6s' }} />
      <Container className="relative">
        <form onSubmit={submit} className="glass mx-auto max-w-md rounded-[2rem] p-7 sm:p-9">
          <p className="font-script text-4xl text-rose-deep">{text[step].script}</p>
          <h1 className="mt-1 font-display text-3xl font-light text-ink">{text[step].title}</h1>
          <p className="mt-2 text-sm text-ink-soft" role="status">
            {step === 'join' && 'See your bookings, save your details and book faster.'}
            {step === 'login' && 'See your bookings and your saved details.'}
            {step === 'forgot' && 'Tell us your email and we’ll send a code to choose a new password.'}
            {step === 'confirm' && joining && (
              <>
                We sent a code to {sentTo}. It can take a minute, and may be in your spam folder. If you already
                have an account you won’t get a code: log in instead.
              </>
            )}
            {step === 'confirm' && !joining && (
              <>
                Your email still needs confirming. Enter the code we sent to {sentTo}. It can take a minute, and
                may be in your spam folder.
              </>
            )}
            {step === 'reset' && (
              <>
                If {sentTo} has an account, we’ve sent it a code. It can take a minute, and may be in your spam
                folder.
              </>
            )}
            {step === 'password' &&
              'Your code was right, but your password isn’t saved yet. If you leave now, you’ll need a new code.'}
          </p>

          {error && (
            <p role="alert" className="mt-5 rounded-2xl bg-blush px-4 py-3 text-sm text-rose-deep">
              {error}
            </p>
          )}

          {googleEnabled && (step === 'join' || step === 'login') && (
            <div className="mt-6">
              <GoogleButton disabled={busy} onClick={() => run(signInWithGoogle)} />
              <p className="mt-5 flex items-center gap-3 text-sm text-ink-soft before:h-px before:flex-1 before:bg-ink/10 after:h-px after:flex-1 after:bg-ink/10">
                or use your email
              </p>
            </div>
          )}

          {(step === 'join' || step === 'login' || step === 'forgot') && (
            <label className="mt-6 flex flex-col gap-1.5 text-sm font-medium text-ink">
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

          {hasCode && (
            <label className="mt-6 flex flex-col gap-1.5 text-sm font-medium text-ink">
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
          )}

          {step === 'login' && <PasswordField label="Password" value={password} onChange={setPassword} />}
          {(step === 'join' || step === 'reset' || step === 'password') && (
            <PasswordField
              isNew
              label={step === 'reset' ? 'New password' : 'Password'}
              value={password}
              onChange={setPassword}
            />
          )}

          {step === 'login' && (
            <button type="button" onClick={() => go('forgot')} className={`${linkClass} mt-1 text-sm`}>
              Forgot your password?
            </button>
          )}

          <Button type="submit" disabled={busy} className="mt-6 w-full text-base">
            {busy ? 'One moment…' : text[step].button} <Icon name="arrow" className="h-4 w-4" />
          </Button>

          {hasCode && (
            <div className="mt-4 flex flex-wrap justify-between gap-x-4 text-sm">
              <button type="button" disabled={busy || wait > 0} onClick={resend} className={linkClass}>
                {wait > 0 ? `Send again in ${wait}s` : 'Send a new code'}
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => go(step === 'reset' ? 'forgot' : joining ? 'join' : 'login')}
                className={linkClass}
              >
                Use another email
              </button>
            </div>
          )}

          {step !== 'password' && (step !== 'confirm' || joining) && (
            <p className="mt-4 text-center text-sm text-ink-soft">
              {step === 'login' ? 'New here? ' : 'Already have an account? '}
              {step === 'forgot' || step === 'reset' ? (
                <button type="button" disabled={busy} onClick={() => go('login')} className={linkClass}>
                  Log in
                </button>
              ) : (
                <Link
                  to={step === 'login' ? '/join' : '/sign-in'}
                  state={{ email: address }}
                  className="inline-block py-3 text-rose-deep underline-offset-4 hover:underline"
                >
                  {step === 'login' ? 'Join us' : 'Log in'}
                </Link>
              )}
            </p>
          )}
        </form>
      </Container>
    </section>
  )
}
