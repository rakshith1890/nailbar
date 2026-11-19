import { useBranding } from '../context/BrandingContext'
import Container from '../components/ui/Container'
import SectionHeading from '../components/ui/SectionHeading'
import { ButtonLink } from '../components/ui/Button'

const values = [
  {
    title: 'Clean, careful technique',
    description: 'Hospital-grade sterilization and single-use files on every client, every time.',
  },
  {
    title: 'Unhurried appointments',
    description: 'We build in enough time per service so your tech is never rushing your set.',
  },
  {
    title: 'Color you’ll love',
    description: 'A curated wall of the season’s best shades, matched to your skin tone on request.',
  },
]

export default function About() {
  const { branding } = useBranding()

  return (
    <>
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="flex flex-col gap-5">
            <SectionHeading
              eyebrow="About us"
              title={`The story behind ${branding.businessName}`}
            />
            <p className="text-charcoal-soft">
              {branding.businessName} started with a simple idea: a nail appointment should feel
              like a reset, not a rush. Our studio is built around clean technique, a calm space,
              and a team that genuinely loves this craft.
            </p>
            <p className="text-charcoal-soft">
              Whether you're in for a quick polish change or a full set, we treat every visit with
              the same care and attention to detail.
            </p>
            <ButtonLink to="/book" className="self-start">
              Book Appointment
            </ButtonLink>
          </div>
          <div className="aspect-[4/3] overflow-hidden rounded-[2rem]">
            <img
              src="https://images.unsplash.com/photo-1600948836101-f9ffda59d250?w=900&q=80"
              alt="Inside the nail bar studio"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </Container>

      <section className="bg-ivory-dark py-20">
        <Container>
          <SectionHeading align="center" eyebrow="What we stand for" title="Why clients stay." />
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {values.map((v) => (
              <div key={v.title} className="rounded-2xl bg-ivory p-6">
                <h3 className="font-display text-lg text-charcoal">{v.title}</h3>
                <p className="mt-2 text-sm text-charcoal-soft">{v.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}
