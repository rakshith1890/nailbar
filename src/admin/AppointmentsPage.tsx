import { useMemo, useState } from 'react'
import type { Appointment, AppointmentStatus } from '../lib/types'
import { getAppointments, updateAppointmentStatus } from '../lib/store'

const statusStyles: Record<AppointmentStatus, string> = {
  pending: 'bg-amber-100 text-amber-800',
  confirmed: 'bg-emerald-100 text-emerald-800',
  cancelled: 'bg-red-100 text-red-700',
  completed: 'bg-charcoal/10 text-charcoal-soft',
}

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>(() => getAppointments())
  const [statusFilter, setStatusFilter] = useState<AppointmentStatus | 'all'>('all')
  const [dateFilter, setDateFilter] = useState('')

  const filtered = useMemo(
    () =>
      appointments.filter((a) => {
        if (statusFilter !== 'all' && a.status !== statusFilter) return false
        if (dateFilter && a.date !== dateFilter) return false
        return true
      }),
    [appointments, statusFilter, dateFilter],
  )

  function setStatus(id: string, status: AppointmentStatus) {
    updateAppointmentStatus(id, status)
    setAppointments(getAppointments())
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl text-charcoal">Appointments</h1>
          <p className="text-sm text-charcoal-soft">
            {appointments.length} total &middot; {filtered.length} shown
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as AppointmentStatus | 'all')}
            className="rounded-lg border border-charcoal/20 bg-ivory px-3 py-2 text-sm text-charcoal"
          >
            <option value="all">All statuses</option>
            <option value="pending">Pending</option>
            <option value="confirmed">Confirmed</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
          <input
            type="date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="rounded-lg border border-charcoal/20 bg-ivory px-3 py-2 text-sm text-charcoal"
          />
          {dateFilter && (
            <button
              type="button"
              onClick={() => setDateFilter('')}
              className="text-sm text-charcoal-soft hover:text-charcoal"
            >
              Clear date
            </button>
          )}
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-charcoal/10 bg-ivory">
        <table className="min-w-full divide-y divide-charcoal/10 text-sm">
          <thead>
            <tr className="text-left text-xs font-semibold uppercase tracking-wide text-charcoal-soft">
              <th className="px-4 py-3">Client</th>
              <th className="px-4 py-3">Service</th>
              <th className="px-4 py-3">Date & time</th>
              <th className="px-4 py-3">Contact</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-charcoal/10">
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-charcoal-soft">
                  No appointments match these filters yet.
                </td>
              </tr>
            )}
            {filtered.map((a) => (
              <tr key={a.id}>
                <td className="px-4 py-3 font-medium text-charcoal">{a.name}</td>
                <td className="px-4 py-3 text-charcoal-soft">{a.serviceName}</td>
                <td className="px-4 py-3 text-charcoal-soft">
                  {a.date} &middot; {a.time}
                </td>
                <td className="px-4 py-3 text-charcoal-soft">
                  <div>{a.phone}</div>
                  <div>{a.email}</div>
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium capitalize ${statusStyles[a.status]}`}
                  >
                    {a.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <select
                    value={a.status}
                    onChange={(e) => setStatus(a.id, e.target.value as AppointmentStatus)}
                    className="rounded-lg border border-charcoal/20 bg-ivory px-2 py-1 text-xs text-charcoal"
                  >
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
