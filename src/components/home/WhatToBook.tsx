import { Link } from 'react-router-dom'
import { whatToBook } from '../../data/highlights'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import Icon from '../ui/Icon'

const toneCard = {
  ballet: 'from-white to-blush',
  lilac: 'from-white to-lilac',
  champagne: 'from-white to-[#f6ead6]',
} as const

export default function WhatToBook() {
  return (
    <section className="py-20 md:py-28">
      <Container>
        <SectionHeading eyebrow="What to book" title="Treat your" accent="hands, toes" after="& lashes." />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {whatToBook.map((c, i) => (
            <Link
              key={c.title}
              to="/services"
              data-reveal
              style={{ ['--delay' as string]: `${i * 120}ms` }}
              className={`group sheen relative flex min-h-72 flex-col justify-between overflow-hidden rounded-[2rem] border border-white bg-gradient-to-b p-7 shadow-[0_24px_50px_-30px_rgba(59,47,63,0.35)] transition-transform duration-500 hover:-translate-y-1.5 ${toneCard[c.tone]}`}
            >
              <div className="flex items-start justify-between">
                <span className="font-display text-6xl font-light italic text-rose-glaze/70">0{i + 1}</span>
                <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-medium text-ink">{c.from}</span>
              </div>
              <div>
                <h3 className="font-display text-3xl font-normal text-ink">{c.title}</h3>
                <p className="font-script text-2xl text-rose-deep">{c.note}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{c.body}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-[0.7rem] font-medium uppercase tracking-[0.22em] text-ink">
                  See the menu
                  <Icon name="arrow" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  )
}
