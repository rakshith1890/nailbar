import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { smsHref, telHref } from '../data/business'
import { isoDate } from '../lib/booking'
import Icon, { type IconName } from '../components/ui/Icon'
import { ago, buildCustomers, byWhen, todayIso, useAdminData } from './data'
import { DataStatus, Empty, PageHead, Panel, RequestCard } from './ui'

function greeting() {
  const h = new Date().getHours()
  return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'
}

function Stat({
  label,
  value,
  note,
  icon,
  to,
  tone,
}: {
  label: string
  value: number
  note: string
  icon: IconName
  to: string
  tone: string
}) {
  return (
    <Link
      to={to}
      className="sheen group relative flex flex-col overflow-hidden rounded-[1.75rem] border border-white/80 bg-white/60 p-5 shadow-[0_20px_44px_-36px_rgba(59,47,63,0.6)] transition-transform duration-300 hover:-translate-y-0.5"
    >
      <span className={`absolute -right-6 -top-6 h-24 w-24 rounded-full opacity-70 blur-2xl ${tone}`} />
      <span className="relative flex items-center justify-between">
        <span className="text-[0.7rem] font-medium uppercase tracking-[0.22em] text-ink-soft">{label}</span>
        <Icon name={icon} className="h-4 w-4 text-rose-deep" />
      </span>
      <span className="relative mt-3 font-display text-5xl font-light leading-none text-ink">{value}</span>
      <span className="relative mt-2 text-xs text-ink-soft">{note}</span>
    </Link>
  )
}

export default function OverviewPage() {
  const { appointments, leads, update, loading, error } = useAdminData()
  const today = todayIso()
  const weekEnd = useMemo(() => {
    const d = new Date()
    d.setDate(d.getDate() + 7)
    return isoDate(d)
  }, [])

  const pending = appointments
    .filter((a) => a.status === 'pending')
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt))
  const todays = appointments.filter((a) => a.date === today && a.status !== 'cancelled').sort(byWhen)
  const week = appointments.filter((a) => a.date >= today && a.date <= weekEnd && a.status !== 'cancelled')
  const customers = useMemo(() => buildCustomers(appointments, leads), [appointments, leads])
  const messages = leads.filter((l) => l.source === 'contact-form')

  const popular = useMemo(() => {
    const counts = new Map<string, number>()
    for (const a of appointments)
      if (a.status !== 'cancelled')
        for (const s of a.services ?? [a.serviceName]) counts.set(s, (counts.get(s) ?? 0) + 1)
    return [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5)
  }, [appointments])

  return (
    <>
      <PageHead
        eyebrow={new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
        title={
          <>
            {greeting()}, <em className="text-rose-deep">team</em>
          </>
        }
      >
        <a
          href="/book"
          target="_blank"
          rel="noreferrer"
          className="glass inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm text-ink hover:bg-white/90"
        >
          <Icon name="arrow" className="h-4 w-4 -rotate-45" /> Open booking page
        </a>
      </PageHead>

      <DataStatus loading={loading} error={error} />
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        <Stat
          label="New requests"
          value={pending.length}
          note="waiting for a call back"
          icon="phone"
          to="/admin/requests"
          tone="bg-amber-200"
        />
        <Stat
          label="Today"
          value={todays.length}
          note="booked or requested"
          icon="clock"
          to="/admin/requests?view=today"
          tone="bg-ballet"
        />
        <Stat
          label="Next 7 days"
          value={week.length}
          note="not cancelled"
          icon="calendar"
          to="/admin/requests?view=upcoming"
          tone="bg-lilac"
        />
        <Stat
          label="Customers"
          value={customers.length}
          note={`${messages.length} message${messages.length === 1 ? '' : 's'} received`}
          icon="users"
          to="/admin/customers"
          tone="bg-champagne"
        />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <Panel
          title="Call these guests back"
          action={
            pending.length > 0 && (
              <Link to="/admin/requests" className="text-sm text-rose-deep hover:underline">
                See all
              </Link>
            )
          }
        >
          {pending.length === 0 ? (
            <Empty icon="sparkle">All caught up. New requests from the booking page land here.</Empty>
          ) : (
            <div className="space-y-3">
              {pending.slice(0, 4).map((a) => (
                <RequestCard key={a.id} a={a} onStatus={(s) => update(a.id, { status: s })} />
              ))}
            </div>
          )}
        </Panel>

        <div className="space-y-6">
          <Panel title="Today at the bar">
            {todays.length === 0 ? (
              <Empty icon="calendar">Nothing booked through the site for today.</Empty>
            ) : (
              <ol className="relative space-y-3 before:absolute before:bottom-2 before:left-[3.15rem] before:top-2 before:w-px before:bg-ink/10">
                {todays.map((a) => (
                  <li key={a.id} className="relative flex items-start gap-4">
                    <span className="w-12 shrink-0 pt-0.5 text-right text-xs font-medium text-ink">
                      {a.time.replace(':00', '')}
                    </span>
                    <span
                      className={`relative z-10 mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${a.status === 'pending' ? 'bg-amber-400' : 'bg-emerald-500'}`}
                    />
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-medium text-ink">{a.name}</span>
                      <span className="block truncate text-xs text-ink-soft">
                        {(a.services ?? [a.serviceName]).join(', ')}
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
            )}
          </Panel>

          <Panel
            title="Latest messages"
            action={
              messages.length > 0 && (
                <Link to="/admin/customers" className="text-sm text-rose-deep hover:underline">
                  Customers
                </Link>
              )
            }
          >
            {messages.length === 0 ? (
              <Empty icon="chat">Notes from the Contact page will show up here.</Empty>
            ) : (
              <ul className="space-y-3">
                {messages.slice(0, 4).map((m) => (
                  <li key={m.id} className="rounded-2xl bg-white/60 p-3">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-medium text-ink">{m.name}</p>
                      <span className="text-xs text-ink-soft">{ago(m.createdAt)}</span>
                    </div>
                    {m.serviceInterest && (
                      <p className="text-xs text-rose-deep">About: {m.serviceInterest}</p>
                    )}
                    <p className="mt-1 line-clamp-2 text-sm text-ink-soft">
                      {m.message || 'No message, please call back.'}
                    </p>
                    <div className="mt-2 flex gap-2">
                      <a
                        href={telHref(m.phone)}
                        className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-white px-3 text-xs text-ink hover:bg-blush/60"
                      >
                        <Icon name="phone" className="h-3.5 w-3.5" /> Call
                      </a>
                      <a
                        href={smsHref(m.phone)}
                        className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-white px-3 text-xs text-ink hover:bg-blush/60"
                      >
                        <Icon name="chat" className="h-3.5 w-3.5" /> Text
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </Panel>

          {popular.length > 0 && (
            <Panel title="Most requested">
              <ol className="space-y-2">
                {popular.map(([name, count], i) => (
                  <li key={name} className="flex items-center gap-3 text-sm">
                    <span className="w-5 font-display text-lg text-rose-deep">{i + 1}</span>
                    <span className="min-w-0 flex-1 truncate text-ink">{name}</span>
                    <span className="text-ink-soft">{count}</span>
                  </li>
                ))}
              </ol>
            </Panel>
          )}
        </div>
      </div>
    </>
  )
}
