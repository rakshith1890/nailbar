import { useState, type FormEvent, type ReactNode } from 'react'
import { useBranding } from '../context/BrandingContext'
import { business, hoursRowCovers, openStatus, salonDay, smsHref, telHref } from '../data/business'
import { menu } from '../data/menu'
import { addLead } from '../lib/store'
import { useTilt } from '../lib/motion'
import AnimatedHeadline from '../components/motion/AnimatedHeadline'
import CtaBanner from '../components/home/CtaBanner'
import Container from '../components/ui/Container'
import { Button, ButtonA } from '../components/ui/Button'
import Icon from '../components/ui/Icon'

type IconName = Parameters<typeof Icon>[0]['name']

function Hero() {
  const { branding } = useBranding()
  const status = openStatus()
  return (
    <section className="relative -mt-16 overflow-hidden pb-12 pt-28 text-center md:-mt-20 md:pb-16 md:pt-40">
      <div className="absolute inset-0 bg-gradient-to-b from-blush/80 via-porcelain to-porcelain" />
      <div className="blob -left-24 top-4 h-80 w-80 bg-ballet" />
      <div className="blob right-[-6rem] top-16 h-96 w-96 bg-lilac" style={{ animationDelay: '-5s' }} />
      <div className="blob bottom-0 left-1/3 h-56 w-56 bg-champagne/80" style={{ animationDelay: '-10s' }} />
      <Container className="relative">
        <p className="word-rise text-[0.7rem] font-medium uppercase tracking-[0.3em] text-rose-deep">
          Visit & contact
        </p>
        <AnimatedHeadline
          text="Come in and"
          accents={['unwind', 'sip', 'sparkle', 'say hi']}
          className="mx-auto mt-5 max-w-3xl font-display text-[3rem] font-light leading-[1] tracking-tight text-ink sm:text-7xl"
        />
        <p
          className="word-rise mx-auto mt-6 max-w-lg text-lg leading-relaxed text-ink-soft"
          style={{ ['--i' as string]: 5 }}
        >
          The quickest way to book is a call or a text. We&rsquo;re on E US-175 in Kaufman, with a drink
          waiting for you.
        </p>
        <div
          className="word-rise mt-7 flex flex-wrap items-center justify-center gap-3"
          style={{ ['--i' as string]: 6 }}
        >
          <span className="glass inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm text-ink">
            <span
              className={`h-2 w-2 rounded-full ${status.open ? 'animate-pulse bg-emerald-500' : 'bg-rose-glaze'}`}
            />
            {status.label}
          </span>
          <ButtonA href={telHref(branding.phone)} className="px-7">
            <Icon name="phone" className="h-4 w-4" /> {branding.phone}
          </ButtonA>
        </div>
      </Container>
    </section>
  )
}

