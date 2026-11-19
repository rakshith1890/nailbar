export type ServiceCategory = 'Manicure' | 'Pedicure' | 'Enhancements' | 'Add-ons'

export interface Service {
  id: string
  category: ServiceCategory
  name: string
  description: string
  price: number
  durationMinutes: number
}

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
  status: AppointmentStatus
  createdAt: string
}

export interface Lead {
  id: string
  name: string
  phone: string
  email: string
  serviceInterest?: string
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
