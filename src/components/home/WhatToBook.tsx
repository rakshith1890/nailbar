import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { serviceStrip } from '../../data/serviceStrip'
import { prefersReducedMotion } from '../../lib/motion'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import Icon from '../ui/Icon'

/** Auto-scroll speed in pixels per second. */
const DRIFT_PX_PER_S = 45
/** After a swipe on a phone, wait this long before drifting again. */
const TOUCH_RESUME_MS = 2500
/** The list is repeated so the loop never shows a gap, even on very wide screens. */
const COPIES = [0, 1, 2]

export default function WhatToBook() {
  const track = useRef<HTMLDivElement>(null)
  const paused = useRef(false)
  const touchTimer = useRef<number | undefined>(undefined)

  // Drifts right to left and steps back by exactly one copy of the list, which looks seamless.
  // It is a real scroller, so visitors can also swipe it, and reduced motion leaves it still.
  useEffect(() => {
    if (prefersReducedMotion()) return
    let frame = 0
    let last = 0
    let pos = -1
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick)
      const el = track.current
      const dt = last ? Math.min(now - last, 100) : 0
      last = now
      if (!el || paused.current) {
        pos = -1
        return
      }
      const [first, second] = [...el.children] as HTMLElement[]
      const loop = second.offsetLeft - first.offsetLeft
      if (pos < 0) pos = el.scrollLeft
      pos = (pos + (DRIFT_PX_PER_S * dt) / 1000) % loop
      el.scrollLeft = pos
    }
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(touchTimer.current)
    }
  }, [])

  const pause = () => {
    window.clearTimeout(touchTimer.current)
    paused.current = true
  }
  const resume = () => {
    paused.current = false
  }
  const resumeAfterTouch = () => {
    window.clearTimeout(touchTimer.current)
    touchTimer.current = window.setTimeout(resume, TOUCH_RESUME_MS)
  }

  return (
    <section className="overflow-hidden py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="What to book"
          title="Treat your"
          accent="hands, toes"
          after="& lashes."
          note="pick a photo to see its menu"
        />
      </Container>

      <div
        ref={track}
        data-reveal
        role="region"
        aria-label="Our services"
        onPointerEnter={(e) => e.pointerType === 'mouse' && pause()}
        onPointerLeave={(e) => e.pointerType === 'mouse' && resume()}
        onFocus={pause}
        onBlur={resume}
        onTouchStart={pause}
        onTouchEnd={resumeAfterTouch}
        onTouchCancel={resumeAfterTouch}
        className="relative mt-8 flex overflow-x-auto pb-10 pt-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {COPIES.map((copy) => (
          <ul key={copy} aria-hidden={copy > 0} className="flex shrink-0">
            {serviceStrip.map((s) => (
              <li key={s.id} className="pl-4 md:pl-6">
                <Link
                  to={`/services#${s.id}`}
                  tabIndex={copy > 0 ? -1 : undefined}
                  draggable={false}
                  className="group sheen relative block aspect-[4/5] w-60 overflow-hidden rounded-[2rem] bg-blush shadow-[0_24px_50px_-30px_rgba(59,47,63,0.5)] transition-transform duration-500 hover:-translate-y-1.5 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-rose-deep sm:w-72"
                >
                  <img
                    src={s.src}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    style={{ objectPosition: s.position }}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-[1.4rem] bg-white/90 px-5 py-3 backdrop-blur">
                    <span>
                      <span className="block font-display text-2xl leading-tight text-ink">{s.name}</span>
                      <span className="block text-xs text-rose-deep">{s.from}</span>
                    </span>
                    <Icon
                      name="arrow"
                      className="h-4 w-4 shrink-0 text-ink transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  )
}
