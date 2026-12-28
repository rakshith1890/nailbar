import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { useAccount } from '../context/AccountContext'
import { useBranding } from '../context/BrandingContext'
import { telHref } from '../data/business'
import {
  ANY_TIME,
  bookable,
  bookableByKey,
  dayLabel,
  estimate,
  isoDate,
  parseIso,
  slotsFor,
  upcomingDays,
  type PickedService,
} from '../lib/booking'
import { plus } from '../lib/price'
import { addAppointment, addLead } from '../lib/store'
import AnimatedHeadline from '../components/motion/AnimatedHeadline'
import Container from '../components/ui/Container'
import { Button, ButtonA, ButtonLink } from '../components/ui/Button'
import Icon from '../components/ui/Icon'
import { inputClass } from '../components/ui/input'

const steps = ['Services', 'Day & time', 'Your details']

function Stepper({ step, onJump }: { step: number; onJump: (i: number) => void }) {
  return (
    <ol className="flex items-center gap-2" aria-label="Booking steps">
      {steps.map((label, i) => {
        const done = i < step
        const current = i === step
        return (
          <li key={label} className="flex flex-1 items-center gap-2 last:flex-none">
            <button
              type="button"
              disabled={!done}
              onClick={() => onJump(i)}
              aria-current={current ? 'step' : undefined}
              className="flex min-h-11 items-center gap-2 rounded-full pr-2 text-sm disabled:cursor-default"
            >
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-medium transition-all duration-500 ${
                  current
                    ? 'btn-jelly scale-110'
                    : done
                      ? 'bg-ink text-porcelain'
                      : 'bg-white/70 text-ink-soft'
                }`}
              >
                {done ? '✓' : i + 1}
              </span>
              <span className={`hidden sm:inline ${current ? 'font-medium text-ink' : 'text-ink-soft'}`}>
                {label}
              </span>
            </button>
            {i < steps.length - 1 && (
              <span className="relative h-px flex-1 overflow-hidden bg-ink/15">
                <span
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-rose-glaze to-lilac-deep transition-[width] duration-700"
                  style={{ width: done ? '100%' : '0%' }}
                />
              </span>
            )}
          </li>
        )
      })}
    </ol>
  )
}

function ServicePicker({ picked, toggle }: { picked: string[]; toggle: (key: string) => void }) {
  const [tab, setTab] = useState(bookable[0].id)
  const cat = bookable.find((c) => c.id === tab) ?? bookable[0]
  return (
    <div>
      <h2 className="font-display text-3xl font-light text-ink">What are we doing today?</h2>
      <p className="mt-1 text-ink-soft">Pick one or more. Every price is a starting price.</p>

      <div
        role="tablist"
        aria-label="Menu categories"
        className="-mx-4 mt-6 flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {bookable.map((c) => {
          const count = c.items.filter((i) => picked.includes(i.key)).length
          const active = c.id === tab
          return (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(c.id)}
              className={`flex min-h-11 shrink-0 items-center gap-2 rounded-full px-4 text-sm transition-colors ${
                active ? 'btn-jelly font-medium' : 'glass text-ink-soft hover:text-ink'
              }`}
            >
              {c.tab}
              {count > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-ink px-1 text-[0.7rem] text-porcelain">
                  {count}
                </span>
              )}
            </button>
          )
        })}
      </div>

      <ul key={tab} className="gallery-in mt-4 grid gap-3 sm:grid-cols-2">
        {cat.items.map((item, i) => {
          const on = picked.includes(item.key)
          return (
            <li key={item.key} className="gallery-in" style={{ ['--i' as string]: i }}>
              <button
                type="button"
                role="checkbox"
                aria-checked={on}
                onClick={() => toggle(item.key)}
                className={`group flex h-full w-full items-start gap-3 rounded-[1.5rem] border p-4 text-left transition-all duration-300 ${
                  on
                    ? 'border-rose-glaze bg-white shadow-[0_18px_40px_-26px_rgba(181,83,107,0.7)]'
                    : 'border-white/80 bg-white/55 hover:-translate-y-0.5 hover:bg-white/80'
                }`}
              >
                <span
                  className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs transition-all duration-300 ${
                    on ? 'btn-jelly scale-110 border-transparent' : 'border-ink/25 bg-white'
                  }`}
                >
                  {on ? '✓' : ''}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-lg leading-snug text-ink">{item.name}</span>
                  {item.time && <span className="mt-0.5 block text-xs text-ink-soft">{item.time}</span>}
                </span>
                <span className="shrink-0 font-medium text-rose-deep">{plus(item.price)}</span>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function TimePicker({
  date,
  time,
  guests,
  setDate,
  setTime,
  setGuests,
}: {
  date: string
  time: string
  guests: number
  setDate: (d: string) => void
  setTime: (t: string) => void
  setGuests: (n: number) => void
}) {
  const days = useMemo(() => upcomingDays(14), [])
  const slots = date ? slotsFor(parseIso(date)) : []
  const groups = [
    { label: 'Morning', items: slots.filter((s) => s.endsWith('AM')) },
    {
      label: 'Afternoon',
      items: slots.filter((s) => s.endsWith('PM') && (parseInt(s) < 5 || parseInt(s) === 12)),
    },
    {
      label: 'Evening',
      items: slots.filter((s) => s.endsWith('PM') && parseInt(s) >= 5 && parseInt(s) !== 12),
    },
  ].filter((g) => g.items.length)

  return (
    <div>
      <h2 className="font-display text-3xl font-light text-ink">When suits you?</h2>
      <p className="mt-1 text-ink-soft">
        Pick a day and a time you&rsquo;d like. We&rsquo;ll confirm it with you.
      </p>

      <div className="-mx-4 mt-6 flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden">
        {days.map((d, i) => {
          const iso = isoDate(d)
          const on = iso === date
          return (
            <button
              key={iso}
              type="button"
              aria-pressed={on}
              aria-label={dayLabel(iso)}
              onClick={() => {
                setDate(iso)
                setTime('')
              }}
              className={`flex w-[4.5rem] shrink-0 flex-col items-center rounded-[1.25rem] py-3 transition-all duration-300 ${
                on ? 'btn-jelly -translate-y-0.5' : 'glass text-ink hover:-translate-y-0.5'
              }`}
            >
              <span
                className={`text-[0.65rem] uppercase tracking-[0.18em] ${on ? 'text-ink/80' : 'text-ink-soft'}`}
              >
                {i === 0 && iso === isoDate(new Date())
                  ? 'Today'
                  : d.toLocaleDateString('en-US', { weekday: 'short' })}
              </span>
              <span className="font-display text-2xl leading-tight">{d.getDate()}</span>
              <span className={`text-[0.7rem] ${on ? 'text-ink/80' : 'text-ink-soft'}`}>
                {d.toLocaleDateString('en-US', { month: 'short' })}
              </span>
            </button>
          )
        })}
      </div>

      {date ? (
        <div key={date} className="gallery-in mt-6 space-y-5">
          <button
            type="button"
            aria-pressed={time === ANY_TIME}
            onClick={() => setTime(ANY_TIME)}
            className={`flex min-h-11 items-center gap-2 rounded-full px-5 text-sm transition-colors ${
              time === ANY_TIME ? 'btn-jelly font-medium' : 'glass text-ink hover:bg-white/90'
            }`}
          >
            <Icon name="sparkle" className="h-4 w-4" /> I&rsquo;m flexible, any time that day
          </button>
          {groups.map((g) => (
            <div key={g.label}>
              <p className="text-[0.7rem] font-medium uppercase tracking-[0.24em] text-rose-deep">
                {g.label}
              </p>
              <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-5">
                {g.items.map((s) => (
                  <button
                    key={s}
                    type="button"
                    aria-pressed={time === s}
                    onClick={() => setTime(s)}
                    className={`min-h-11 rounded-full text-sm transition-all duration-300 ${
                      time === s ? 'btn-jelly font-medium' : 'bg-white/60 text-ink hover:bg-white'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="mt-6 rounded-[1.5rem] border border-dashed border-ink/20 px-5 py-6 text-center text-sm text-ink-soft">
          Choose a day to see times.
        </p>
      )}

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-[1.5rem] bg-white/55 p-4">
        <div>
          <p className="font-medium text-ink">How many of you?</p>
          <p className="text-sm text-ink-soft">Coming with friends? We&rsquo;ll plan the chairs.</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="One fewer guest"
            disabled={guests <= 1}
            onClick={() => setGuests(guests - 1)}
            className="glass flex h-11 w-11 items-center justify-center rounded-full text-xl text-ink disabled:opacity-40"
          >
            &minus;
          </button>
          <span className="w-10 text-center font-display text-2xl text-ink" aria-live="polite">
            {guests}
          </span>
          <button
            type="button"
            aria-label="One more guest"
            disabled={guests >= 8}
            onClick={() => setGuests(guests + 1)}
            className="glass flex h-11 w-11 items-center justify-center rounded-full text-xl text-ink disabled:opacity-40"
          >
            +
          </button>
        </div>
      </div>
    </div>
  )
}

function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5 text-sm font-medium text-ink">
      <span>
        {label}
        {hint && <span className="ml-2 font-normal text-ink-soft">{hint}</span>}
      </span>
      {children}
    </label>
  )
}

interface Details {
  name: string
  phone: string
  email: string
  notes: string
  contactPref: 'call' | 'text'
}

function DetailsForm({ details, set }: { details: Details; set: (patch: Partial<Details>) => void }) {
  return (
    <div>
      <h2 className="font-display text-3xl font-light text-ink">Almost there</h2>
      <p className="mt-1 text-ink-soft">Where can we reach you to confirm?</p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Field label="Your name">
            <input
              required
              autoComplete="name"
              value={details.name}
              onChange={(e) => set({ name: e.target.value })}
              className={inputClass}
            />
          </Field>
        </div>
        <Field label="Phone">
          <input
            required
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            minLength={7}
            value={details.phone}
            onChange={(e) => set({ phone: e.target.value })}
            className={inputClass}
          />
        </Field>
        <Field label="Email" hint="optional">
          <input
            type="email"
            autoComplete="email"
            value={details.email}
            onChange={(e) => set({ email: e.target.value })}
            className={inputClass}
          />
        </Field>
        <fieldset className="sm:col-span-2">
          <legend className="text-sm font-medium text-ink">Confirm by</legend>
          <div className="mt-2 inline-flex rounded-full bg-white/60 p-1">
            {(['call', 'text'] as const).map((p) => (
              <button
                key={p}
                type="button"
                aria-pressed={details.contactPref === p}
                onClick={() => set({ contactPref: p })}
                className={`flex min-h-11 items-center gap-2 rounded-full px-5 text-sm capitalize transition-colors ${
                  details.contactPref === p ? 'btn-jelly font-medium' : 'text-ink-soft hover:text-ink'
                }`}
              >
                <Icon name={p === 'call' ? 'phone' : 'chat'} className="h-4 w-4" /> {p}
              </button>
            ))}
          </div>
        </fieldset>
        <div className="sm:col-span-2">
          <Field label="Anything we should know?" hint="optional">
            <textarea
              rows={3}
              value={details.notes}
              onChange={(e) => set({ notes: e.target.value })}
              placeholder="A colour you love, a design screenshot you'll bring, a scent choice…"
              className={`${inputClass} resize-y`}
            />
          </Field>
        </div>
      </div>
    </div>
  )
}

function Summary({
  picked,
  date,
  time,
  guests,
  remove,
}: {
  picked: PickedService[]
  date: string
  time: string
  guests: number
  remove: (key: string) => void
}) {
  const est = estimate(picked)
  return (
    <div className="glass rounded-[2rem] p-6">
      <p className="font-script text-3xl text-rose-deep">your visit</p>
      {picked.length === 0 ? (
        <p className="mt-3 text-sm text-ink-soft">Nothing picked yet. Choose a service to start.</p>
      ) : (
        <ul className="mt-3 space-y-2">
          {picked.map((p) => (
            <li key={p.key} className="gallery-in flex items-start gap-2 text-sm">
              <span className="min-w-0 flex-1">
                <span className="block text-ink">{p.name}</span>
                <span className="text-xs text-ink-soft">{p.category}</span>
              </span>
              <span className="shrink-0 text-rose-deep">{plus(p.price)}</span>
              <button
                type="button"
                onClick={() => remove(p.key)}
                aria-label={`Remove ${p.name}`}
                className="-my-2 -mr-2 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-ink-soft hover:bg-white/70 hover:text-ink"
              >
                <Icon name="close" className="h-3.5 w-3.5" />
              </button>
            </li>
          ))}
        </ul>
      )}
      <dl className="mt-5 space-y-2 border-t border-ink/10 pt-4 text-sm">
        <div className="flex justify-between gap-3">
          <dt className="text-ink-soft">When</dt>
          <dd className="text-right text-ink">
            {date ? `${dayLabel(date)}${time ? ` · ${time}` : ''}` : '—'}
          </dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt className="text-ink-soft">Guests</dt>
          <dd className="text-ink">{guests}</dd>
        </div>
        {est && (
          <div className="flex items-baseline justify-between gap-3">
            <dt className="text-ink-soft">Starting from</dt>
            <dd className="font-display text-2xl text-ink">
              {est}
              {guests > 1 && <span className="ml-1 text-xs text-ink-soft">each</span>}
            </dd>
          </div>
        )}
      </dl>
      <p className="mt-4 text-xs leading-relaxed text-ink-soft">
        Prices may vary with length, design and add-ons. Complimentary drinks while you&rsquo;re here.
      </p>
    </div>
  )
}

export default function BookAppointment() {
  const { branding } = useBranding()
  const { email: accountEmail, customer } = useAccount()
  const [step, setStep] = useState(0)
  const [picked, setPicked] = useState<string[]>([])
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [guests, setGuests] = useState(1)
  const [details, setDetails] = useState<Details>({
    name: '',
    phone: '',
    email: '',
    notes: '',
    contactPref: 'call',
  })
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)
  const [sendError, setSendError] = useState('')
  const top = useRef<HTMLDivElement>(null)
  const first = useRef(true)

  // Customers with saved details don't retype them; anything already typed is kept. Without saved details
  // the email stays empty too, so staff booking for someone don't send their own.
  useEffect(() => {
    setDetails((d) => ({
      ...d,
      name: d.name || customer?.name || '',
      phone: d.phone || customer?.phone || '',
      email: d.email || (customer ? accountEmail : ''),
    }))
  }, [customer, accountEmail])

  const pickedServices = picked.map((k) => bookableByKey[k]).filter(Boolean)
  const toggle = (key: string) =>
    setPicked((p) => (p.includes(key) ? p.filter((k) => k !== key) : [...p, key]))

  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    const y = (top.current?.getBoundingClientRect().top ?? 0) + window.scrollY - 96
    if (window.scrollY > y) window.scrollTo({ top: y, behavior: 'smooth' })
  }, [step, done])

  const canNext = step === 0 ? picked.length > 0 : step === 1 ? Boolean(date && time) : true
  const hint = step === 0 ? 'Pick at least one service' : 'Pick a day and a time'

  function next() {
    if (!canNext) return setError(hint + '.')
    setError('')
    setStep((s) => s + 1)
  }

  async function submit(e: FormEvent) {
    e.preventDefault()
    if (sending) return
    const names = pickedServices.map((p) => p.name)
    setSending(true)
    setSendError('')
    try {
      await addAppointment({
        serviceId: picked[0],
        serviceName: names.join(', '),
        services: names,
        estimate: estimate(pickedServices),
        date,
        time,
        guests,
        contactPref: details.contactPref,
        name: details.name.trim(),
        phone: details.phone.trim(),
        email: details.email.trim(),
        notes: details.notes.trim() || undefined,
      })
      // the contact copy is a nice-to-have: the request itself is already saved
      await addLead({
        name: details.name.trim(),
        phone: details.phone.trim(),
        email: details.email.trim(),
        serviceInterest: names.join(', '),
        source: 'booking-form',
      }).catch(() => undefined)
      setDone(true)
    } catch {
      setSendError(`We couldn't send that just now. Please try again, or call us at ${branding.phone}.`)
    } finally {
      setSending(false)
    }
  }

  return (
    <>
      <section className="relative -mt-16 overflow-hidden pb-8 pt-28 text-center md:-mt-20 md:pb-10 md:pt-36">
        <div className="absolute inset-0 bg-gradient-to-b from-blush/80 via-porcelain to-porcelain" />
        <div className="blob -left-20 top-0 h-80 w-80 bg-ballet" />
        <div className="blob right-[-6rem] top-10 h-96 w-96 bg-lilac" style={{ animationDelay: '-6s' }} />
        <Container className="relative">
          <p className="word-rise text-[0.7rem] font-medium uppercase tracking-[0.3em] text-rose-deep">
            Request a time
          </p>
          <AnimatedHeadline
            text="Save me a"
            accents={['chair', 'pedi', 'moment', 'cocktail']}
            className="mx-auto mt-4 max-w-3xl font-display text-[2.75rem] font-light leading-[1] tracking-tight text-ink sm:text-6xl"
          />
          <p className="word-rise mx-auto mt-5 max-w-lg text-ink-soft" style={{ ['--i' as string]: 4 }}>
            Send us a request and we&rsquo;ll call or text to confirm. In a hurry?{' '}
            <a
              href={telHref(branding.phone)}
              className="font-medium text-rose-deep underline-offset-4 hover:underline"
            >
              Call {branding.phone}
            </a>
            .
          </p>
        </Container>
      </section>

      <section className="pb-32 md:pb-16">
        <Container>
          <div ref={top} />
          {done ? (
            <div
              className="glass mx-auto flex max-w-xl flex-col items-center gap-4 rounded-[2rem] px-6 py-12 text-center"
              role="status"
            >
              <span className="sparkle flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-ballet to-lilac text-rose-deep">
                <Icon name="sparkle" className="h-7 w-7" />
              </span>
              <p className="font-script text-5xl text-rose-deep">request sent!</p>
              <p className="font-display text-2xl text-ink">
                {pickedServices.map((p) => p.name).join(' + ')}
              </p>
              <p className="text-ink-soft">
                {dayLabel(date)} · {time}
                {guests > 1 ? ` · ${guests} guests` : ''}
              </p>
              <p className="max-w-sm rounded-[1.25rem] bg-white/70 px-4 py-3 text-sm text-ink">
                This isn&rsquo;t confirmed yet. We&rsquo;ll {details.contactPref} you at{' '}
                <strong className="font-medium">{details.phone}</strong> to lock in your time.
              </p>
              <div className="mt-2 flex flex-wrap justify-center gap-3">
                <ButtonA href={telHref(branding.phone)} className="px-6">
                  <Icon name="phone" className="h-4 w-4" /> Call {branding.phone}
                </ButtonA>
                <ButtonLink to="/" variant="ghost">
                  Back home
                </ButtonLink>
              </div>
            </div>
          ) : (
            <div className="grid items-start gap-8 lg:grid-cols-[1fr_22rem]">
              <form className="min-w-0" onSubmit={step === 2 ? submit : (e) => (e.preventDefault(), next())}>
                <div className="glass rounded-[2rem] p-5 sm:p-8">
                  <Stepper step={step} onJump={(i) => setStep(i)} />
                  <div key={step} className="gallery-in mt-8">
                    {step === 0 && <ServicePicker picked={picked} toggle={toggle} />}
                    {step === 1 && (
                      <TimePicker
                        date={date}
                        time={time}
                        guests={guests}
                        setDate={setDate}
                        setTime={setTime}
                        setGuests={setGuests}
                      />
                    )}
                    {step === 2 && (
                      <DetailsForm
                        details={details}
                        set={(patch) => setDetails((d) => ({ ...d, ...patch }))}
                      />
                    )}
                  </div>

                  {sendError && step === 2 && (
                    <p
                      role="alert"
                      className="mt-6 rounded-[1.25rem] bg-blush px-4 py-3 text-center text-sm text-rose-deep"
                    >
                      {sendError}
                    </p>
                  )}

                  {error && !canNext && (
                    <p
                      role="alert"
                      className="mt-6 rounded-full bg-blush px-4 py-2 text-center text-sm text-rose-deep"
                    >
                      {error}
                    </p>
                  )}

                  <div className="mt-8 hidden items-center justify-between gap-3 md:flex">
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={() => setStep((s) => s - 1)}
                      disabled={step === 0}
                    >
                      Back
                    </Button>
                    <Button type="submit" className="px-8">
                      {step === 2 ? (sending ? 'Sending…' : 'Send request') : 'Continue'}{' '}
                      <Icon name="arrow" className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                {/* phones: sticky action bar with the running total */}
                <div
                  className="glass fixed inset-x-3 bottom-3 z-40 flex items-center gap-2 rounded-full p-1.5 pl-3 md:hidden"
                  style={{ paddingBottom: 'max(0.375rem, env(safe-area-inset-bottom))' }}
                >
                  {step > 0 && (
                    <button
                      type="button"
                      aria-label="Back"
                      onClick={() => setStep((s) => s - 1)}
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/70 text-ink"
                    >
                      <Icon name="arrow" className="h-4 w-4 rotate-180" />
                    </button>
                  )}
                  <span className="min-w-0 flex-1 truncate text-sm text-ink">
                    {picked.length ? (
                      <>
                        <strong className="font-medium">{picked.length}</strong> picked
                        {estimate(pickedServices) && (
                          <span className="text-ink-soft"> · from {estimate(pickedServices)}</span>
                        )}
                      </>
                    ) : (
                      <span className="text-ink-soft">Pick a service</span>
                    )}
                  </span>
                  <Button type="submit" className="shrink-0 px-5">
                    {step === 2 ? (sending ? 'Sending…' : 'Send') : 'Next'}{' '}
                    <Icon name="arrow" className="h-4 w-4" />
                  </Button>
                </div>
              </form>

              <aside className="lg:sticky lg:top-28">
                <Summary picked={pickedServices} date={date} time={time} guests={guests} remove={toggle} />
                <p className="mt-4 text-center text-sm text-ink-soft">
                  Questions first?{' '}
                  <Link to="/contact" className="text-rose-deep underline-offset-4 hover:underline">
                    Contact us
                  </Link>
                </p>
              </aside>
            </div>
          )}
        </Container>
      </section>
    </>
  )
}
