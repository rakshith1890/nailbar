// Admin-side views over the stored requests and leads. Everything is read from the store, so swapping
// the store for a real backend later only changes src/lib/store.ts.
import { useCallback, useEffect, useState } from 'react'
import { digits, isoDate } from '../lib/booking'
import { getAppointments, getLeads, updateAppointment } from '../lib/store'
import type { Appointment, AppointmentStatus, Lead } from '../lib/types'

export function useAdminData() {
  const [appointments, setAppointments] = useState<Appointment[]>(() => getAppointments())
  const [leads, setLeads] = useState<Lead[]>(() => getLeads())

  const reload = useCallback(() => {
    setAppointments(getAppointments())
    setLeads(getLeads())
  }, [])

  // a request sent from the public site in another tab shows up without a refresh
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (!e.key || e.key.startsWith('nailbar.')) reload()
    }
    window.addEventListener('storage', onStorage)
    window.addEventListener('nailbar:change', reload)
    window.addEventListener('focus', reload)
    return () => {
      window.removeEventListener('storage', onStorage)
      window.removeEventListener('nailbar:change', reload)
      window.removeEventListener('focus', reload)
    }
  }, [reload])

  const update = useCallback(
    (id: string, patch: Partial<Pick<Appointment, 'status' | 'staffNote'>>) => {
      updateAppointment(id, patch)
      reload()
    },
    [reload],
  )

  return { appointments, leads, update, reload }
}

export const statusMeta: Record<AppointmentStatus, { label: string; dot: string; chip: string }> = {
  pending: { label: 'New request', dot: 'bg-amber-400', chip: 'bg-amber-100 text-amber-900' },
  confirmed: { label: 'Confirmed', dot: 'bg-emerald-500', chip: 'bg-emerald-100 text-emerald-900' },
  completed: { label: 'Completed', dot: 'bg-lilac-deep', chip: 'bg-lilac text-ink' },
  cancelled: { label: 'Cancelled', dot: 'bg-ink/30', chip: 'bg-ink/10 text-ink-soft' },
}

/** Minutes after midnight for sorting; "Any time" sorts last. */
export function timeKey(time: string) {
  const m = time.match(/(\d+):(\d+)\s*(AM|PM)/i)
  if (!m) return 24 * 60
  const h = (Number(m[1]) % 12) + (m[3].toUpperCase() === 'PM' ? 12 : 0)
  return h * 60 + Number(m[2])
}

export function byWhen(a: Appointment, b: Appointment) {
  return a.date === b.date ? timeKey(a.time) - timeKey(b.time) : a.date.localeCompare(b.date)
}

export function todayIso() {
  return isoDate(new Date())
}

export function relDay(iso: string) {
  const today = todayIso()
  const [y, m, d] = iso.split('-').map(Number)
  const date = new Date(y, m - 1, d)
  const diff = Math.round((date.getTime() - new Date(today + 'T00:00').getTime()) / 86400000)
  const label = date.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })
  if (diff === 0) return `Today · ${label}`
  if (diff === 1) return `Tomorrow · ${label}`
  if (diff === -1) return `Yesterday · ${label}`
  return label
}

export function ago(isoTime: string) {
  const mins = Math.round((Date.now() - new Date(isoTime).getTime()) / 60000)
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins} min ago`
  const hrs = Math.round(mins / 60)
  if (hrs < 24) return `${hrs} h ago`
  const days = Math.round(hrs / 24)
  return days === 1 ? 'yesterday' : `${days} days ago`
}

export interface Customer {
  key: string
  name: string
  phone: string
  email: string
  firstSeen: string
  lastSeen: string
  requests: Appointment[]
  messages: Lead[]
  visits: number
  services: string[]
}

/** One row per person, matched on phone number (then email, then name). */
export function buildCustomers(appointments: Appointment[], leads: Lead[]): Customer[] {
  const map = new Map<string, Customer>()
  const keyOf = (p: { phone: string; email: string; name: string }) =>
    digits(p.phone) || p.email.toLowerCase() || p.name.toLowerCase()
  const touch = (p: { phone: string; email: string; name: string }, at: string) => {
    const key = keyOf(p)
    let c = map.get(key)
    if (!c) {
      c = { key, name: p.name, phone: p.phone, email: p.email, firstSeen: at, lastSeen: at, requests: [], messages: [], visits: 0, services: [] }
      map.set(key, c)
    }
    if (at >= c.lastSeen) {
      c.lastSeen = at
      c.name = p.name || c.name
      c.phone = p.phone || c.phone
    }
    if (at < c.firstSeen) c.firstSeen = at
    if (p.email && !c.email) c.email = p.email
    return c
  }
  for (const a of appointments) {
    const c = touch(a, a.createdAt)
    c.requests.push(a)
    if (a.status === 'completed') c.visits++
    for (const s of a.services ?? [a.serviceName]) if (!c.services.includes(s)) c.services.push(s)
  }
  for (const l of leads) {
    if (l.source !== 'contact-form') continue // booking leads duplicate the request itself
    const c = touch(l, l.createdAt)
    c.messages.push(l)
  }
  return [...map.values()].sort((a, b) => b.lastSeen.localeCompare(a.lastSeen))
}

export function downloadCsv(filename: string, rows: string[][]) {
  const csv = rows.map((r) => r.map((v) => `"${(v ?? '').replace(/"/g, '""')}"`).join(',')).join('\n')
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }))
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

export const searchInput =
  'min-h-11 w-full rounded-full border border-white/80 bg-white/75 pl-10 pr-4 text-sm text-ink outline-none focus:ring-4 focus:ring-ballet/50 sm:w-64'
