import { business, reviews } from '../../data/business'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import { ButtonA } from '../ui/Button'
import Icon from '../ui/Icon'

export default function LoveNotes() {
  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      <div className="blob left-[-6rem] top-20 h-80 w-80 bg-ballet/80" />
      <Container className="relative">
        <SectionHeading
          align="center"
          eyebrow="Love notes"
          title="Kind words from"
          accent="our guests."
        />

        <div className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-2">
          {reviews.map((r, i) => (
            <figure
              key={r.name}
              data-reveal
              style={{ ['--delay' as string]: `${i * 140}ms` }}
              className={`glass relative rounded-[2rem] p-8 sm:p-10 ${i % 2 ? 'md:mt-12 md:rotate-[1.2deg]' : 'md:-rotate-[1.2deg]'}`}
            >
              <Icon name="quote" filled className="absolute -top-5 left-8 h-12 w-12 text-rose-glaze" />
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, k) => (
                  <Icon key={k} name="star" filled className="h-4 w-4 text-[#d9a84e]" />
                ))}
              </div>
              <blockquote className="mt-4 font-display text-xl font-light leading-snug text-ink sm:text-2xl">
                “{r.quote}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="btn-jelly flex h-11 w-11 items-center justify-center rounded-full font-display text-lg">
                  {r.name[0]}
                </span>
                <span>
                  <span className="block font-medium text-ink">{r.name}</span>
                  <span className="block text-xs uppercase tracking-[0.18em] text-ink-soft">{r.service}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap justify-center gap-3">
          <ButtonA href={business.googleReviewsUrl} target="_blank" rel="noreferrer" variant="secondary">
            <Icon name="star" filled className="h-4 w-4 text-[#d9a84e]" /> Read all reviews on Google
          </ButtonA>
          <ButtonA href={business.googleWriteReviewUrl} target="_blank" rel="noreferrer" variant="ghost">
            Leave us a love note
          </ButtonA>
        </div>
      </Container>
    </section>
  )
}
