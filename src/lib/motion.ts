import { useEffect, useRef, useState } from 'react'

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/** Watches every [data-reveal] element on the page and adds `.is-in` when it scrolls into view. */
export function useScrollReveal(routeKey: string) {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    )
    const scan = () =>
      document.querySelectorAll('[data-reveal]:not(.is-in)').forEach((el) => io.observe(el))
    scan()
    const mo = new MutationObserver(scan)
    mo.observe(document.body, { childList: true, subtree: true })
    return () => {
      io.disconnect()
      mo.disconnect()
    }
  }, [routeKey])
}

/** Moves an element vertically at `speed` × scroll distance (decor only). */
export function useParallax<T extends HTMLElement>(speed = 0.15) {
  const ref = useRef<T>(null)
  useEffect(() => {
    if (prefersReducedMotion()) return
    let frame = 0
    const update = () => {
      frame = 0
      const el = ref.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const offset = (rect.top + rect.height / 2 - window.innerHeight / 2) * -speed
      el.style.translate = `0 ${offset.toFixed(1)}px`
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [speed])
  return ref
}

/** Cycles through `items` every `ms` milliseconds (stays on the first item with reduced motion). */
export function useRotating<T>(items: T[], ms = 2400) {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    if (prefersReducedMotion() || items.length < 2) return
    const id = window.setInterval(() => setIndex((i) => (i + 1) % items.length), ms)
    return () => window.clearInterval(id)
  }, [items.length, ms])
  return { item: items[index], index }
}

/** Gentle 3D tilt that follows the pointer — desktop (fine pointer) only. */
export function useTilt<T extends HTMLElement>(max = 6) {
  const ref = useRef<T>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion() || !window.matchMedia('(pointer: fine)').matches) return
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width - 0.5
      const y = (e.clientY - r.top) / r.height - 0.5
      el.style.transform = `perspective(900px) rotateX(${(-y * max).toFixed(2)}deg) rotateY(${(x * max).toFixed(2)}deg)`
    }
    const leave = () => {
      el.style.transform = ''
    }
    el.style.transition = 'transform 0.35s ease-out'
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => {
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
    }
  }, [max])
  return ref
}
