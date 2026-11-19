import { useBranding } from '../../context/BrandingContext'
import Container from '../ui/Container'
import { ButtonLink } from '../ui/Button'

export default function Hero() {
  const { branding } = useBranding()

  return (
    <section className="relative overflow-hidden bg-ivory-dark">
      <Container className="grid gap-10 py-16 sm:py-24 lg:grid-cols-2 lg:items-center lg:py-28">
        <div className="flex flex-col gap-6">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-rose">
            Walk-ins welcome &middot; Appointments preferred
          </span>
          <h1 className="font-display text-4xl font-medium leading-tight text-charcoal sm:text-5xl lg:text-6xl">
            Your nails, your glow, your {branding.businessName}.
          </h1>
          <p className="max-w-md text-lg text-charcoal-soft">{branding.tagline}</p>
          <div className="flex flex-wrap gap-4">
            <ButtonLink to="/book" variant="primary">
              Book Appointment
            </ButtonLink>
            <ButtonLink to="/services" variant="ghost">
              View Services &amp; Pricing
            </ButtonLink>
          </div>
        </div>

        <div className="relative">
          <div className="aspect-[4/5] overflow-hidden rounded-[2rem] bg-blush/40">
            <img
              src="https://images.unsplash.com/photo-1604654894610-df63bc536371?w=900&q=80"
              alt="Fresh manicure at the nail bar"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 hidden rounded-2xl bg-ivory p-4 shadow-lg sm:block">
            <p className="font-display text-2xl text-charcoal">4.9 / 5</p>
            <p className="text-xs text-charcoal-soft">from 500+ happy clients</p>
          </div>
        </div>
      </Container>
    </section>
  )
}
