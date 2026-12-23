import { useBranding } from '../context/BrandingContext'
import { telHref } from '../data/business'
import { menu } from '../data/menu'
import { useParallax } from '../lib/motion'
import AnimatedHeadline from '../components/motion/AnimatedHeadline'
import MenuTabs from '../components/services/MenuTabs'
import MenuSection from '../components/services/MenuSection'
import SipAndPolish from '../components/home/SipAndPolish'
import CtaBanner from '../components/home/CtaBanner'
import Container from '../components/ui/Container'
import { ButtonA } from '../components/ui/Button'
import Icon from '../components/ui/Icon'
import Photo from '../components/ui/Photo'

export default function Services() {
  const { branding } = useBranding()
  const left = useParallax<HTMLDivElement>(0.1)
  const right = useParallax<HTMLDivElement>(-0.08)

  return (
    <>
      <section className="relative -mt-16 overflow-hidden pb-14 pt-28 text-center md:-mt-20 md:pb-20 md:pt-40">
        <div className="absolute inset-0 bg-gradient-to-b from-blush/80 via-porcelain to-porcelain" />
        <div className="blob -left-20 top-10 h-80 w-80 bg-ballet" />
        <div className="blob right-[-6rem] top-0 h-96 w-96 bg-lilac" style={{ animationDelay: '-6s' }} />

        {/* tilted polaroids either side of the title (desktop) */}
        <div ref={left} className="absolute left-[4%] top-36 hidden w-44 -rotate-[7deg] lg:block xl:left-[8%] xl:w-52">
          <div className="group sheen rounded-[1.1rem] bg-white p-2 pb-8 shadow-[0_30px_60px_-30px_rgba(59,47,63,0.45)]">
            <div className="aspect-square overflow-hidden rounded-[0.8rem]">
              <Photo name="toes" label={false} />
            </div>
            <p className="absolute inset-x-0 bottom-1.5 font-script text-xl text-ink/80">fresh pedi</p>
          </div>
        </div>
        <div ref={right} className="absolute right-[4%] top-48 hidden w-44 rotate-[6deg] lg:block xl:right-[8%] xl:w-52">
          <div className="group sheen rounded-[1.1rem] bg-white p-2 pb-8 shadow-[0_30px_60px_-30px_rgba(59,47,63,0.45)]">
            <div className="aspect-square overflow-hidden rounded-[0.8rem]">
              <Photo name="chrome" label={false} />
            </div>
            <p className="absolute inset-x-0 bottom-1.5 font-script text-xl text-ink/80">chrome, please</p>
          </div>
        </div>

        <Container className="relative">
          <p className="word-rise text-[0.7rem] font-medium uppercase tracking-[0.3em] text-rose-deep">
            Services &amp; prices
          </p>
          <AnimatedHeadline
            text="The Bliss menu, made for"
            accents={['you', 'pretty toes', 'glossy tips', 'me-time']}
            className="mx-auto mt-5 max-w-3xl font-display text-[2.9rem] font-light leading-[1] tracking-tight text-ink sm:text-7xl"
          />
          <p className="word-rise mx-auto mt-6 max-w-lg text-lg leading-relaxed text-ink-soft" style={{ ['--i' as string]: 7 }}>
            Pedicures, manicures, enhancements, dip, waxing, facials, lashes and a kids menu. Not sure
            what to book? Call us and we&rsquo;ll help you choose.
          </p>
          <div className="word-rise mt-8 flex justify-center" style={{ ['--i' as string]: 8 }}>
            <ButtonA href={telHref(branding.phone)} className="px-7 text-base">
              <Icon name="phone" className="h-4 w-4" /> Call {branding.phone}
            </ButtonA>
          </div>
        </Container>
      </section>

      <MenuTabs categories={menu} />

      {menu.map((cat, i) => (
        <MenuSection key={cat.id} cat={cat} index={i} />
      ))}

      <Container>
        <p className="mx-auto max-w-xl text-center text-sm text-ink-soft">
          Prices may vary with length, design and add-ons, so every price is a starting price
          (shown with a +). Call {branding.phone} for an exact quote.
        </p>
      </Container>

      <div className="mt-16">
        <SipAndPolish />
      </div>
      <CtaBanner />
    </>
  )
}
