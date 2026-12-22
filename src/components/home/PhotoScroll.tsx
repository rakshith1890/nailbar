import { useEffect, useRef, useState } from 'react'
import { salonItems } from '../../data/gallery'
import { prefersReducedMotion } from '../../lib/motion'

/** After a swipe on a phone, wait this long before drifting again. */
const TOUCH_RESUME_MS = 2500
/** Two copies set how far visitors can scroll; the third hangs off the end to cover the slide. */
const COPIES = [0, 1, 2]

/**
 * Guests' nails from the salon's own gallery, gliding left to right (the reviews go the other way).
 * The glide is a CSS transform (.photo-drift), because moving the scroll position rounds to whole
 * pixels and looks shaky. The strip around it is a real scroller, so visitors can also swipe it or
 * use the arrow keys, and reduced motion leaves it still.
 */
export default function PhotoScroll() {
  const track = useRef<HTMLDivElement>(null)
  const row = useRef<HTMLDivElement>(null)
  const touchTimer = useRef<number | undefined>(undefined)
  const [paused, setPaused] = useState(false)

  // Moving the scroller by exactly one copy looks the same, so keep it clear of both ends.
  const recentre = () => {
    const el = track.current
    if (!el || !row.current || prefersReducedMotion()) return
    const loop = row.current.offsetWidth / 2
    const middle = (el.scrollWidth - el.clientWidth) / 2
    if (Math.abs(el.scrollLeft - middle) > loop / 2) {
      el.scrollLeft += el.scrollLeft < middle ? loop : -loop
    }
  }

  useEffect(() => {
    recentre()
    return () => window.clearTimeout(touchTimer.current)
  }, [])

  const pause = () => {
    window.clearTimeout(touchTimer.current)
    setPaused(true)
  }
  const resume = () => {
    recentre()
    setPaused(false)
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
      className="relative overflow-x-auto [scrollbar-width:none] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-rose-deep [&::-webkit-scrollbar]:hidden"
    >
      {/* clipped, so the sliding row never changes how far the strip can scroll */}
      <div className="w-max overflow-clip pb-16 pt-2">
        <div ref={row} className="photo-drift relative flex w-max" style={{ animationPlayState: paused ? 'paused' : 'running' }}>
          {COPIES.map((copy) => (
            <ul key={copy} aria-hidden={copy > 0} className={`flex shrink-0 ${copy === 2 ? 'absolute left-full top-0' : ''}`}>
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
        </div>
      </div>
    </section>
  )
}
