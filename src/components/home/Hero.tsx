import { useBranding } from '../../context/BrandingContext'
import { business, openStatus, telHref } from '../../data/business'
import { useParallax, useTilt } from '../../lib/motion'
import AnimatedHeadline from '../motion/AnimatedHeadline'
import Container from '../ui/Container'
import { ButtonA, ButtonLink } from '../ui/Button'
import Icon from '../ui/Icon'
import Photo from '../ui/Photo'

export default function Hero() {
  const { branding } = useBranding()
  const status = openStatus()
  const backRef = useParallax<HTMLDivElement>(0.12)
  const frontRef = useParallax<HTMLDivElement>(-0.08)
  const tiltRef = useTilt<HTMLDivElement>(5)

  return (
    <section className="relative -mt-16 overflow-hidden pb-16 pt-28 md:-mt-20 md:pb-24 md:pt-36">
      {/* glossy gradient glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-blush/70 via-porcelain to-porcelain" />
      <div className="blob -left-24 -top-10 h-96 w-96 bg-ballet" />
      <div className="blob right-[-8rem] top-24 h-[28rem] w-[28rem] bg-lilac" style={{ animationDelay: '-5s' }} />
      <div className="blob bottom-0 left-1/3 h-72 w-72 bg-champagne/70" style={{ animationDelay: '-10s' }} />

      <Container className="relative grid items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="word-rise inline-flex items-center gap-2 rounded-full bg-white/60 px-4 py-2 text-[0.7rem] font-medium uppercase tracking-[0.22em] text-ink/80 backdrop-blur">
            <span className={`h-2 w-2 rounded-full ${status.open ? 'bg-emerald-500' : 'bg-rose-glaze'}`} />
            {business.city} · {status.label}
          </p>

          <AnimatedHeadline
            text="A little bliss in every"
            accents={['color', 'shade', 'sparkle', 'sip']}
            className="mt-6 font-display text-[3.2rem] font-light leading-[0.98] tracking-tight text-ink sm:text-7xl lg:text-[5.6rem]"
          />

          <p
            className="word-rise mt-6 max-w-md text-lg leading-relaxed text-ink-soft"
            style={{ ['--i' as string]: 7 }}
          >
            Organic pedicures, glossy gel and dip, lashes and brows, and a frozen margarita on the
            house while you relax.
          </p>

          <div className="word-rise mt-8 flex flex-wrap gap-3" style={{ ['--i' as string]: 8 }}>
            <ButtonA href={telHref(branding.phone)} className="px-7 text-base">
              <Icon name="phone" className="h-4 w-4" /> Call {branding.phone}
            </ButtonA>
            <ButtonLink to="/book" variant="secondary" className="px-7 text-base">
              Request a time <Icon name="arrow" className="h-4 w-4" />
            </ButtonLink>
          </div>

          <a
            href={business.googleReviewsUrl}
            target="_blank"
            rel="noreferrer"
            className="word-rise mt-6 inline-flex items-center gap-3 py-3 text-sm text-ink-soft hover:text-rose-deep"
            style={{ ['--i' as string]: 9 }}
          >
            <span className="flex text-champagne">
              {Array.from({ length: 5 }).map((_, i) => (
                <Icon key={i} name="star" filled className="h-4 w-4 text-[#d9a84e]" />
              ))}
            </span>
            Loved in Kaufman, read our Google reviews
            <Icon name="arrow" className="h-4 w-4" />
          </a>
        </div>

        {/* tilted polaroids */}
        <div className="relative mx-auto h-[25rem] w-full max-w-md sm:h-[32rem] lg:max-w-none">
          <div ref={backRef} className="absolute right-0 top-0 w-[58%] rotate-[6deg]">
            <figure className="group sheen rounded-[1.25rem] bg-white p-2.5 pb-10 shadow-[0_30px_60px_-30px_rgba(59,47,63,0.45)]">
              <div className="aspect-[4/5] overflow-hidden rounded-[0.9rem]">
                <Photo name="hero-2" eager />
              </div>
              <figcaption className="absolute bottom-2.5 left-0 right-0 text-center font-script text-2xl text-ink/80">
                pick your shade
              </figcaption>
            </figure>
          </div>

          <div ref={tiltRef} className="absolute left-0 top-10 w-[62%] sm:top-16">
            <div className="-rotate-[5deg]">
              <figure className="group sheen arch overflow-hidden border-[6px] border-white bg-white shadow-[0_40px_70px_-30px_rgba(181,83,107,0.55)]">
                <div className="aspect-[3/4]">
                  <Photo name="hero-1" eager />
                </div>
              </figure>
            </div>
          </div>

          <div ref={frontRef} className="absolute bottom-0 right-[8%] w-[40%] -rotate-[3deg]">
            <div className="glass rounded-[1.5rem] p-4">
              <p className="text-[0.65rem] font-medium uppercase tracking-[0.22em] text-rose-deep">On the house</p>
              <p className="mt-1 font-display text-xl italic leading-tight text-ink">
                Frozen margaritas, mimosas &amp; champagne
              </p>
            </div>
          </div>

          <Icon name="sparkle" filled className="sparkle absolute left-[55%] top-2 h-7 w-7 text-champagne" />
          <Icon
            name="sparkle"
            filled
            className="sparkle absolute bottom-16 left-4 h-5 w-5 text-rose-glaze"
          />
        </div>
      </Container>
    </section>
  )
}
