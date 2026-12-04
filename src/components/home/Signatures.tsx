import { plus } from '../../lib/price'
import { signatures } from '../../data/highlights'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import { ButtonLink } from '../ui/Button'
import Photo from '../ui/Photo'

export default function Signatures() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-porcelain via-shell to-porcelain py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="Signatures"
          title="The ones everyone"
          accent="talks about."
          note="pick your scent"
        />

        <div className="mt-14 space-y-20 md:space-y-28">
          {signatures.map((s, i) => (
            <article
              key={s.accent}
              className={`grid items-center gap-10 md:grid-cols-2 md:gap-16 ${i % 2 ? 'md:[&>*:first-child]:order-2' : ''}`}
            >
              <div className="relative mx-auto w-full max-w-md">
                <div
                  data-reveal="wipe"
                  className="group sheen arch aspect-[4/5] overflow-hidden shadow-[0_40px_70px_-35px_rgba(181,83,107,0.55)]"
                >
                  <Photo name={s.photo} />
                </div>
                <span className="glass absolute -bottom-5 right-4 rounded-full px-5 py-3 font-display text-2xl text-ink sm:-right-5">
                  {plus(s.price)}
                </span>
              </div>

              <div>
                <p data-reveal className="text-[0.7rem] font-medium uppercase tracking-[0.26em] text-rose-deep">
                  {s.eyebrow}
                </p>
                <h3
                  data-reveal
                  style={{ ['--delay' as string]: '80ms' }}
                  className="mt-3 font-display text-4xl font-light leading-tight text-ink sm:text-5xl"
                >
                  {s.title} <em className="font-normal text-rose-deep">{s.accent}</em> {s.rest}
                </h3>
                <p
                  data-reveal
                  style={{ ['--delay' as string]: '160ms' }}
                  className="mt-4 max-w-md text-base leading-relaxed text-ink-soft sm:text-lg"
                >
                  {plus(s.body)}
                </p>
                <ul data-reveal style={{ ['--delay' as string]: '240ms' }} className="mt-6 flex flex-wrap gap-2">
                  {s.chips.map((c) => (
                    <li
                      key={c}
                      className="rounded-full border border-rose-glaze/40 bg-white/70 px-4 py-2 text-sm text-ink transition-colors hover:border-rose-glaze hover:bg-blush"
                    >
                      {plus(c)}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-20 text-center">
          <ButtonLink to="/services" variant="ink" className="px-8">
            See the full menu &amp; prices
          </ButtonLink>
        </div>
      </Container>
    </section>
  )
}
