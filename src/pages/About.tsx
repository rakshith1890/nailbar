import { useBranding } from '../context/BrandingContext'
import { smsHref, telHref } from '../data/business'
import { aboutIntro, beliefs, numbers, photoStrip, story } from '../data/about'
import { useParallax, useTilt } from '../lib/motion'
import AnimatedHeadline from '../components/motion/AnimatedHeadline'
import CountUp from '../components/motion/CountUp'
import Promises from '../components/home/Promises'
import LoveNotes from '../components/home/LoveNotes'
import Container from '../components/ui/Container'
import SectionHeading from '../components/ui/SectionHeading'
import { ButtonA, ButtonLink } from '../components/ui/Button'
import Icon from '../components/ui/Icon'
import Photo from '../components/ui/Photo'

function Hero() {
  const back = useParallax<HTMLDivElement>(0.12)
  const front = useParallax<HTMLDivElement>(-0.06)
  const tilt = useTilt<HTMLDivElement>(5)
  return (
    <section className="relative -mt-16 overflow-hidden pb-16 pt-28 md:-mt-20 md:pb-24 md:pt-40">
      <div className="absolute inset-0 bg-gradient-to-br from-blush via-porcelain to-lilac/70" />
      <div className="blob -left-24 top-0 h-[26rem] w-[26rem] bg-ballet" />
      <div className="blob bottom-0 right-[-6rem] h-96 w-96 bg-lilac" style={{ animationDelay: '-7s' }} />
      <div className="blob left-1/2 top-1/3 h-64 w-64 bg-champagne/70" style={{ animationDelay: '-11s' }} />

      <Container className="relative grid items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="word-rise text-[0.7rem] font-medium uppercase tracking-[0.3em] text-rose-deep">
            About Bliss Nail Bar
          </p>
          <AnimatedHeadline
            text="For your blissful"
            accents={['experience', 'escape', 'me-time', 'glow']}
            className="mt-5 font-display text-[3rem] font-light leading-[0.98] tracking-tight text-ink sm:text-7xl lg:text-[5.4rem]"
          />
          <p className="word-rise mt-6 max-w-md text-lg leading-relaxed text-ink-soft" style={{ ['--i' as string]: 6 }}>
            {aboutIntro}
          </p>
          <p className="word-rise mt-4 font-script text-4xl text-rose-deep" style={{ ['--i' as string]: 7 }}>
            come have a bliss
          </p>
        </div>

        <div className="relative mx-auto h-[24rem] w-full max-w-md sm:h-[30rem]">
          <div ref={back} className="absolute right-0 top-0 w-[56%] rotate-[7deg]">
            <figure className="group sheen rounded-[1.25rem] bg-white p-2.5 pb-10 shadow-[0_30px_60px_-30px_rgba(59,47,63,0.45)]">
              <div className="aspect-[4/5] overflow-hidden rounded-[0.9rem]">
                <Photo name="salon" eager />
              </div>
              <figcaption className="absolute inset-x-0 bottom-2.5 text-center font-script text-2xl text-ink/80">
                take your time
              </figcaption>
            </figure>
          </div>
          <div ref={tilt} className="absolute left-0 top-12 w-[60%]">
            <div className="-rotate-[5deg]">
              <div className="group sheen arch aspect-[3/4] overflow-hidden border-[6px] border-white shadow-[0_40px_70px_-30px_rgba(181,83,107,0.55)]">
                <Photo name="manicure" eager />
              </div>
            </div>
          </div>
          <div ref={front} className="absolute bottom-2 right-[6%] -rotate-[3deg]">
            <div className="glass rounded-full px-5 py-3 text-sm text-ink">
              <Icon name="pin" className="mr-1.5 inline h-4 w-4 text-rose-deep" /> Kaufman, TX 75142
            </div>
          </div>
          <Icon name="sparkle" filled className="sparkle absolute left-[52%] top-0 h-7 w-7 text-champagne" />
        </div>
      </Container>
    </section>
  )
}

function Story() {
  return (
    <section className="py-16 md:py-24">
      <Container className="space-y-20 md:space-y-32">
        {story.map((s, i) => (
          <article key={s.accent} className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
            <div className={`relative mx-auto w-full max-w-[17rem] sm:max-w-sm ${i % 2 ? 'md:order-2' : ''}`}>
              <div
                aria-hidden
                className={`absolute -inset-4 rounded-[999px_999px_2rem_2rem] bg-gradient-to-br ${
                  i === 1 ? 'from-champagne to-blush' : i === 2 ? 'from-lilac to-ballet' : 'from-ballet to-lilac'
                } opacity-70 ${i % 2 ? 'rotate-[4deg]' : '-rotate-[4deg]'}`}
              />
              <div data-reveal="wipe" className="relative">
                <div className="group sheen arch aspect-[4/5] overflow-hidden shadow-[0_40px_70px_-35px_rgba(181,83,107,0.6)]">
                  <Photo name={s.photo} />
                </div>
              </div>
              <span className="glass absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-5 py-2 font-script text-2xl text-rose-deep">
                {s.note}
              </span>
            </div>
            <div className={i % 2 ? 'md:order-1' : ''}>
              <p data-reveal className="inline-flex items-center gap-3 text-[0.7rem] font-medium uppercase tracking-[0.28em] text-rose-deep">
                <span className="font-display text-base italic tracking-normal text-rose-glaze">0{i + 1}</span>
                <span className="h-px w-8 bg-rose-glaze" />
                {s.eyebrow}
              </p>
              <h2
                data-reveal
                style={{ ['--delay' as string]: '80ms' }}
                className="mt-3 font-display text-[2.6rem] font-light leading-[1.02] tracking-tight text-ink sm:text-6xl"
              >
                {s.title} <em className="font-normal text-rose-deep">{s.accent}.</em>
              </h2>
              <p
                data-reveal
                style={{ ['--delay' as string]: '160ms' }}
                className="mt-5 max-w-md text-base leading-relaxed text-ink-soft sm:text-lg"
              >
                {s.body}
              </p>
            </div>
          </article>
        ))}
      </Container>
    </section>
  )
}

