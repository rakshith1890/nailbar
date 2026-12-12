import { useCallback, useEffect, useRef, useState } from 'react'
import { business, reviews as siteReviews } from '../../data/business'
import { fetchFiveStarReviews, googleReviewsEnabled, type GoogleReview } from '../../lib/googleReviews'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import { ButtonA } from '../ui/Button'
import Icon from '../ui/Icon'

interface Note {
  key: string
  author: string
  authorUrl?: string
  authorPhoto?: string
  text: string
  meta: string
}

// The two real reviews from the salon's old site, shown until Google reviews load (or if they can't).
const fallback: Note[] = siteReviews.map((r) => ({ key: r.name, author: r.name, text: r.quote, meta: r.service }))

const fromGoogle = (list: GoogleReview[]): Note[] =>
  list.map((r, i) => ({
    key: `${r.author}-${i}`,
    author: r.author,
    authorUrl: r.authorUrl,
    authorPhoto: r.authorPhoto,
    text: r.text,
    meta: r.when,
  }))

const AUTO_MS = 6000

export default function LoveNotes() {
  const [notes, setNotes] = useState<Note[]>(fallback)
  const [fromG, setFromG] = useState(false)
  const [canScroll, setCanScroll] = useState({ prev: false, next: false })
  const track = useRef<HTMLDivElement>(null)
  const paused = useRef(false)

  useEffect(() => {
    if (!googleReviewsEnabled) return
    let live = true
    fetchFiveStarReviews().then((list) => {
      if (live && list.length) {
        setNotes(fromGoogle(list))
        setFromG(true)
      }
    })
    return () => {
      live = false
    }
  }, [])

  const updateArrows = useCallback(() => {
    const el = track.current
    if (!el) return
    setCanScroll({ prev: el.scrollLeft > 4, next: el.scrollLeft + el.clientWidth < el.scrollWidth - 4 })
  }, [])

  useEffect(() => {
    updateArrows()
    const el = track.current
    if (!el) return
    el.addEventListener('scroll', updateArrows, { passive: true })
    window.addEventListener('resize', updateArrows)
    return () => {
      el.removeEventListener('scroll', updateArrows)
      window.removeEventListener('resize', updateArrows)
    }
  }, [notes, updateArrows])

  const step = useCallback((dir: 1 | -1) => {
    const el = track.current
    const card = el?.firstElementChild as HTMLElement | null
    if (!el || !card) return
    const by = card.offsetWidth + parseFloat(getComputedStyle(el).columnGap || '0')
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4
    if (dir === 1 && atEnd) el.scrollTo({ left: 0, behavior: 'smooth' })
    else el.scrollBy({ left: dir * by, behavior: 'smooth' })
  }, [])

  // Gentle auto-advance; stops while the visitor hovers, focuses or touches it, and for reduced motion.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setInterval(() => {
      const el = track.current
      if (!paused.current && el && el.scrollWidth > el.clientWidth + 4) step(1)
    }, AUTO_MS)
    return () => window.clearInterval(id)
  }, [step])

  const pause = () => (paused.current = true)
  const resume = () => (paused.current = false)
  const overflow = canScroll.prev || canScroll.next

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

        <div
          className="relative mx-auto mt-14 max-w-6xl"
          onMouseEnter={pause}
          onMouseLeave={resume}
          onFocus={pause}
          onBlur={resume}
          onTouchStart={pause}
        >
          <div
            ref={track}
            role="region"
            aria-roledescription="carousel"
            aria-label={fromG ? '5-star Google reviews' : 'Guest reviews'}
            tabIndex={0}
            className="-mx-4 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-4 pb-6 pt-8 [scrollbar-width:none] focus-visible:outline-none [&::-webkit-scrollbar]:hidden"
          >
            {notes.map((n) => (
              <figure
                key={n.key}
                className="glass relative flex w-[85%] shrink-0 snap-start flex-col rounded-[2rem] p-8 sm:w-[60%] sm:p-9 lg:w-[calc((100%-3rem)/3)]"
              >
                <Icon name="quote" filled className="absolute -top-5 left-8 h-12 w-12 text-rose-glaze" />
                <div className="flex gap-0.5" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <Icon key={k} name="star" filled className="h-4 w-4 text-[#d9a84e]" />
                  ))}
                </div>
                <blockquote className="mt-4 line-clamp-7 flex-1 font-display text-lg font-light leading-snug text-ink sm:text-xl">
                  “{n.text}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  {n.authorPhoto ? (
                    <img
                      src={n.authorPhoto}
                      alt=""
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="h-11 w-11 rounded-full object-cover"
                    />
                  ) : (
                    <span className="btn-jelly flex h-11 w-11 items-center justify-center rounded-full font-display text-lg">
                      {n.author[0]}
                    </span>
                  )}
                  <span className="min-w-0">
                    {n.authorUrl ? (
                      <a
                        href={n.authorUrl}
                        target="_blank"
                        rel="noreferrer nofollow"
                        className="block truncate font-medium text-ink hover:text-rose-deep"
                      >
                        {n.author}
                      </a>
                    ) : (
                      <span className="block truncate font-medium text-ink">{n.author}</span>
                    )}
                    <span className="block text-xs uppercase tracking-[0.18em] text-ink-soft">{n.meta}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>

          {overflow && (
            <div className="mt-2 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => step(-1)}
                disabled={!canScroll.prev}
                aria-label="Previous review"
                className="glass flex h-11 w-11 items-center justify-center rounded-full text-ink transition-opacity hover:bg-white/90 disabled:opacity-40"
              >
                <Icon name="arrow" className="h-4 w-4 rotate-180" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next review"
                className="glass flex h-11 w-11 items-center justify-center rounded-full text-ink hover:bg-white/90"
              >
                <Icon name="arrow" className="h-4 w-4" />
              </button>
            </div>
          )}

          {fromG && (
            <p className="mt-4 text-center text-xs text-ink-soft">
              5-star reviews from{' '}
              <a href={business.googleReviewsUrl} target="_blank" rel="noreferrer" className="font-medium text-ink hover:text-rose-deep">
                Google
              </a>
            </p>
          )}
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-3">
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
