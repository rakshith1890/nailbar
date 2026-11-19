import { useState } from 'react'
import { services } from '../data/services'
import type { Service } from '../lib/types'
import { addAppointment, addLead } from '../lib/store'
import Container from '../components/ui/Container'
import { Button } from '../components/ui/Button'

const steps = ['Service', 'Date & Time', 'Your Details', 'Confirmed']

const timeSlots = Array.from({ length: 19 }, (_, i) => {
  const minutes = 9 * 60 + i * 30 // 9:00 AM to 6:00 PM
  const hour24 = Math.floor(minutes / 60)
  const minute = minutes % 60
  const period = hour24 >= 12 ? 'PM' : 'AM'
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12
  return `${hour12}:${minute.toString().padStart(2, '0')} ${period}`
})

function todayISO() {
  return new Date().toISOString().slice(0, 10)
}

export default function BookAppointment() {
  const [step, setStep] = useState(0)
  const [service, setService] = useState<Service | null>(null)
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [contact, setContact] = useState({ name: '', phone: '', email: '', notes: '' })
  const [error, setError] = useState('')

  function goNext() {
    if (step === 0 && !service) return setError('Please choose a service to continue.')
    if (step === 1 && (!date || !time)) return setError('Please choose a date and time.')
    setError('')
    setStep((s) => s + 1)
  }

  function goBack() {
    setError('')
    setStep((s) => Math.max(0, s - 1))
  }

  function handleConfirm() {
    if (!service) return
    if (!contact.name || !contact.phone || !contact.email) {
      setError('Name, phone, and email are required.')
      return
    }
    addAppointment({
      serviceId: service.id,
      serviceName: service.name,
      date,
      time,
      name: contact.name,
      phone: contact.phone,
      email: contact.email,
      notes: contact.notes,
    })
    addLead({
      name: contact.name,
      phone: contact.phone,
      email: contact.email,
      serviceInterest: service.name,
      source: 'booking-form',
    })
    setError('')
    setStep(3)
  }

  return (
    <Container className="py-16">
      <div className="mx-auto max-w-2xl">
        <h1 className="font-display text-3xl text-charcoal sm:text-4xl">Book Appointment</h1>

        {/* Step indicator */}
        <ol className="mt-8 flex items-center gap-2 text-xs font-medium text-charcoal-soft">
          {steps.map((label, i) => (
            <li key={label} className="flex flex-1 items-center gap-2">
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                  i <= step ? 'bg-charcoal text-ivory' : 'bg-charcoal/10 text-charcoal-soft'
                }`}
              >
                {i + 1}
              </span>
              <span className="hidden sm:inline">{label}</span>
              {i < steps.length - 1 && <span className="h-px flex-1 bg-charcoal/15" />}
            </li>
          ))}
        </ol>

        {error && (
          <p className="mt-6 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>
        )}

        {/* Step 0: choose service */}
        {step === 0 && (
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {services.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setService(s)}
                className={`rounded-xl border p-4 text-left transition-colors ${
                  service?.id === s.id
                    ? 'border-rose bg-blush/30'
                    : 'border-charcoal/10 hover:border-charcoal/30'
                }`}
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-rose">
                  {s.category}
                </p>
                <p className="mt-1 font-display text-lg text-charcoal">{s.name}</p>
                <p className="mt-1 text-sm text-charcoal-soft">
                  ${s.price} &middot; {s.durationMinutes} min
                </p>
              </button>
            ))}
          </div>
        )}

        {/* Step 1: date & time */}
        {step === 1 && (
          <div className="mt-8 flex flex-col gap-6">
            <label className="flex flex-col gap-2 text-sm font-medium text-charcoal">
              Choose a date
              <input
                type="date"
                min={todayISO()}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-lg border border-charcoal/20 bg-ivory px-4 py-2.5 text-charcoal outline-none focus:border-rose sm:w-64"
              />
            </label>

            <div>
              <p className="text-sm font-medium text-charcoal">Choose a time</p>
              <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
                {timeSlots.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setTime(slot)}
                    className={`rounded-lg border px-3 py-2 text-sm transition-colors ${
                      time === slot
                        ? 'border-rose bg-blush/30 text-charcoal'
                        : 'border-charcoal/10 text-charcoal-soft hover:border-charcoal/30'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 2: contact details */}
        {step === 2 && (
          <div className="mt-8 flex flex-col gap-4">
            <div className="rounded-xl bg-blush/20 p-4 text-sm text-charcoal-soft">
              <strong className="text-charcoal">{service?.name}</strong> on {date} at {time}
            </div>
            <label className="flex flex-col gap-1 text-sm font-medium text-charcoal">
              Full name
              <input
                required
                type="text"
                value={contact.name}
                onChange={(e) => setContact({ ...contact, name: e.target.value })}
                className="rounded-lg border border-charcoal/20 bg-ivory px-4 py-2.5 text-charcoal outline-none focus:border-rose"
              />
            </label>
            <label className="flex flex-col gap-1 text-sm font-medium text-charcoal">
              Phone number
              <input
                required
                type="tel"
                value={contact.phone}
                onChange={(e) => setContact({ ...contact, phone: e.target.value })}
                className="rounded-lg border border-charcoal/20 bg-ivory px-4 py-2.5 text-charcoal outline-none focus:border-rose"
              />
            </label>
            <label className="flex flex-col gap-1 text-sm font-medium text-charcoal">
              Email address
              <input
                required
                type="email"
                value={contact.email}
                onChange={(e) => setContact({ ...contact, email: e.target.value })}
                className="rounded-lg border border-charcoal/20 bg-ivory px-4 py-2.5 text-charcoal outline-none focus:border-rose"
              />
            </label>
            <label className="flex flex-col gap-1 text-sm font-medium text-charcoal">
              Notes (optional)
              <textarea
                rows={3}
                value={contact.notes}
                onChange={(e) => setContact({ ...contact, notes: e.target.value })}
                className="rounded-lg border border-charcoal/20 bg-ivory px-4 py-2.5 text-charcoal outline-none focus:border-rose"
              />
            </label>
          </div>
        )}

        {/* Step 3: confirmation */}
        {step === 3 && service && (
          <div className="mt-8 flex flex-col items-center gap-3 rounded-2xl bg-blush/20 p-10 text-center">
            <h2 className="font-display text-2xl text-charcoal">You&apos;re booked!</h2>
            <p className="text-charcoal-soft">
              {service.name} on {date} at {time}. We&apos;ve sent a confirmation request and will
              follow up at {contact.phone || contact.email}.
            </p>
          </div>
        )}

        {/* Navigation */}
        {step < 3 && (
          <div className="mt-10 flex justify-between">
            <Button variant="ghost" onClick={goBack} disabled={step === 0}>
              Back
            </Button>
            {step < 2 ? (
              <Button onClick={goNext}>Continue</Button>
            ) : (
              <Button onClick={handleConfirm}>Confirm Appointment</Button>
            )}
          </div>
        )}
      </div>
    </Container>
  )
}
