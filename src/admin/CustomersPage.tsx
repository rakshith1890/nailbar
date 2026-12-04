import { useMemo, useState } from 'react'
import { smsHref, telHref } from '../data/business'
import Icon from '../components/ui/Icon'
import { ago, buildCustomers, downloadCsv, relDay, searchInput, useAdminData, type Customer } from './data'
import { DataStatus, Empty, PageHead, StatusChip } from './ui'

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('')
}

function CustomerRow({ c, open, toggle }: { c: Customer; open: boolean; toggle: () => void }) {
  const history = [
    ...c.requests.map((r) => ({ at: r.createdAt, kind: 'request' as const, r })),
    ...c.messages.map((m) => ({ at: m.createdAt, kind: 'message' as const, m })),
  ].sort((a, b) => b.at.localeCompare(a.at))

  return (
    <li className="rounded-[1.5rem] border border-white/80 bg-white/65 shadow-[0_18px_40px_-34px_rgba(59,47,63,0.6)]">
      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        className="flex w-full items-center gap-4 rounded-[1.5rem] p-4 text-left hover:bg-white/50 sm:p-5"
      >
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-ballet to-lilac font-display text-lg text-ink">
          {initials(c.name) || '?'}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate font-display text-lg text-ink">{c.name}</span>
          <span className="block truncate text-sm text-ink-soft">
            {c.phone}
            {c.email && <span className="hidden sm:inline"> · {c.email}</span>}
          </span>
        </span>
        <span className="hidden text-right text-sm md:block">
          <span className="block text-ink">
            {c.requests.length} request{c.requests.length === 1 ? '' : 's'}
            {c.messages.length > 0 && ` · ${c.messages.length} message${c.messages.length === 1 ? '' : 's'}`}
          </span>
          <span className="block text-xs text-ink-soft">last seen {ago(c.lastSeen)}</span>
        </span>
        <Icon
          name="arrow"
          className={`h-4 w-4 shrink-0 text-ink-soft transition-transform ${open ? '-rotate-90' : 'rotate-90'}`}
        />
      </button>

      {open && (
        <div className="gallery-in border-t border-ink/10 p-4 sm:p-5">
          <div className="flex flex-wrap gap-2">
            <a
              href={telHref(c.phone)}
              className="btn-jelly inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 text-sm font-medium"
            >
              <Icon name="phone" className="h-4 w-4" /> Call
            </a>
            <a
              href={smsHref(c.phone)}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-white px-4 text-sm text-ink hover:bg-blush/60"
            >
              <Icon name="chat" className="h-4 w-4" /> Text
            </a>
            {c.email && (
              <a
                href={`mailto:${c.email}`}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-white px-4 text-sm text-ink hover:bg-blush/60"
              >
                <Icon name="mail" className="h-4 w-4" /> {c.email}
              </a>
            )}
          </div>

          <dl className="mt-4 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
            {[
              ['First contact', new Date(c.firstSeen).toLocaleDateString()],
              ['Visits done', String(c.visits)],
              ['Requests', String(c.requests.length)],
              ['Messages', String(c.messages.length)],
            ].map(([k, v]) => (
              <div key={k} className="rounded-2xl bg-porcelain px-3 py-2">
                <dt className="text-xs text-ink-soft">{k}</dt>
                <dd className="font-display text-lg text-ink">{v}</dd>
              </div>
            ))}
          </dl>

          {c.services.length > 0 && (
            <div className="mt-4">
              <p className="text-[0.7rem] font-medium uppercase tracking-[0.22em] text-rose-deep">
                Has asked for
              </p>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {c.services.map((s) => (
                  <li key={s} className="rounded-full bg-blush/70 px-3 py-1 text-xs text-ink">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <p className="mt-5 text-[0.7rem] font-medium uppercase tracking-[0.22em] text-rose-deep">History</p>
          <ol className="mt-2 space-y-2">
            {history.map((h) =>
              h.kind === 'request' ? (
                <li
                  key={h.r.id}
                  className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-2xl bg-white/70 px-3 py-2 text-sm"
                >
                  <Icon name="calendar" className="h-4 w-4 text-rose-deep" />
                  <span className="text-ink">
                    {relDay(h.r.date)} · {h.r.time}
                  </span>
                  <span className="min-w-0 flex-1 truncate text-ink-soft">
                    {(h.r.services ?? [h.r.serviceName]).join(', ')}
                  </span>
                  <StatusChip status={h.r.status} />
                </li>
              ) : (
                <li key={h.m.id} className="rounded-2xl bg-white/70 px-3 py-2 text-sm">
                  <span className="flex items-center gap-3">
                    <Icon name="chat" className="h-4 w-4 text-rose-deep" />
                    <span className="text-ink">
                      Message {h.m.serviceInterest ? `about ${h.m.serviceInterest}` : ''}
                    </span>
                    <span className="ml-auto text-xs text-ink-soft">{ago(h.m.createdAt)}</span>
                  </span>
                  {h.m.message && <p className="mt-1 pl-7 text-ink-soft">{h.m.message}</p>}
                </li>
              ),
            )}
          </ol>
        </div>
      )}
    </li>
  )
}

export default function CustomersPage() {
  const { appointments, leads, loading, error } = useAdminData()
  const customers = useMemo(() => buildCustomers(appointments, leads), [appointments, leads])
  const [q, setQ] = useState('')
  const [open, setOpen] = useState<string | null>(null)

  const shown = useMemo(() => {
    const term = q.trim().toLowerCase()
    if (!term) return customers
    return customers.filter((c) =>
      [c.name, c.phone, c.email, ...c.services].some((f) => f.toLowerCase().includes(term)),
    )
  }, [customers, q])

  function exportCsv() {
    downloadCsv('bliss-customers.csv', [
      [
        'Name',
        'Phone',
        'Email',
        'Requests',
        'Visits done',
        'Messages',
        'Services asked for',
        'First contact',
        'Last contact',
      ],
      ...shown.map((c) => [
        c.name,
        c.phone,
        c.email,
        String(c.requests.length),
        String(c.visits),
        String(c.messages.length),
        c.services.join('; '),
        new Date(c.firstSeen).toLocaleString(),
        new Date(c.lastSeen).toLocaleString(),
      ]),
    ])
  }

  return (
    <>
      <PageHead
        eyebrow="People"
        title={
          <>
            Customers <span className="text-2xl text-ink-soft">{customers.length}</span>
          </>
        }
      >
        <div className="flex flex-wrap gap-2">
          <label className="relative block">
            <span className="sr-only">Search customers</span>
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
      <p className="-mt-3 mb-6 max-w-2xl text-sm text-ink-soft">
        Everyone who sent a booking request or a message, matched by phone number.
      </p>

      <DataStatus loading={loading} error={error} />
      {shown.length === 0 ? (
        <Empty icon="users">
          {q ? 'No one matches that search.' : 'Customers appear here after their first request or message.'}
        </Empty>
      ) : (
        <ul className="space-y-3">
          {shown.map((c) => (
            <CustomerRow
              key={c.key}
              c={c}
              open={open === c.key}
              toggle={() => setOpen(open === c.key ? null : c.key)}
            />
          ))}
        </ul>
      )}
    </>
  )
}
