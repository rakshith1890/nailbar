import { useCallback, useEffect, useRef, useState } from 'react'
import { business, reviews } from '../../data/business'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import { ButtonA } from '../ui/Button'
import Icon from '../ui/Icon'

/** Auto-scroll speed in pixels per second: a slow, steady drift. */
const DRIFT_PX_PER_S = 35
/** Pause at the last review before gliding back to the first. */
const END_HOLD_MS = 2500
/** After a swipe on a phone, wait this long before drifting again. */
const TOUCH_RESUME_MS = 5000

export default function LoveNotes() {
  const [canScroll, setCanScroll] = useState({ prev: false, next: false })
  // Snap points fight a slow drift and would shift the cards when the drift pauses, so snapping is
  // only switched on while the visitor scrolls the reviews themselves (swipe, trackpad, keys).
  const [snapOn, setSnapOn] = useState(false)
  const snapRef = useRef(false)
  const setSnap = (on: boolean) => {
    if (snapRef.current === on) return
    snapRef.current = on
    setSnapOn(on)
  }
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

  // Arrows move to the next/previous card's edge, wherever the drift left off.
  const step = useCallback((dir: 1 | -1) => {
    const el = track.current
    if (!el || !el.children.length) return
    const cards = [...el.children] as HTMLElement[]
    const stops = cards.map((c) => c.offsetLeft - cards[0].offsetLeft)
    const max = el.scrollWidth - el.clientWidth
    const now = el.scrollLeft
    let target: number
    if (dir === 1) {
      const next = stops.find((x) => x > now + 2)
      target = next === undefined || now >= max - 2 ? 0 : Math.min(next, max)
    } else {
      const prev = [...stops].reverse().find((x) => x < now - 2)
      target = prev ?? 0
    }
    el.scrollTo({ left: target, behavior: 'smooth' })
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
        return
      }
      if (pos < 0) {
        setSnap(false)
        pos = el.scrollLeft
      }
      if (pos >= max - 1) {
        holdUntil = now + END_HOLD_MS
        window.setTimeout(() => {
          if (!paused.current) el.scrollTo({ left: 0, behavior: 'smooth' })
        }, END_HOLD_MS - 1200)
        return
      }
      pos = Math.min(max, pos + (DRIFT_PX_PER_S * dt) / 1000)
      el.scrollLeft = pos
      // Browsers round scroll positions to whole pixels, which makes a slow drift look shaky, so the
      // cards make up the missing fraction themselves.
      el.style.setProperty('--drift', `${(el.scrollLeft - pos).toFixed(3)}px`)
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
          onTouchStart={() => {
            pause()
            setSnap(true)
          }}
          onTouchEnd={resumeAfterTouch}
        >
          <div
            ref={track}
            role="region"
            aria-roledescription="carousel"
            aria-label="Guest reviews"
            tabIndex={0}
            onWheel={(e) => Math.abs(e.deltaX) > Math.abs(e.deltaY) && setSnap(true)}
            onKeyDown={() => setSnap(true)}
            className={`-mx-4 flex scroll-px-4 gap-6 overflow-x-auto px-4 pb-6 pt-8 [scrollbar-width:none] focus-visible:outline-none [&::-webkit-scrollbar]:hidden ${
              snapOn ? 'snap-x snap-mandatory' : ''
            }`}
          >
            {reviews.map((r, i) => (
              <figure
                key={i}
                className={`glass group relative flex w-[85%] translate-x-[var(--drift,0px)] shrink-0 snap-start flex-col rounded-[2rem] p-8 transition-shadow sm:w-[60%] sm:p-9 lg:w-[calc((100%-3rem)/3)] ${
                  r.url ? 'hover:bg-white/80 hover:shadow-[0_24px_50px_-24px_rgba(181,83,107,0.45)]' : ''
                }`}
              >
                {r.url && (
                  // The whole card opens this review on Google.
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Read this review on Google${r.name ? ` by ${r.name}` : ''}`}
                    className="absolute inset-0 z-10 rounded-[2rem] focus-visible:outline-2 focus-visible:outline-rose-deep"
                  />
                )}
                <Icon name="quote" filled className="absolute -top-5 left-8 h-12 w-12 text-rose-glaze" />
                <div className="flex items-center justify-between gap-3">
                  <div className="flex gap-0.5" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, k) => (
                      <Icon key={k} name="star" filled className="h-4 w-4 text-[#d9a84e]" />
                    ))}
                  </div>
                  {r.source === 'google' && (
                    <span className="flex items-center gap-1 text-[0.65rem] font-medium uppercase tracking-[0.2em] text-ink-soft transition-colors group-hover:text-rose-deep">
                      Google review {r.url && <Icon name="arrow" className="h-3 w-3" />}
                    </span>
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
