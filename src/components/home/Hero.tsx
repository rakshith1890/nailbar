import { useBranding } from '../../context/BrandingContext'
import { business, openStatus, telHref } from '../../data/business'
import AnimatedHeadline from '../motion/AnimatedHeadline'
import Container from '../ui/Container'
import { ButtonA, ButtonLink } from '../ui/Button'
import Icon from '../ui/Icon'

export default function Hero() {
  const { branding } = useBranding()
  const status = openStatus()

  return (
    <section className="relative -mt-16 overflow-hidden pb-16 pt-28 md:-mt-20 md:pb-24 md:pt-36">
      {/* glossy gradient glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-blush/70 via-porcelain to-porcelain" />
      <div className="blob -left-24 -top-10 h-96 w-96 bg-ballet" />
      <div className="blob right-[-8rem] top-24 h-[28rem] w-[28rem] bg-lilac" style={{ animationDelay: '-5s' }} />
      <div className="blob bottom-0 left-1/3 h-72 w-72 bg-champagne/70" style={{ animationDelay: '-10s' }} />
      {/* fades the glow out so it doesn't stop at a hard edge above the photo strip */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-porcelain" />

      <Container className="relative text-center">
        <div className="mx-auto max-w-4xl">
          <p className="word-rise inline-flex items-center gap-2 rounded-full bg-white/60 px-4 py-2 text-[0.7rem] font-medium uppercase tracking-[0.12em] text-ink/80 backdrop-blur sm:tracking-[0.22em]">
            <span className={`h-2 w-2 rounded-full ${status.open ? 'bg-emerald-500' : 'bg-rose-glaze'}`} />
            {business.city} · {status.label}
          </p>

          <AnimatedHeadline
            text="A little bliss in every"
            accents={['color', 'shade', 'sparkle', 'touch']}
            accentOnOwnLine
            className="mt-6 font-display text-[3.2rem] font-light leading-[0.98] tracking-tight text-ink sm:text-7xl lg:text-[5.6rem]"
          />

          <p
            className="word-rise mx-auto mt-6 max-w-xl text-balance text-lg leading-relaxed text-ink-soft"
            style={{ ['--i' as string]: 7 }}
          >
            Indulge in beautiful nails, luxurious spa pedicures and personalized beauty care. A little
            pampering, a touch of elegance and a moment just for you.
          </p>

          <div className="word-rise mt-8 flex flex-wrap justify-center gap-3" style={{ ['--i' as string]: 8 }}>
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
            className="word-rise mt-6 inline-flex items-center justify-center gap-3 py-3 text-sm text-ink-soft hover:text-rose-deep"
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
      </Container>
    </section>
  )
}
