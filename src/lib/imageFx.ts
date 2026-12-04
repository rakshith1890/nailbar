import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from './motion'

/**
 * Image effects:
 *  - scroll: the photo drifts inside its frame as the page moves (parallax) and eases from a
 *    slight zoom to its resting size;
 *  - pointer (desktop): the photo pans toward the cursor and a soft glossy light follows it.
 * Everything is off with prefers-reduced-motion.
 */
export function useImageFx() {
  const frame = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = frame.current
    if (!el || prefersReducedMotion()) return
    let raf = 0
    let visible = false

    const update = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      // -1 when the frame enters at the bottom, +1 when it leaves at the top
      const p = Math.max(-1, Math.min(1, (vh / 2 - (r.top + r.height / 2)) / (vh / 2 + r.height / 2)))
      el.style.setProperty('--py', `${(p * 7).toFixed(2)}%`)
      el.style.setProperty('--zoom', (1.16 - (1 - Math.abs(p)) * 0.06).toFixed(3))
    }
    const onScroll = () => {
      if (visible && !raf) raf = requestAnimationFrame(update)
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible) update()
    })
    io.observe(el)
    window.addEventListener('scroll', onScroll, { passive: true })

    const fine = window.matchMedia('(pointer: fine)').matches
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width
      const y = (e.clientY - r.top) / r.height
      el.style.setProperty('--mx', (x - 0.5).toFixed(3))
      el.style.setProperty('--my', (y - 0.5).toFixed(3))
      el.style.setProperty('--gx', `${(x * 100).toFixed(1)}%`)
      el.style.setProperty('--gy', `${(y * 100).toFixed(1)}%`)
    }
    const leave = () => {
      el.style.setProperty('--mx', '0')
      el.style.setProperty('--my', '0')
    }
    if (fine) {
      el.addEventListener('pointermove', move)
      el.addEventListener('pointerleave', leave)
    }
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
    }
  }, [])
  return frame
}
