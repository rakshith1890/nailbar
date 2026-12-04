import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import type { Appointment } from '../lib/types'
import Icon from '../components/ui/Icon'
import { byWhen, downloadCsv, relDay, searchInput, statusMeta, todayIso, useAdminData } from './data'
import { DataStatus, Empty, PageHead, RequestCard } from './ui'

const views = [
  { id: 'new', label: 'New' },
  { id: 'today', label: 'Today' },
  { id: 'upcoming', label: 'Upcoming' },
  { id: 'past', label: 'Past' },
  { id: 'cancelled', label: 'Cancelled' },
  { id: 'all', label: 'All' },
] as const
type View = (typeof views)[number]['id']

function inView(a: Appointment, v: View, today: string) {
  switch (v) {
    case 'new':
      return a.status === 'pending'
    case 'today':
      return a.date === today && a.status !== 'cancelled'
    case 'upcoming':
      return a.date >= today && (a.status === 'pending' || a.status === 'confirmed')
    case 'past':
      return a.status === 'completed' || (a.date < today && a.status !== 'cancelled')
    case 'cancelled':
      return a.status === 'cancelled'
    default:
      return true
  }
}

export default function AppointmentsPage() {
  const { appointments, update, loading, error } = useAdminData()
  const [params, setParams] = useSearchParams()
  const view = (views.some((v) => v.id === params.get('view')) ? params.get('view') : 'new') as View
  const [q, setQ] = useState('')
  const today = todayIso()

  const shown = useMemo(() => {
    const term = q.trim().toLowerCase()
    const list = appointments.filter(
      (a) =>
        inView(a, view, today) &&
        (!term ||
          [a.name, a.phone, a.email, a.serviceName, a.notes ?? '', a.staffNote ?? ''].some((f) =>
            f.toLowerCase().includes(term),
          )),
    )
    list.sort(byWhen)
    if (view === 'past' || view === 'cancelled' || view === 'all') list.reverse()
    return list
  }, [appointments, view, q, today])

  const groups = useMemo(() => {
    const g: { date: string; items: Appointment[] }[] = []
    for (const a of shown) {
      const last = g[g.length - 1]
      if (last && last.date === a.date) last.items.push(a)
      else g.push({ date: a.date, items: [a] })
    }
    return g
  }, [shown])

  function exportCsv() {
    downloadCsv(`bliss-requests-${view}.csv`, [
      [
        'Date',
        'Time',
        'Name',
        'Phone',
        'Email',
        'Services',
        'Estimate',
        'Guests',
        'Status',
        'Guest note',
        'Staff note',
        'Requested',
      ],
      ...shown.map((a) => [
        a.date,
        a.time,
        a.name,
        a.phone,
        a.email,
        (a.services ?? [a.serviceName]).join('; '),
        a.estimate ?? '',
        String(a.guests ?? 1),
        statusMeta[a.status].label,
        a.notes ?? '',
        a.staffNote ?? '',
        new Date(a.createdAt).toLocaleString(),
      ]),
    ])
  }

  return (
    <>
      <PageHead eyebrow="Bookings" title="Requests">
        <div className="flex flex-wrap gap-2">
          <label className="relative block">
            <span className="sr-only">Search requests</span>
            <Icon
              name="search"
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft"
            />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Name, phone, service…"
              className={searchInput}
            />
          </label>
          <button
            type="button"
            onClick={exportCsv}
            disabled={shown.length === 0}
            className="glass inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm text-ink hover:bg-white/90 disabled:opacity-40"
          >
            <Icon name="download" className="h-4 w-4" /> CSV
          </button>
        </div>
      </PageHead>

      <DataStatus loading={loading} error={error} />
      <div
        role="tablist"
        aria-label="Filter requests"
        className="glass mb-6 flex gap-1 overflow-x-auto rounded-full p-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {views.map((v) => {
          const count = appointments.filter((a) => inView(a, v.id, today)).length
          const on = v.id === view
          return (
            <button
              key={v.id}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => setParams(v.id === 'new' ? {} : { view: v.id }, { replace: true })}
              className={`flex min-h-10 shrink-0 items-center gap-2 rounded-full px-4 text-sm transition-colors ${
                on ? 'btn-jelly font-medium' : 'text-ink-soft hover:bg-white/70 hover:text-ink'
              }`}
            >
              {v.label}
              <span className={`text-[0.7rem] ${on ? 'text-ink/70' : 'text-ink-soft/70'}`}>{count}</span>
            </button>
          )
        })}
      </div>

      {groups.length === 0 ? (
        <Empty icon="calendar">
          {q
            ? 'No requests match that search.'
            : view === 'new'
              ? 'No new requests. Nice work!'
              : 'Nothing here yet.'}
        </Empty>
      ) : (
        <div className="space-y-8">
          {groups.map((g) => (
            <section key={g.date}>
              <h2 className="mb-3 flex items-center gap-3 font-display text-lg text-ink">
                {relDay(g.date)}
                <span className="h-px flex-1 bg-ink/10" />
                <span className="text-xs font-normal text-ink-soft">
                  {g.items.length} request{g.items.length === 1 ? '' : 's'}
                </span>
              </h2>
              <div className="space-y-3">
                {g.items.map((a) => (
                  <RequestCard
                    key={a.id}
                    a={a}
                    showDate={false}
                    onStatus={(s) => update(a.id, { status: s })}
                    onNote={(n) => update(a.id, { staffNote: n || undefined })}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </>
  )
}