function Numbers() {
  return (
    <section className="py-10">
      <Container>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {numbers.map((n, i) => (
            <div
              key={n.label}
              data-reveal
              style={{ ['--delay' as string]: `${i * 100}ms` }}
              className="group sheen rounded-[2rem] border border-white bg-gradient-to-br from-white to-blush/70 p-6 text-center shadow-[0_24px_50px_-32px_rgba(181,83,107,0.55)] sm:p-8"
            >
              <p className="bg-gradient-to-br from-rose-deep via-rose-glaze to-lilac-deep bg-clip-text font-display text-6xl font-light italic text-transparent sm:text-7xl">
                <CountUp to={n.value} />
                {n.suffix}
              </p>
              <p className="mt-2 text-sm text-ink-soft">{n.label}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

function Beliefs() {
  return (
    <section className="relative mt-16 overflow-hidden py-20 md:py-28">
      <div className="absolute inset-0 bg-gradient-to-br from-lilac via-[#efe6f5] to-blush" />
      <div className="blob right-[-4rem] top-0 h-80 w-80 bg-white/70" />
      <Container className="relative">
        <SectionHeading eyebrow="We believe in" title="The little things that make it" accent="bliss." />
        <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-4 sm:gap-x-12">
          {beliefs.map((b, i) => (
            <li key={b} data-reveal style={{ ['--delay' as string]: `${i * 90}ms` }}>
              <span className="group relative inline-block cursor-default font-display text-4xl font-light text-ink transition-colors duration-300 hover:italic hover:text-rose-deep sm:text-6xl">
                {b}
                <span className="absolute inset-x-0 -bottom-1 h-[3px] origin-left scale-x-0 rounded-full bg-gradient-to-r from-ballet to-rose-glaze transition-transform duration-500 group-hover:scale-x-100" />
              </span>
              {i < beliefs.length - 1 && (
                <Icon name="sparkle" filled className="ml-6 inline h-5 w-5 align-middle text-rose-glaze sm:ml-10" />
              )}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

function PhotoStrip() {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden} className="flex shrink-0 gap-5 pr-5">
      {photoStrip.map((p, i) => (
        <li
          key={p}
          className={`group sheen w-48 shrink-0 overflow-hidden shadow-[0_24px_50px_-30px_rgba(59,47,63,0.5)] sm:w-60 ${
            i % 3 === 0 ? 'arch aspect-[3/4]' : i % 3 === 1 ? 'aspect-square rounded-[2rem]' : 'aspect-[3/4] rounded-full'
          }`}
        >
          <Photo name={p} label={false} />
        </li>
      ))}
    </ul>
  )
  return (
    <section aria-label="Moments at Bliss" className="marquee overflow-hidden py-16 md:py-24">
      <div className="marquee-track items-center" style={{ animationDuration: '60s' }}>
        {row(false)}
        {row(true)}
      </div>
    </section>
  )
}

function Listen() {
  const { branding } = useBranding()
  return (
    <section className="py-10">
      <Container>
        <div
          data-reveal
          className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-ballet via-rose-glaze to-lilac-deep px-6 py-16 text-center sm:px-12 md:py-20"
        >
          <div className="blob left-[-4rem] top-[-4rem] h-72 w-72 bg-white/50" />
          <div className="blob bottom-[-5rem] right-[-3rem] h-80 w-80 bg-lilac" style={{ animationDelay: '-7s' }} />
          <div className="relative">
            <p className="font-script text-4xl text-white drop-shadow-sm">we always listen</p>
            <h2 className="mx-auto mt-2 max-w-2xl font-display text-4xl font-light leading-tight text-ink sm:text-6xl">
              We care about your <em className="font-normal">opinion.</em>
            </h2>
            <p className="mx-auto mt-4 max-w-md text-ink/80">
              Questions, ideas or a little love note? Reach out anytime and we will get back to you as
              soon as we can.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <ButtonA href={telHref(branding.phone)} variant="ink" className="px-8 text-base">
                <Icon name="phone" className="h-4 w-4" /> Call {branding.phone}
              </ButtonA>
              <ButtonA href={smsHref(branding.phone)} variant="secondary" className="px-8 text-base">
                <Icon name="chat" className="h-4 w-4" /> Text us
              </ButtonA>
              <ButtonA href={`mailto:${branding.email}`} variant="secondary" className="px-8 text-base">
                Email us
              </ButtonA>
              <ButtonLink to="/book" variant="secondary" className="px-8 text-base">
                <Icon name="calendar" className="h-4 w-4" /> Request a time
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default function About() {
  return (
    <>
      <Hero />
      <Story />
      <Numbers />
      <Beliefs />
      <Promises />
      <PhotoStrip />
      <LoveNotes />
      <Listen />
    </>
  )
}
