import { services } from '../../data/services'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import { ButtonLink } from '../ui/Button'

const featuredIds = ['gel-mani', 'spa-pedi', 'gel-x-extensions', 'nail-art']

export default function ServicesTeaser() {
  const featured = services.filter((s) => featuredIds.includes(s.id))

  return (
    <section className="py-20">
      <Container>
        <div className="flex flex-col gap-10">
          <SectionHeading
            eyebrow="Services"
            title="Signature treatments, done right."
            description="A focused menu so you always know what you're getting — and what it costs."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((service) => (
              <div
                key={service.id}
                className="flex flex-col gap-2 rounded-2xl border border-charcoal/10 bg-ivory p-6 transition-shadow hover:shadow-md"
              >
                <span className="text-xs font-semibold uppercase tracking-wide text-rose">
                  {service.category}
                </span>
                <h3 className="font-display text-lg text-charcoal">{service.name}</h3>
                <p className="text-sm text-charcoal-soft">{service.description}</p>
                <div className="mt-2 flex items-baseline justify-between">
                  <span className="font-display text-xl text-charcoal">${service.price}</span>
                  <span className="text-xs text-charcoal-soft">{service.durationMinutes} min</span>
                </div>
              </div>
            ))}
          </div>

          <ButtonLink to="/services" variant="ghost" className="self-start">
            See full menu &amp; pricing
          </ButtonLink>
        </div>
      </Container>
    </section>
  )
}
