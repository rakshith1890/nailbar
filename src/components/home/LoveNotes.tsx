import { useCallback, useEffect, useRef, useState } from 'react'
import { business, reviews } from '../../data/business'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import { ButtonA } from '../ui/Button'
import Icon from '../ui/Icon'

/** Auto-scroll speed in pixels per second: a slow, steady drift. */
const DRIFT_PX_PER_S = 18
/** Pause at the last review before gliding back to the first. */
const END_HOLD_MS = 2500
/** After a swipe on a phone, wait this long before drifting again. */
const TOUCH_RESUME_MS = 5000

export default function LoveNotes() {
  const [canScroll, setCanScroll] = useState({ prev: false, next: false })
  // Snap points fight a slow drift, so snapping is only on while the visitor is in control.
  const [drifting, setDrifting] = useState(false)
  const track = useRef<HTMLDivElement>(null)
  const paused = useRef(false)
  const touchTimer = useRef<number | undefined>(undefined)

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
  }, [updateArrows])

  const step = useCallback((dir: 1 | -1) => {
    const el = track.current
    const card = el?.firstElementChild as HTMLElement | null
    if (!el || !card) return
    const by = card.offsetWidth + parseFloat(getComputedStyle(el).columnGap || '0')
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4
    if (dir === 1 && atEnd) el.scrollTo({ left: 0, behavior: 'smooth' })
    else el.scrollBy({ left: dir * by, behavior: 'smooth' })
  }, [])

  // Slow continuous drift; stops while the visitor hovers, focuses or touches it, and never runs
  // for reduced motion. At the end it rests, then glides back to the first review.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    let last = 0
    let pos = -1
    let holdUntil = 0
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick)
      const el = track.current
      const dt = last ? Math.min(now - last, 100) : 0
      last = now
      const max = el ? el.scrollWidth - el.clientWidth : 0
      if (!el || max <= 4 || paused.current || now < holdUntil) {
        pos = -1
        setDrifting(false)
        return
      }
      setDrifting(true)
      if (pos < 0) pos = el.scrollLeft
      if (pos >= max - 1) {
        holdUntil = now + END_HOLD_MS
        window.setTimeout(() => {
          if (!paused.current) el.scrollTo({ left: 0, behavior: 'smooth' })
        }, END_HOLD_MS - 1200)
        return
      }
      pos = Math.min(max, pos + (DRIFT_PX_PER_S * dt) / 1000)
      el.scrollLeft = pos
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [])

  const pause = () => {
    window.clearTimeout(touchTimer.current)
    paused.current = true
  }
  const resume = () => (paused.current = false)
  const resumeAfterTouch = () => {
    window.clearTimeout(touchTimer.current)
    touchTimer.current = window.setTimeout(resume, TOUCH_RESUME_MS)
  }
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
          onTouchEnd={resumeAfterTouch}
        >
          <div
            ref={track}
            role="region"
            aria-roledescription="carousel"
            aria-label="Guest reviews"
            tabIndex={0}
            className={`-mx-4 flex scroll-px-4 gap-6 overflow-x-auto px-4 pb-6 pt-8 [scrollbar-width:none] focus-visible:outline-none [&::-webkit-scrollbar]:hidden ${
              drifting ? '' : 'snap-x snap-mandatory scroll-smooth'
            }`}
          >
            {reviews.map((r, i) => (
              <figure
                key={i}
                className="glass relative flex w-[85%] shrink-0 snap-start flex-col rounded-[2rem] p-8 sm:w-[60%] sm:p-9 lg:w-[calc((100%-3rem)/3)]"
              >
                <Icon name="quote" filled className="absolute -top-5 left-8 h-12 w-12 text-rose-glaze" />
                <div className="flex items-center justify-between gap-3">
                  <div className="flex gap-0.5" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, k) => (
                      <Icon key={k} name="star" filled className="h-4 w-4 text-[#d9a84e]" />
                    ))}
                  </div>
                  {r.source === 'google' && (
                    <a
                      href={business.googleReviewsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[0.65rem] font-medium uppercase tracking-[0.2em] text-ink-soft hover:text-rose-deep"
                    >
                      Google review
                    </a>
                  )}
                </div>
                <blockquote className="mt-4 line-clamp-8 font-display text-lg font-light leading-snug text-ink sm:text-xl">
                  “{r.quote}”
                </blockquote>
                <figcaption className="mt-auto flex items-center gap-3 pt-6">
                  <span className="btn-jelly flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-display text-lg">
                    {r.name ? r.name[0] : <Icon name="star" filled className="h-4 w-4" />}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate font-medium text-ink">{r.name ?? 'Bliss guest'}</span>
                    <span className="block text-xs uppercase tracking-[0.18em] text-ink-soft">{r.service}</span>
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
