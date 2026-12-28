import { useCallback, useEffect, useState, type FormEvent } from 'react'
import { Navigate } from 'react-router-dom'
import { useAccount } from '../context/AccountContext'
import { useBranding } from '../context/BrandingContext'
import { telHref } from '../data/business'
import {
  accountsEnabled,
  deleteMyAccount,
  getMyBookings,
  saveCustomer,
  signOutCustomer,
  type Booking,
  type Customer,
} from '../lib/account'
import { dayLabel } from '../lib/booking'
import Container from '../components/ui/Container'
import { Button, ButtonLink } from '../components/ui/Button'
import Icon from '../components/ui/Icon'
import { inputClass } from '../components/ui/input'

const card = 'glass rounded-[2rem] p-6 sm:p-8'
const blank: Customer = { name: '', phone: '', birthMonth: null, birthDay: null, emailOffers: false }

const months = Array.from({ length: 12 }, (_, i) =>
  new Date(2024, i, 1).toLocaleDateString('en-US', { month: 'long' }),
)
/** 2024 is a leap year, so 29 February can be picked. */
const daysIn = (month: number) => new Date(2024, month, 0).getDate()

const statusLabel: Record<Booking['status'], string> = {
  pending: 'Waiting for us to confirm',
  confirmed: 'Confirmed',
  completed: 'Completed',
  cancelled: 'Cancelled',
}

function Loading() {
  return (
    <p role="status" className="py-24 text-center font-script text-4xl text-rose-deep">
      just a sec…
    </p>
  )
}

function DetailsCard({ saved }: { saved: Customer | null }) {
  const { userId, email, reload } = useAccount()
  const [form, setForm] = useState(saved ?? blank)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState<{ ok: boolean; text: string }>()

  const set = (patch: Partial<Customer>) => {
    setForm((f) => ({ ...f, ...patch }))
    setMessage(undefined)
  }

  async function submit(e: FormEvent) {
    e.preventDefault()
    if (busy) return
    const next = { ...form, name: form.name.trim(), phone: form.phone.trim() }
    if (!next.name) return setMessage({ ok: false, text: 'Please add your name.' })
    if (!next.birthMonth !== !next.birthDay)
      return setMessage({ ok: false, text: 'Please pick both the month and the day, or leave both empty.' })
    setBusy(true)
    try {
      await saveCustomer(userId, next)
      setMessage({ ok: true, text: 'Saved.' })
      await reload()
    } catch {
      setMessage({ ok: false, text: 'We couldn’t save that just now. Please try again.' })
    } finally {
      setBusy(false)
    }
  }

  return (
    <form onSubmit={submit} className={card}>
      <h2 className="font-display text-2xl font-light text-ink">Your details</h2>
      <p className="mt-1 text-sm text-ink-soft">
        {saved ? 'We fill these in when you request a time.' : 'Tell us who you are, and we’ll fill this in when you book.'}
      </p>

      <div className="mt-6 grid gap-5">
        <label className="flex flex-col gap-1.5 text-sm font-medium text-ink">
          Your name
          <input
            required
            maxLength={120}
            autoComplete="name"
            value={form.name}
            onChange={(e) => set({ name: e.target.value })}
            className={inputClass}
          />
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-medium text-ink">
          <span>
            Phone <span className="ml-1 font-normal text-ink-soft">optional</span>
          </span>
          <input
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            minLength={7}
            maxLength={30}
            value={form.phone}
            onChange={(e) => set({ phone: e.target.value })}
            className={inputClass}
          />
        </label>
        <div className="text-sm font-medium text-ink">
          Email
          <p className="mt-1 break-words text-base font-normal text-ink-soft">{email}</p>
        </div>
        <fieldset>
          <legend className="text-sm font-medium text-ink">
            Birthday <span className="ml-1 font-normal text-ink-soft">optional, no year needed</span>
          </legend>
          <div className="mt-1.5 grid grid-cols-[1.6fr_1fr] gap-3">
            <select
              aria-label="Birthday month"
              value={form.birthMonth ?? ''}
              onChange={(e) => {
                const birthMonth = Number(e.target.value) || null
                const tooLate = birthMonth && form.birthDay && form.birthDay > daysIn(birthMonth)
                set({ birthMonth, birthDay: tooLate || !birthMonth ? null : form.birthDay })
              }}
              className={inputClass}
            >
              <option value="">Month</option>
              {months.map((m, i) => (
                <option key={m} value={i + 1}>
                  {m}
                </option>
              ))}
            </select>
            <select
              aria-label="Birthday day"
              value={form.birthDay ?? ''}
              onChange={(e) => set({ birthDay: Number(e.target.value) || null })}
              className={inputClass}
            >
              <option value="">Day</option>
              {Array.from({ length: daysIn(form.birthMonth ?? 1) }, (_, i) => (
                <option key={i} value={i + 1}>
                  {i + 1}
                </option>
              ))}
            </select>
          </div>
        </fieldset>
        <label className="flex cursor-pointer items-start gap-3 rounded-[1.25rem] bg-white/55 p-4 text-sm text-ink">
          <input
            type="checkbox"
            checked={form.emailOffers}
            onChange={(e) => set({ emailOffers: e.target.checked })}
            className="mt-0.5 h-5 w-5 shrink-0 accent-rose-deep"
          />
          <span>
            Email me birthday wishes and promotions.
            <span className="mt-0.5 block text-ink-soft">You can change this here at any time.</span>
          </span>
        </label>
      </div>

      {message && (
        <p
          role={message.ok ? 'status' : 'alert'}
          className={`mt-5 rounded-2xl px-4 py-3 text-sm ${message.ok ? 'bg-white/70 text-ink' : 'bg-blush text-rose-deep'}`}
        >
          {message.text}
        </p>
      )}
      <Button type="submit" disabled={busy} className="mt-6 w-full sm:w-auto sm:px-8">
        {busy ? 'Saving…' : 'Save details'}
      </Button>
    </form>
  )
}

