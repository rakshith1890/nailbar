import { Link } from 'react-router-dom'
import { homeServices, waxingPhotoCredit } from '../../data/homeServices'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'

/** One photo per service; each opens that service's section of the menu. */
export default function WhatToBook() {
  return (
    <section className="py-20 md:py-28">
      <Container>
        <SectionHeading eyebrow="Our services" title="Treat your" accent="hands, toes" after="& lashes." />
        <ul className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
          {homeServices.map((s, i) => (
            <li key={s.name} data-reveal style={{ ['--delay' as string]: `${(i % 3) * 110}ms` }}>
              <Link
                to={s.to}
                className="group sheen relative block aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-blush shadow-[0_24px_50px_-30px_rgba(59,47,63,0.5)] transition-transform duration-500 hover:-translate-y-1.5 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-rose-deep md:rounded-[2rem]"
              >
                <img
                  src={s.src}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-x-0 bottom-0 bg-white/85 py-3 text-center font-display text-base text-ink sm:text-xl backdrop-blur md:py-4 md:text-2xl">
                  {s.name}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-center text-xs text-ink-soft">
          Waxing photo by{' '}
          <a href={waxingPhotoCredit.source} target="_blank" rel="noreferrer" className="underline hover:text-rose-deep">
            {waxingPhotoCredit.author}
          </a>
          , cropped and recolored,{' '}
          <a href={waxingPhotoCredit.license} target="_blank" rel="noreferrer" className="underline hover:text-rose-deep">
            CC BY 2.0
          </a>
        </p>
      </Container>
    </section>
  )
}
