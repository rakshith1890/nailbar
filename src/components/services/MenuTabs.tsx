import { useEffect, useRef, useState } from 'react'
import type { MenuCategory } from '../../data/menu'

/** Sticky jump tabs that follow the section you are reading. */
export default function MenuTabs({ categories }: { categories: MenuCategory[] }) {
  const [active, setActive] = useState(categories[0]?.id)
  const bar = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    categories.forEach((c) => {
      const el = document.getElementById(c.id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [categories])

  // keep the active tab visible inside the horizontally scrolling bar
  useEffect(() => {
    const wrap = bar.current
    const tab = wrap?.querySelector<HTMLElement>(`[data-tab="${active}"]`)
    if (!wrap || !tab) return
    const left = tab.offsetLeft - wrap.clientWidth / 2 + tab.clientWidth / 2
    wrap.scrollTo({ left, behavior: 'smooth' })
  }, [active])

  return (
    // A solid full-width strip, so the page never shows through or around the tabs while scrolling.
    <div className="sticky top-16 z-30 bg-porcelain py-2 shadow-[0_12px_24px_-20px_rgba(59,47,63,0.35)] md:top-20">
      <div className="mx-4 max-w-6xl rounded-full border border-white bg-white shadow-[0_10px_30px_-18px_rgba(59,47,63,0.3)] sm:mx-8 lg:mx-auto">
        <nav
          ref={bar}
          aria-label="Menu sections"
          className="flex gap-1 overflow-x-auto p-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {categories.map((c) => (
            <a
              key={c.id}
              href={`#${c.id}`}
              data-tab={c.id}
              aria-current={active === c.id ? 'true' : undefined}
              className={`flex min-h-11 shrink-0 items-center rounded-full px-4 text-sm transition-colors duration-300 ${
                active === c.id ? 'btn-jelly font-medium' : 'text-ink-soft hover:bg-white/70 hover:text-ink'
              }`}
            >
              {c.tab}
            </a>
          ))}
        </nav>
      </div>
    </div>
  )
}