function BookingsCard() {
  const [bookings, setBookings] = useState<Booking[]>()
  const [failed, setFailed] = useState(false)

  const load = useCallback(async () => {
    setFailed(false)
    try {
      setBookings(await getMyBookings())
    } catch {
      setFailed(true)
    }
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  return (
    <section className={card} aria-labelledby="my-bookings">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="my-bookings" className="font-display text-2xl font-light text-ink">
          Your bookings
        </h2>
        <ButtonLink to="/book">
          <Icon name="calendar" className="h-4 w-4" /> Request a time
        </ButtonLink>
      </div>
      {failed ? (
        <p role="alert" className="mt-6 text-sm text-ink-soft">
          We couldn&rsquo;t load your bookings.{' '}
          <button type="button" onClick={load} className="min-h-11 text-rose-deep underline underline-offset-4">
            Try again
          </button>
        </p>
      ) : !bookings ? (
        <p role="status" className="mt-6 text-sm text-ink-soft">
          Loading…
        </p>
      ) : bookings.length === 0 ? (
        <p className="mt-6 rounded-[1.5rem] border border-dashed border-ink/20 px-5 py-8 text-center text-sm text-ink-soft">
          No bookings yet. Your first one will show here.
        </p>
      ) : (
        <ul className="mt-6 space-y-3">
          {bookings.map((b) => (
            <li key={b.id} className="rounded-[1.5rem] bg-white/60 p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <p className="font-medium text-ink">
                  {dayLabel(b.date)} · {b.time}
                </p>
                <p className={`text-sm ${b.status === 'cancelled' ? 'text-ink-soft' : 'text-rose-deep'}`}>
                  {statusLabel[b.status]}
                </p>
              </div>
              <p className="mt-1 text-sm text-ink-soft">
                {b.serviceName}
                {b.guests > 1 && ` · ${b.guests} guests`}
                {b.estimate && ` · from ${b.estimate}`}
              </p>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

function LeaveCard() {
  const { branding } = useBranding()
  const [asking, setAsking] = useState(false)
  const [busy, setBusy] = useState(false)
  const [failed, setFailed] = useState(false)

  async function remove() {
    setBusy(true)
    setFailed(false)
    try {
      await deleteMyAccount()
    } catch {
      setFailed(true)
      setBusy(false)
    }
  }

  return (
    <div className="mt-8 text-center text-sm text-ink-soft">
      {asking ? (
        <div className="glass mx-auto max-w-lg rounded-[2rem] p-6">
          <p className="text-ink">Delete your account?</p>
          <p className="mt-1">
            Your saved details are removed for good. The salon keeps its record of your bookings, and any
            upcoming ones still stand.
          </p>
          {failed && (
            <p role="alert" className="mt-3 text-rose-deep">
              We couldn&rsquo;t delete it just now. Please try again, or call{' '}
              <a href={telHref(branding.phone)} className="underline">
                {branding.phone}
              </a>
              .
            </p>
          )}
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <Button type="button" variant="ghost" disabled={busy} onClick={() => setAsking(false)}>
              Keep my account
            </Button>
            <Button type="button" variant="ink" disabled={busy} onClick={remove}>
              {busy ? 'Deleting…' : 'Delete my account'}
            </Button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setAsking(true)}
          className="min-h-11 underline-offset-4 hover:text-ink hover:underline"
        >
          Delete my account
        </button>
      )}
    </div>
  )
}

export default function Account() {
  const { status, userId, customer, failed, reload } = useAccount()

  if (!accountsEnabled) return <Navigate to="/" replace />
  if (status === 'out') return <Navigate to="/sign-in" replace />

  const firstName = customer?.name.split(/\s+/)[0]

  return (
    <section className="relative -mt-16 overflow-hidden pb-32 pt-28 md:-mt-20 md:pb-20 md:pt-36">
      <div className="absolute inset-0 bg-gradient-to-b from-blush/80 via-porcelain to-porcelain" />
      <div className="blob -left-20 top-0 h-80 w-80 bg-ballet" />
      <div className="blob right-[-6rem] top-10 h-96 w-96 bg-lilac" style={{ animationDelay: '-6s' }} />
      <Container className="relative">
        {failed ? (
          <p role="alert" className="py-24 text-center text-ink-soft">
            We couldn&rsquo;t load your account.{' '}
            <button type="button" onClick={reload} className="min-h-11 text-rose-deep underline underline-offset-4">
              Try again
            </button>
          </p>
        ) : customer === undefined ? (
          <Loading />
        ) : (
          <>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="min-w-0">
                <p className="font-script text-4xl text-rose-deep">{firstName ? 'welcome back' : 'welcome'}</p>
                <h1 className="break-words font-display text-4xl font-light text-ink sm:text-5xl">
                  {firstName ? `Hi, ${firstName}` : 'My account'}
                </h1>
              </div>
              <Button type="button" variant="ghost" onClick={signOutCustomer}>
                <Icon name="logout" className="h-4 w-4" /> Sign out
              </Button>
            </div>
            <div className="mt-8 grid items-start gap-6 lg:grid-cols-2">
              <DetailsCard key={userId} saved={customer} />
              <BookingsCard key={`bookings-${userId}`} />
            </div>
            <LeaveCard />
          </>
        )}
      </Container>
    </section>
  )
}
