import { useState, type ReactNode } from 'react'
import { smsHref, telHref } from '../data/business'
import type { Appointment, AppointmentStatus } from '../lib/types'
import Icon, { type IconName } from '../components/ui/Icon'
import { ago, relDay, statusMeta } from './data'

export function PageHead({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string
  title: ReactNode
  children?: ReactNode
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="text-[0.7rem] font-medium uppercase tracking-[0.28em] text-rose-deep">{eyebrow}</p>
        <h1 className="mt-1 font-display text-4xl font-light leading-tight text-ink">{title}</h1>
      </div>
      {children}
    </div>
  )
}

export function Panel({
  title,
  action,
  children,
  className = '',
}: {
  title: string
  action?: ReactNode
  children: ReactNode
  className?: string
}) {
  return (
    <section className={`glass rounded-[1.75rem] p-5 sm:p-6 ${className}`}>
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="font-display text-xl text-ink">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  )
}

export function Empty({ icon, children }: { icon: IconName; children: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-[1.5rem] border border-dashed border-ink/15 px-6 py-10 text-center text-sm text-ink-soft">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-blush text-rose-deep">
        <Icon name={icon} className="h-5 w-5" />
      </span>
      {children}
    </div>
  )
}

export function StatusChip({ status }: { status: AppointmentStatus }) {
  const m = statusMeta[status]
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${m.chip}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${m.dot}`} />
      {m.label}
    </span>
  )
}

const chipBtn =
  'inline-flex min-h-10 items-center gap-1.5 rounded-full px-3.5 text-sm transition-colors disabled:opacity-40'

const nextActions: Record<
  AppointmentStatus,
  { to: AppointmentStatus; label: string; icon: IconName; primary?: boolean }[]
> = {
  pending: [
    { to: 'confirmed', label: 'Confirm', icon: 'check', primary: true },
    { to: 'cancelled', label: 'Decline', icon: 'close' },
  ],
  confirmed: [
    { to: 'completed', label: 'Mark done', icon: 'check', primary: true },
    { to: 'cancelled', label: 'Cancel', icon: 'close' },
  ],
  completed: [{ to: 'confirmed', label: 'Undo', icon: 'arrow' }],
  cancelled: [{ to: 'pending', label: 'Reopen', icon: 'arrow' }],
}

/** One request with everything staff need: who, what, when, call/text buttons and status actions. */
export function RequestCard({
  a,
  onStatus,
  onNote,
  showDate = true,
}: {
  a: Appointment
  onStatus: (s: AppointmentStatus) => void
  onNote?: (note: string) => void
  showDate?: boolean
}) {
  const [editing, setEditing] = useState(false)
  const [note, setNote] = useState(a.staffNote ?? '')
  const services = a.services ?? [a.serviceName]

  return (
    <article className="rounded-[1.5rem] border border-white/80 bg-white/65 p-4 shadow-[0_18px_40px_-34px_rgba(59,47,63,0.6)] sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-display text-xl text-ink">{a.name}</p>
            <StatusChip status={a.status} />
            {a.guests && a.guests > 1 && (
              <span className="rounded-full bg-lilac px-2.5 py-1 text-xs text-ink">{a.guests} guests</span>
            )}
          </div>
          <p className="mt-1 text-sm text-ink-soft">
            {showDate && <>{relDay(a.date)} · </>}
            <span className="font-medium text-ink">{a.time}</span>
            <span className="text-ink-soft/80"> · requested {ago(a.createdAt)}</span>
          </p>
        </div>
        {a.estimate && <p className="font-display text-2xl text-rose-deep">{a.estimate}</p>}
      </div>

      <ul className="mt-3 flex flex-wrap gap-1.5">
        {services.map((s) => (
          <li key={s} className="rounded-full bg-blush/70 px-3 py-1 text-xs text-ink">
            {s}
          </li>
        ))}
      </ul>

      {a.notes && (
        <p className="mt-3 rounded-2xl bg-porcelain px-3 py-2 text-sm text-ink">
          <span className="text-ink-soft">Guest note: </span>
          {a.notes}
        </p>
      )}

      {onNote &&
        (editing ? (
          <div className="mt-3 flex gap-2">
            <input
              autoFocus
              value={note}
              onChange={(e) => setNote(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  onNote(note.trim())
                  setEditing(false)
                }
                if (e.key === 'Escape') setEditing(false)
              }}
              placeholder="Staff note (only you see this)"
              className="min-h-10 flex-1 rounded-full border border-white bg-white px-4 text-sm text-ink outline-none focus:ring-4 focus:ring-ballet/50"
            />
            <button
              type="button"
              onClick={() => {
                onNote(note.trim())
                setEditing(false)
              }}
              className={`${chipBtn} bg-ink text-porcelain`}
            >
              Save
            </button>
          </div>
        ) : a.staffNote ? (
          <button
            type="button"
            onClick={() => setEditing(true)}
            className="mt-3 block text-left text-sm text-ink-soft hover:text-ink"
          >
            <span className="font-medium text-rose-deep">Staff note:</span> {a.staffNote}
          </button>
        ) : null)}

      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-ink/10 pt-3">
        <a href={telHref(a.phone)} className={`${chipBtn} btn-jelly font-medium`}>
          <Icon name="phone" className="h-4 w-4" /> {a.phone}
        </a>
        <a href={smsHref(a.phone)} className={`${chipBtn} bg-white text-ink hover:bg-blush/60`}>
          <Icon name="chat" className="h-4 w-4" /> Text
        </a>
        {a.email && (
          <a
            href={`mailto:${a.email}`}
            className={`${chipBtn} bg-white text-ink hover:bg-blush/60`}
            title={a.email}
          >
            <Icon name="mail" className="h-4 w-4" /> Email
          </a>
        )}
        {a.contactPref && <span className="text-xs text-ink-soft">prefers a {a.contactPref}</span>}
        <span className="ml-auto flex flex-wrap gap-2">
          {onNote && !editing && (
            <button
              type="button"
              onClick={() => setEditing(true)}
              className={`${chipBtn} text-ink-soft hover:bg-white hover:text-ink`}
            >
              {a.staffNote ? 'Edit note' : 'Add note'}
            </button>
          )}
          {nextActions[a.status].map((n) => (
            <button
              key={n.to}
              type="button"
              onClick={() => onStatus(n.to)}
              className={`${chipBtn} ${n.primary ? 'bg-ink text-porcelain hover:bg-ink/85' : 'bg-white text-ink hover:bg-blush/60'}`}
            >
              <Icon name={n.icon} className={`h-4 w-4 ${n.icon === 'arrow' ? 'rotate-180' : ''}`} /> {n.label}
            </button>
          ))}
        </span>
      </div>
    </article>
  )
}

/** Loading / error line shown above admin lists. */
export function DataStatus({ loading, error }: { loading: boolean; error: string }) {
  if (error)
    return (
      <p role="alert" className="mb-6 rounded-2xl bg-blush px-4 py-3 text-sm text-rose-deep">
        Couldn&rsquo;t reach the database: {error}
      </p>
    )
  if (loading)
    return (
      <p role="status" className="mb-6 flex items-center gap-2 text-sm text-ink-soft">
        <span className="h-2 w-2 animate-pulse rounded-full bg-rose-glaze" /> Loading the latest…
      </p>
    )
  return null
}