function WayCard({
  icon,
  label,
  value,
  note,
  href,
  external,
  featured,
  delay,
}: {
  icon: IconName
  label: string
  value: string
  note: string
  href: string
  external?: boolean
  featured?: boolean
  delay: number
}) {
  const tilt = useTilt<HTMLAnchorElement>(5)
  return (
    <li data-reveal style={{ ['--delay' as string]: `${delay * 90}ms` }}>
      <a
        ref={tilt}
        href={href}
        {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
        className={`sheen group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] p-6 shadow-[0_24px_50px_-34px_rgba(59,47,63,0.55)] ${
          featured ? 'bg-gradient-to-br from-ballet via-rose-glaze to-lilac-deep text-ink' : 'glass text-ink'
        }`}
      >
        <span
          className={`flex h-12 w-12 items-center justify-center rounded-full ${
            featured ? 'bg-white/70 text-rose-deep' : 'bg-blush text-rose-deep'
          }`}
        >
          <Icon name={icon} className="h-5 w-5" />
        </span>
        <span className="mt-5 text-[0.7rem] font-medium uppercase tracking-[0.24em] text-ink/70">
          {label}
        </span>
        <span className="mt-1 break-words font-display text-2xl leading-tight">{value}</span>
        <span className={`mt-2 text-sm ${featured ? 'text-ink/80' : 'text-ink-soft'}`}>{note}</span>
        <span className="mt-auto flex items-center gap-1 pt-5 text-sm font-medium text-rose-deep">
          <span className={featured ? 'text-ink' : ''}>Go</span>
          <Icon
            name="arrow"
            className={`h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 ${featured ? 'text-ink' : ''}`}
          />
        </span>
      </a>
    </li>
  )
}

function Ways() {
  const { branding } = useBranding()
  return (
    <section className="pb-6">
      <Container>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <WayCard
            featured
            icon="phone"
            label="Call to book"
            value={branding.phone}
            note="The quickest way to book your time."
            href={telHref(branding.phone)}
            delay={0}
          />
          <WayCard
            icon="chat"
            label="Text us"
            value="Send a text"
            note="Text the same number and we'll get back to you."
            href={smsHref(branding.phone)}
            delay={1}
          />
          <WayCard
            icon="pin"
            label="Directions"
            value="380 E US-175"
            note="Suite 100, Kaufman, TX 75142. Opens in Google Maps."
            href={business.directionsUrl}
            external
            delay={2}
          />
          <WayCard
            icon="sparkle"
            label="Email"
            value="Write to us"
            note={branding.email}
            href={`mailto:${branding.email}`}
            delay={3}
          />
        </ul>
      </Container>
    </section>
  )
}

function VisitInfo() {
  const { branding } = useBranding()
  const today = salonDay()
  const status = openStatus()
  return (
    <section className="py-12 md:py-16">
      <Container>
        <div className="grid gap-6 lg:grid-cols-[1fr_1.25fr]">
          <div data-reveal className="glass flex flex-col rounded-[2rem] p-7 sm:p-9">
            <p className="font-script text-4xl text-rose-deep">find us</p>
            <h2 className="mt-1 font-display text-3xl font-light leading-tight text-ink sm:text-4xl">
              {branding.businessName}
            </h2>
            <a
              href={business.directionsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-3 flex items-start gap-2 py-1 text-ink-soft hover:text-rose-deep"
            >
              <Icon name="pin" className="mt-0.5 h-5 w-5 shrink-0 text-rose-deep" />
              {branding.address}
            </a>

            <div className="mt-8 flex items-center justify-between gap-3">
              <h3 className="flex items-center gap-2 text-[0.7rem] font-medium uppercase tracking-[0.24em] text-rose-deep">
                <Icon name="clock" className="h-4 w-4" /> Hours
              </h3>
              <span className="flex items-center gap-2 text-xs text-ink-soft">
                <span
                  className={`h-2 w-2 rounded-full ${status.open ? 'bg-emerald-500' : 'bg-rose-glaze'}`}
                />
                {status.label}
              </span>
            </div>
            <ul className="mt-3 divide-y divide-ink/10">
              {branding.hours.map((h) => {
                const isToday = hoursRowCovers(h.day, today)
                return (
                  <li
                    key={h.day}
                    className={`flex items-center justify-between gap-4 rounded-2xl px-3 py-3 ${
                      isToday ? 'bg-white/80 shadow-[0_10px_24px_-18px_rgba(59,47,63,0.5)]' : ''
                    }`}
                  >
                    <span className={isToday ? 'font-medium text-ink' : 'text-ink-soft'}>
                      {h.day}
                      {isToday && (
                        <span className="ml-2 rounded-full bg-blush px-2 py-0.5 text-[0.65rem] uppercase tracking-[0.18em] text-rose-deep">
                          today
                        </span>
                      )}
                    </span>
                    <span className={isToday ? 'font-medium text-ink' : 'text-ink'}>{h.hours}</span>
                  </li>
                )
              })}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonA href={business.directionsUrl} target="_blank" rel="noreferrer" className="px-6">
                <Icon name="pin" className="h-4 w-4" /> Get directions
              </ButtonA>
              <ButtonA href={telHref(branding.phone)} variant="ghost" className="px-6">
                <Icon name="phone" className="h-4 w-4" /> Call
              </ButtonA>
            </div>
          </div>

          <div
            data-reveal="wipe"
            className="relative min-h-[22rem] overflow-hidden rounded-[2rem] border border-white/70 bg-white/40 shadow-[0_30px_60px_-40px_rgba(59,47,63,0.6)]"
          >
            <div className="absolute inset-0">
              <iframe
                title={`Map to ${branding.businessName}`}
                src={business.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full grayscale-[30%] sepia-[12%]"
              />
              <a
                href={business.directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="glass absolute bottom-4 left-4 inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm text-ink hover:bg-white/90"
              >
                <Icon name="arrow" className="h-4 w-4 -rotate-45 text-rose-deep" /> Open in Google Maps
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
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

const inputClass =
  'min-h-12 rounded-2xl border border-ink/10 bg-white/80 px-4 py-3 text-base text-ink shadow-[inset_0_1px_2px_rgba(59,47,63,0.08)] outline-none transition-[box-shadow,border-color] placeholder:text-ink-soft/60 focus:border-rose-glaze focus:ring-4 focus:ring-ballet/50'

function MessageForm() {
  const { branding } = useBranding()
  const [sent, setSent] = useState<string | null>(null)
  const [form, setForm] = useState({ name: '', phone: '', email: '', interest: '', message: '' })
  const set = (k: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm({ ...form, [k]: e.target.value })

  const [sending, setSending] = useState(false)
  const [sendError, setSendError] = useState('')

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (sending) return
    setSending(true)
    setSendError('')
    try {
      await addLead({
        name: form.name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        serviceInterest: form.interest || undefined,
        message: form.message.trim() || undefined,
        source: 'contact-form',
      })
      setSent(form.name.trim().split(' ')[0] || 'friend')
      setForm({ name: '', phone: '', email: '', interest: '', message: '' })
    } catch {
      setSendError(`We couldn't send that just now. Please try again, or call us at ${branding.phone}.`)
    } finally {
      setSending(false)
    }
  }

  return (
    <section className="relative overflow-hidden py-14 md:py-20">
      <div className="blob -left-24 top-10 h-80 w-80 bg-lilac" />
      <div className="blob bottom-0 right-[-4rem] h-96 w-96 bg-ballet" style={{ animationDelay: '-8s' }} />
      <Container className="relative">
        <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div data-reveal className="lg:sticky lg:top-32">
            <p className="text-[0.7rem] font-medium uppercase tracking-[0.3em] text-rose-deep">Send a note</p>
            <h2 className="mt-4 font-display text-4xl font-light leading-[1.05] text-ink sm:text-5xl">
              Questions, ideas or a <em className="text-rose-deep">little love note?</em>
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-ink-soft">
              Leave your details and we&rsquo;ll call or text you back. For an appointment today, calling{' '}
              <a
                href={telHref(branding.phone)}
                className="font-medium text-rose-deep underline-offset-4 hover:underline"
              >
                {branding.phone}
              </a>{' '}
              is quickest.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 text-sm">
              <a
                href={business.googleWriteReviewUrl}
                target="_blank"
                rel="noreferrer"
                className="glass inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-ink hover:bg-white/90"
              >
                <Icon name="star" className="h-4 w-4 text-rose-deep" /> Review us on Google
              </a>
              <a
                href={business.yelpUrl}
                target="_blank"
                rel="noreferrer"
                className="glass inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-ink hover:bg-white/90"
              >
                <Icon name="star" className="h-4 w-4 text-rose-deep" /> Find us on Yelp
              </a>
            </div>
          </div>

          <div data-reveal className="glass rounded-[2rem] p-6 sm:p-9">
            {sent ? (
              <div className="flex flex-col items-center gap-4 py-12 text-center" role="status">
                <span className="sparkle flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-ballet to-lilac text-rose-deep">
                  <Icon name="sparkle" className="h-7 w-7" />
                </span>
                <p className="font-script text-5xl text-rose-deep">thank you, {sent}!</p>
                <p className="max-w-sm text-ink-soft">
                  Your note is with the team and we&rsquo;ll get back to you soon. Need us sooner? Give us a
                  call.
                </p>
                <div className="mt-2 flex flex-wrap justify-center gap-3">
                  <ButtonA href={telHref(branding.phone)} className="px-6">
                    <Icon name="phone" className="h-4 w-4" /> {branding.phone}
                  </ButtonA>
                  <Button type="button" variant="ghost" onClick={() => setSent(null)}>
                    Send another
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <Field label="Your name">
                    <input
                      required
                      type="text"
                      autoComplete="name"
                      value={form.name}
                      onChange={set('name')}
                      className={inputClass}
                    />
                  </Field>
                </div>
                <Field label="Phone" hint="so we can call or text back">
                  <input
                    required
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    minLength={7}
                    title="A phone number we can call or text"
                    value={form.phone}
                    onChange={set('phone')}
                    className={inputClass}
                  />
                </Field>
                <Field label="Email" hint="optional">
                  <input
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={set('email')}
                    className={inputClass}
                  />
                </Field>
                <div className="sm:col-span-2">
                  <Field label="I'm asking about" hint="optional">
                    <select
                      value={form.interest}
                      onChange={set('interest')}
                      className={`${inputClass} appearance-none bg-[length:1rem] bg-[right_1rem_center] bg-no-repeat pr-10`}
                      style={{
                        backgroundImage:
                          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23b5536b' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E\")",
                      }}
                    >
                      <option value="">Just saying hello</option>
                      {menu.map((c) => (
                        <option key={c.id} value={c.tab}>
                          {c.tab}
                        </option>
                      ))}
                      <option value="Group or party">A group visit</option>
                    </select>
                  </Field>
                </div>
                <div className="sm:col-span-2">
                  <Field label="Message" hint="optional">
                    <textarea
                      rows={4}
                      value={form.message}
                      onChange={set('message')}
                      placeholder="Tell us a day and time that suits you, or anything else on your mind."
                      className={`${inputClass} resize-y`}
                    />
                  </Field>
                </div>
                <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                  {sendError ? (
                    <p role="alert" className="text-sm text-rose-deep">
                      {sendError}
                    </p>
                  ) : (
                    <p className="text-xs text-ink-soft">Every price on our menu is a starting price.</p>
                  )}
                  <Button type="submit" className="px-8 text-base">
                    {sending ? 'Sending…' : 'Send message'} <Icon name="arrow" className="h-4 w-4" />
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </Container>
    </section>
  )
}

export default function Contact() {
  return (
    <>
      <Hero />
      <Ways />
      <VisitInfo />
      <MessageForm />
      <CtaBanner />
    </>
  )
}
