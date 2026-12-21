import { useEffect, useRef } from 'react'
import { salonItems } from '../../data/gallery'
import { prefersReducedMotion } from '../../lib/motion'

/** Auto-scroll speed in pixels per second. */
const DRIFT_PX_PER_S = 45
/** After a swipe on a phone, wait this long before drifting again. */
const TOUCH_RESUME_MS = 2500
/** The photos are shown twice so the loop never shows a gap. */
const COPIES = [0, 1]

/** Guests' nails from the salon's own gallery, scrolling in a continuous loop. */
export default function PhotoScroll() {
  const track = useRef<HTMLDivElement>(null)
  const paused = useRef(false)
  const touchTimer = useRef<number | undefined>(undefined)

  // Drifts left to right (the reviews go the other way) and jumps ahead by exactly one copy of the
  // photos when it reaches the start, which looks seamless. It is a real scroller, so visitors can
  // also swipe it or use the arrow keys, and reduced motion leaves it still.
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
      pos = (pos - (DRIFT_PX_PER_S * dt) / 1000 + loop) % loop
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
    <section
      ref={track}
      aria-label="Nails done at Bliss"
      tabIndex={0}
      onPointerEnter={(e) => e.pointerType === 'mouse' && pause()}
      onPointerLeave={(e) => e.pointerType === 'mouse' && resume()}
      onFocus={pause}
      onBlur={resume}
      onTouchStart={pause}
      onTouchEnd={resumeAfterTouch}
      onTouchCancel={resumeAfterTouch}
      className="relative flex overflow-x-auto pb-16 pt-2 [scrollbar-width:none] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-rose-deep [&::-webkit-scrollbar]:hidden"
    >
      {COPIES.map((copy) => (
        <ul key={copy} aria-hidden={copy > 0} className="flex shrink-0">
          {salonItems.map((photo) => (
            <li key={photo.id} className="pl-4 md:pl-6">
              <div className="aspect-[4/5] w-60 overflow-hidden rounded-[2rem] bg-blush shadow-[0_24px_50px_-30px_rgba(59,47,63,0.5)] sm:w-72">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  // square photos lose their sides here; keep the right, where the salon's logo sits
                  className={`h-full w-full object-cover ${photo.shape === 'square' ? 'object-right' : ''}`}
                />
              </div>
            </li>
          ))}
        </ul>
      ))}
    </section>
  )
}
