// Data layer. With Supabase keys in .env.local everything goes to the Supabase database (see
// supabase/schema.sql); without them it falls back to this browser's localStorage for design work.
import { supabase } from './supabase'
import type { Appointment, Branding, Lead } from './types'

const KEYS = {
  appointments: 'nailbar.appointments',
  leads: 'nailbar.leads',
  branding: 'nailbar.branding.v2',
  auth: 'nailbar.admin.auth',
} as const

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

/** Tell every open admin view that data changed. */
export function announceChange(detail = 'data') {
  window.dispatchEvent(new CustomEvent('nailbar:change', { detail }))
}

function write<T>(key: string, value: T) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
    announceChange(key)
  } catch {
    // storage full or unavailable — fail silently, data stays in-memory for this session
  }
}

function uid() {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36)
}

export const defaultBranding: Branding = {
  businessName: 'Bliss Nail Bar',
  tagline: 'For your blissful experience.',
  logoDataUrl: null,
  bannerDataUrl: null,
  address: '380 E US-175 Suite 100, Kaufman, TX 75142',
  phone: '(972) 962-1141',
  email: 'blissnailbarkaufman@gmail.com',
  hours: [
    { day: 'Mon – Fri', hours: '10 AM – 7 PM' },
    { day: 'Saturday', hours: '9 AM – 6 PM' },
    { day: 'Sunday', hours: '11 AM – 5 PM' },
  ],
  instagram: '',
}

// ------------------------------------------------------------------ row mapping

type Row = Record<string, unknown>

function toAppointment(r: Row): Appointment {
  const services = (r.services as string[] | null) ?? []
  return {
    id: r.id as string,
    createdAt: r.created_at as string,
    date: r.date as string,
    time: r.time as string,
    services: services.length ? services : undefined,
    serviceId: services[0] ?? '',
    serviceName: r.service_name as string,
    estimate: (r.estimate as string | null) ?? undefined,
    guests: (r.guests as number | null) ?? 1,
    contactPref: (r.contact_pref as Appointment['contactPref'] | null) ?? undefined,
    name: r.name as string,
    phone: r.phone as string,
    email: (r.email as string | null) ?? '',
    notes: (r.notes as string | null) ?? undefined,
    staffNote: (r.staff_note as string | null) ?? undefined,
    status: r.status as Appointment['status'],
  }
}

function toLead(r: Row): Lead {
  return {
    id: r.id as string,
    createdAt: r.created_at as string,
    name: r.name as string,
    phone: r.phone as string,
    email: (r.email as string | null) ?? '',
    serviceInterest: (r.service_interest as string | null) ?? undefined,
    message: (r.message as string | null) ?? undefined,
    source: r.source as Lead['source'],
  }
}

// ------------------------------------------------------------------ branding

/** Instant value for first paint: last copy seen in this browser, else the defaults. */
export function getCachedBranding(): Branding {
  return { ...defaultBranding, ...read<Partial<Branding>>(KEYS.branding, {}) }
}

export async function fetchBranding(): Promise<Branding> {
  if (!supabase) return getCachedBranding()
  const { data, error } = await supabase.from('site_settings').select('branding').eq('id', 1).maybeSingle()
  if (error || !data) return getCachedBranding()
  const branding = { ...defaultBranding, ...(data.branding as Partial<Branding>) }
  write(KEYS.branding, branding)
  return branding
}

export async function saveBranding(branding: Branding) {
  if (supabase) {
    const { error } = await supabase
      .from('site_settings')
      .upsert({ id: 1, branding, updated_at: new Date().toISOString() })
    if (error) throw new Error(error.message)
  }
  write(KEYS.branding, branding)
}

// ------------------------------------------------------------------ requests & messages

export async function getAppointments(): Promise<Appointment[]> {
  if (!supabase) return read<Appointment[]>(KEYS.appointments, [])
  const { data, error } = await supabase
    .from('appointments')
    .select('*')
    .order('created_at', { ascending: false })
  if (error) throw new Error(error.message)
  return (data ?? []).map(toAppointment)
}

