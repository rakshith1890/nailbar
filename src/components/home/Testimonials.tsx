import { testimonials } from '../../data/testimonials'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'

export default function Testimonials() {
  return (
    <section className="py-20">
      <Container>
        <div className="flex flex-col gap-10">
          <SectionHeading align="center" eyebrow="Reviews" title="Loved by our regulars." />

          <div className="grid gap-6 sm:grid-cols-3">
            {testimonials.map((t) => (
              <figure
                key={t.id}
                className="flex flex-col gap-4 rounded-2xl bg-blush/30 p-6 text-center"
              >
                <div aria-hidden className="text-rose">
                  {'★'.repeat(t.rating)}
                </div>
                <blockquote className="text-sm text-charcoal-soft">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="text-sm font-semibold text-charcoal">{t.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
