import { useMemo, useState } from 'react'
import type { Lead } from '../lib/types'
import { getLeads } from '../lib/store'

export default function LeadsPage() {
  const [leads] = useState<Lead[]>(() => getLeads())
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return leads
    return leads.filter(
      (l) =>
        l.name.toLowerCase().includes(q) ||
        l.phone.toLowerCase().includes(q) ||
        l.email.toLowerCase().includes(q),
    )
  }, [leads, search])

  function exportCsv() {
    const header = ['Name', 'Phone', 'Email', 'Interested In', 'Source', 'Captured At']
    const rows = filtered.map((l) => [
      l.name,
      l.phone,
      l.email,
      l.serviceInterest ?? '',
      l.source,
      new Date(l.createdAt).toLocaleString(),
    ])
    const csv = [header, ...rows].map((r) => r.map((v) => `"${v.replace(/"/g, '""')}"`).join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'nailbar-leads.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl text-charcoal">Leads</h1>
          <p className="text-sm text-charcoal-soft">
            Every name, phone, and email captured from the booking and contact forms.
          </p>
        </div>
        <div className="flex gap-3">
          <input
            type="search"
            placeholder="Search leads..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="rounded-lg border border-charcoal/20 bg-ivory px-3 py-2 text-sm text-charcoal"
          />
          <button
            type="button"
            onClick={exportCsv}
            className="rounded-lg border border-charcoal/20 px-3 py-2 text-sm font-medium text-charcoal hover:bg-charcoal/5"
          >
            Export CSV
          </button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-charcoal/10 bg-ivory">
        <table className="min-w-full divide-y divide-charcoal/10 text-sm">
          <thead>
            <tr className="text-left text-xs font-semibold uppercase tracking-wide text-charcoal-soft">
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Phone</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Interested in</th>
              <th className="px-4 py-3">Source</th>
              <th className="px-4 py-3">Captured</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-charcoal/10">
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-charcoal-soft">
                  No leads yet &mdash; they’ll show up here as soon as someone books or sends
                  a message.
                </td>
              </tr>
            )}
            {filtered.map((l) => (
              <tr key={l.id}>
                <td className="px-4 py-3 font-medium text-charcoal">{l.name}</td>
                <td className="px-4 py-3 text-charcoal-soft">{l.phone}</td>
                <td className="px-4 py-3 text-charcoal-soft">{l.email}</td>
                <td className="px-4 py-3 text-charcoal-soft">{l.serviceInterest ?? '—'}</td>
                <td className="px-4 py-3 text-charcoal-soft capitalize">
                  {l.source.replace('-', ' ')}
                </td>
                <td className="px-4 py-3 text-charcoal-soft">
                  {new Date(l.createdAt).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