export async function addAppointment(data: Omit<Appointment, 'id' | 'createdAt' | 'status'>) {
  if (supabase) {
    // insert only: the public can't read requests back, so no .select() here
    const { error } = await supabase.from('appointments').insert({
      date: data.date,
      time: data.time,
      services: data.services ?? [data.serviceName],
      service_name: data.serviceName,
      estimate: data.estimate ?? null,
      guests: data.guests ?? 1,
      contact_pref: data.contactPref ?? null,
      name: data.name,
      phone: data.phone,
      email: data.email ?? '',
      notes: data.notes ?? null,
    })
    if (error) throw new Error(error.message)
    return
  }
  const appointment: Appointment = {
    ...data,
    id: uid(),
    status: 'pending',
    createdAt: new Date().toISOString(),
  }
  write(KEYS.appointments, [appointment, ...read<Appointment[]>(KEYS.appointments, [])])
}

export async function updateAppointment(
  id: string,
  patch: Partial<Pick<Appointment, 'status' | 'staffNote'>>,
) {
  if (supabase) {
    const row: Row = {}
    if ('status' in patch) row.status = patch.status
    if ('staffNote' in patch) row.staff_note = patch.staffNote ?? null
    const { error } = await supabase.from('appointments').update(row).eq('id', id)
    if (error) throw new Error(error.message)
    announceChange('appointments')
    return
  }
  const all = read<Appointment[]>(KEYS.appointments, []).map((a) => (a.id === id ? { ...a, ...patch } : a))
  write(KEYS.appointments, all)
}

export async function getLeads(): Promise<Lead[]> {
  if (!supabase) return read<Lead[]>(KEYS.leads, [])
  const { data, error } = await supabase.from('leads').select('*').order('created_at', { ascending: false })
  if (error) throw new Error(error.message)
  return (data ?? []).map(toLead)
}

export async function addLead(data: Omit<Lead, 'id' | 'createdAt'>) {
  if (supabase) {
    const { error } = await supabase.from('leads').insert({
      name: data.name,
      phone: data.phone,
      email: data.email ?? '',
      service_interest: data.serviceInterest ?? null,
      message: data.message ?? null,
      source: data.source,
    })
    if (error) throw new Error(error.message)
    return
  }
  const lead: Lead = { ...data, id: uid(), createdAt: new Date().toISOString() }
  write(KEYS.leads, [lead, ...read<Lead[]>(KEYS.leads, [])])
}

// ------------------------------------------------------------------ staff sign-in

// Fallback login for design work without Supabase only. With Supabase, staff sign in with their
// own email + password (Supabase Auth) and must be listed in public.staff.
const DEMO_USERNAME = 'admin'
const DEMO_PASSWORD = 'nailbar2024'

export async function login(username: string, password: string): Promise<{ ok: boolean; error?: string }> {
  if (supabase) {
    const { error } = await supabase.auth.signInWithPassword({ email: username, password })
    if (error) return { ok: false, error: 'That email or password doesn’t match.' }
    const { data: isStaff } = await supabase.rpc('is_staff')
    if (!isStaff) {
      await supabase.auth.signOut()
      return { ok: false, error: 'This account isn’t set up as staff yet. Ask the owner to add you.' }
    }
    return { ok: true }
  }
  if (username === DEMO_USERNAME && password === DEMO_PASSWORD) {
    write(KEYS.auth, true)
    return { ok: true }
  }
  return { ok: false, error: 'That username or password doesn’t match.' }
}

export async function logout() {
  if (supabase) await supabase.auth.signOut()
  else write(KEYS.auth, false)
}

/** True when a staff member is signed in. */
export async function checkStaffSession(): Promise<boolean> {
  if (!supabase) return read<boolean>(KEYS.auth, false)
  const { data } = await supabase.auth.getSession()
  if (!data.session) return false
  const { data: isStaff } = await supabase.rpc('is_staff')
  return Boolean(isStaff)
}
