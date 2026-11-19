import Container from '../ui/Container'
import { ButtonLink } from '../ui/Button'

export default function CtaBanner() {
  return (
    <section className="py-20">
      <Container>
        <div className="flex flex-col items-center gap-6 rounded-[2rem] bg-charcoal px-8 py-16 text-center text-ivory">
          <h2 className="font-display text-3xl font-medium sm:text-4xl">
            Ready for your next set?
          </h2>
          <p className="max-w-md text-ivory/80">
            Pick your service, pick your time, and we&apos;ll take care of the rest.
          </p>
          <ButtonLink to="/book" variant="secondary">
            Book Appointment
          </ButtonLink>
        </div>
      </Container>
    </section>
  )
}
