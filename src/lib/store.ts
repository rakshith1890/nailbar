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

function write<T>(key: string, value: T) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
    window.dispatchEvent(new CustomEvent('nailbar:change', { detail: key }))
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

export function getBranding(): Branding {
  return read(KEYS.branding, defaultBranding)
}

export function setBranding(branding: Branding) {
  write(KEYS.branding, branding)
}

export function getAppointments(): Appointment[] {
  return read<Appointment[]>(KEYS.appointments, [])
}

export function addAppointment(data: Omit<Appointment, 'id' | 'createdAt' | 'status'>): Appointment {
  const appointment: Appointment = {
    ...data,
    id: uid(),
    status: 'pending',
    createdAt: new Date().toISOString(),
  }
  const all = getAppointments()
  write(KEYS.appointments, [appointment, ...all])
  return appointment
}

export function updateAppointmentStatus(id: string, status: Appointment['status']) {
  updateAppointment(id, { status })
}

export function updateAppointment(id: string, patch: Partial<Omit<Appointment, 'id' | 'createdAt'>>) {
  const all = getAppointments().map((a) => (a.id === id ? { ...a, ...patch } : a))
  write(KEYS.appointments, all)
}

export function getLeads(): Lead[] {
  return read<Lead[]>(KEYS.leads, [])
}

export function addLead(data: Omit<Lead, 'id' | 'createdAt'>): Lead {
  const lead: Lead = { ...data, id: uid(), createdAt: new Date().toISOString() }
  const all = getLeads()
  write(KEYS.leads, [lead, ...all])
  return lead
}

// --- Mock admin auth (placeholder until real backend auth is wired up) ---
const DEMO_USERNAME = 'admin'
const DEMO_PASSWORD = 'nailbar2024'

export function login(username: string, password: string): boolean {
  if (username === DEMO_USERNAME && password === DEMO_PASSWORD) {
    write(KEYS.auth, true)
    return true
  }
  return false
}

export function logout() {
  write(KEYS.auth, false)
}

export function isAuthenticated(): boolean {
  return read<boolean>(KEYS.auth, false)
}
