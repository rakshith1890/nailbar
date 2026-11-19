import { services } from '../data/services'
import type { ServiceCategory } from '../lib/types'
import Container from '../components/ui/Container'
import SectionHeading from '../components/ui/SectionHeading'
import { ButtonLink } from '../components/ui/Button'

const categories: ServiceCategory[] = ['Manicure', 'Pedicure', 'Enhancements', 'Add-ons']

export default function Services() {
  return (
    <Container className="py-16">
      <SectionHeading
        eyebrow="Menu"
        title="Services & Pricing"
        description="Every service includes shaping, cuticle care, and a hand or foot massage unless noted otherwise. Prices may vary slightly based on nail length and condition."
      />

      <div className="mt-12 flex flex-col gap-14">
        {categories.map((category) => (
          <div key={category}>
            <h3 className="font-display text-2xl text-charcoal">{category}</h3>
            <div className="mt-6 divide-y divide-charcoal/10 border-t border-charcoal/10">
              {services
                .filter((s) => s.category === category)
                .map((service) => (
                  <div
                    key={service.id}
                    className="flex flex-col gap-1 py-5 sm:flex-row sm:items-start sm:justify-between sm:gap-6"
                  >
                    <div>
                      <h4 className="font-medium text-charcoal">{service.name}</h4>
                      <p className="mt-1 max-w-lg text-sm text-charcoal-soft">
                        {service.description}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-baseline gap-3 sm:flex-col sm:items-end">
                      <span className="font-display text-lg text-charcoal">
                        ${service.price}
                      </span>
                      <span className="text-xs text-charcoal-soft">
                        {service.durationMinutes} min
                      </span>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-14 flex flex-col items-center gap-4 rounded-2xl bg-blush/30 p-10 text-center">
        <h3 className="font-display text-2xl text-charcoal">Not sure what to pick?</h3>
        <p className="max-w-md text-sm text-charcoal-soft">
          Book an appointment and let us know what you're after &mdash; we'll help you choose the
          right service when you arrive.
        </p>
        <ButtonLink to="/book">Book Appointment</ButtonLink>
      </div>
    </Container>
  )
}
