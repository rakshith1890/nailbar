export type AppointmentStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed'

export interface Appointment {
  id: string
  serviceId: string
  serviceName: string
  date: string // YYYY-MM-DD
  time: string // HH:mm
  name: string
  phone: string
  email: string
  notes?: string
  /** Every service picked in the request (serviceName is these joined). */
  services?: string[]
  /** Starting-price estimate shown to the guest, e.g. "$82+". */
  estimate?: string
  guests?: number
  contactPref?: 'call' | 'text'
  /** Free-form staff note, never shown to the guest. */
  staffNote?: string
  status: AppointmentStatus
  createdAt: string
}

export interface Lead {
  id: string
  name: string
  phone: string
  email: string
  serviceInterest?: string
  message?: string
  source: 'booking-form' | 'contact-form'
  createdAt: string
}

export interface BusinessHours {
  day: string
  hours: string
}

export interface Branding {
  businessName: string
  tagline: string
  logoDataUrl: string | null
  bannerDataUrl: string | null
  address: string
  phone: string
  email: string
  hours: BusinessHours[]
  instagram: string
}
