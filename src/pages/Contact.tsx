import { useState, type FormEvent } from 'react'
import { useBranding } from '../context/BrandingContext'
import { addLead } from '../lib/store'
import Container from '../components/ui/Container'
import SectionHeading from '../components/ui/SectionHeading'
import { Button } from '../components/ui/Button'

export default function Contact() {
  const { branding } = useBranding()
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' })

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    addLead({
      name: form.name,
      phone: form.phone,
      email: form.email,
      source: 'contact-form',
    })
    setSubmitted(true)
  }

  return (
    <Container className="py-16">
      <SectionHeading eyebrow="Contact" title="Visit us or send a message" />

      <div className="mt-10 grid gap-12 lg:grid-cols-2">
        <div className="flex flex-col gap-6">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-charcoal">
              Address
            </h3>
            <p className="mt-2 text-charcoal-soft">{branding.address}</p>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-charcoal">
              Contact
            </h3>
            <p className="mt-2 text-charcoal-soft">{branding.phone}</p>
            <p className="text-charcoal-soft">{branding.email}</p>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-charcoal">Hours</h3>
            <ul className="mt-2 space-y-1 text-charcoal-soft">
              {branding.hours.map((h) => (
                <li key={h.day} className="flex justify-between gap-6 sm:max-w-xs">
                  <span>{h.day}</span>
                  <span>{h.hours}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="aspect-video overflow-hidden rounded-2xl bg-charcoal/10">
            <iframe
              title="Map location"
              className="h-full w-full border-0"
              loading="lazy"
              src={`https://www.google.com/maps?q=${encodeURIComponent(branding.address)}&output=embed`}
            />
          </div>
        </div>

        <div className="rounded-2xl border border-charcoal/10 p-6 sm:p-8">
          {submitted ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 py-10 text-center">
              <h3 className="font-display text-2xl text-charcoal">Thank you!</h3>
              <p className="text-charcoal-soft">
                We’ve received your message and will get back to you shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <h3 className="font-display text-xl text-charcoal">Send us a message</h3>
              <label className="flex flex-col gap-1 text-sm font-medium text-charcoal">
                Full name
                <input
                  required
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="rounded-lg border border-charcoal/20 bg-ivory px-4 py-2.5 text-charcoal outline-none focus:border-rose"
                />
              </label>
              <label className="flex flex-col gap-1 text-sm font-medium text-charcoal">
                Phone number
                <input
                  required
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="rounded-lg border border-charcoal/20 bg-ivory px-4 py-2.5 text-charcoal outline-none focus:border-rose"
                />
              </label>
              <label className="flex flex-col gap-1 text-sm font-medium text-charcoal">
                Email address
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="rounded-lg border border-charcoal/20 bg-ivory px-4 py-2.5 text-charcoal outline-none focus:border-rose"
                />
              </label>
              <label className="flex flex-col gap-1 text-sm font-medium text-charcoal">
                Message
                <textarea
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="rounded-lg border border-charcoal/20 bg-ivory px-4 py-2.5 text-charcoal outline-none focus:border-rose"
                />
              </label>
              <Button type="submit" className="mt-2">
                Send message
              </Button>
            </form>
          )}
        </div>
      </div>
    </Container>
  )
}
