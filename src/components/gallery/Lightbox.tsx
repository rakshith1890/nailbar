import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useBranding } from '../../context/BrandingContext'
import { telHref } from '../../data/business'
import { gallerySrc, styleById, type GalleryItem } from '../../data/gallery'
import { ButtonA } from '../ui/Button'
import Icon from '../ui/Icon'

export default function Lightbox({
  items,
  index,
  onClose,
  onMove,
}: {
  items: GalleryItem[]
  index: number
  onClose: () => void
  onMove: (next: number) => void
}) {
  const { branding } = useBranding()
  const item = items[index]
  const style = styleById[item.style]
  const closeBtn = useRef<HTMLButtonElement>(null)
  const touchX = useRef<number | null>(null)
  const prev = () => onMove((index - 1 + items.length) % items.length)
  const next = () => onMove((index + 1) % items.length)

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null
    closeBtn.current?.focus()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
      opener?.focus()
    }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onMove((index - 1 + items.length) % items.length)
      if (e.key === 'ArrowRight') onMove((index + 1) % items.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index, items.length, onClose, onMove])

  // preload neighbours so arrows feel instant
  useEffect(() => {
    for (const n of [index - 1, index + 1]) {
      const it = items[(n + items.length) % items.length]
      const img = new Image()
      img.src = gallerySrc(it, 1.4)
    }
  }, [index, items])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${style.label} photo ${index + 1} of ${items.length}`}
      className="lightbox-in fixed inset-0 z-[80] flex flex-col bg-ink/80 backdrop-blur-xl"
      onClick={onClose}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return
        const dx = e.changedTouches[0].clientX - touchX.current
        if (Math.abs(dx) > 50) (dx > 0 ? prev : next)()
        touchX.current = null
      }}
    >
      <div className="flex items-center justify-between px-4 py-4 text-porcelain sm:px-8">
        <span className="text-xs uppercase tracking-[0.28em] text-porcelain/80">
          {index + 1} / {items.length}
        </span>
        <button
          ref={closeBtn}
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-porcelain transition-colors hover:bg-white/30"
        >
          <Icon name="close" className="h-5 w-5" />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20">
        <img
          key={item.id}
          src={gallerySrc(item, 1.4)}
          alt={item.alt}
          onClick={(e) => e.stopPropagation()}
          className="lightbox-img max-h-full max-w-full rounded-[1.5rem] object-contain shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)]"
        />
        <button
          type="button"
          aria-label="Previous photo"
          onClick={(e) => {
            e.stopPropagation()
            prev()
          }}
          className="absolute left-2 top-1/2 hidden h-12 w-12 -translate-y-1/2 rotate-180 items-center justify-center rounded-full bg-white/15 text-porcelain transition-colors hover:bg-white/30 sm:left-6 sm:flex"
        >
          <Icon name="arrow" className="h-5 w-5" />
        </button>
        <button
          type="button"
          aria-label="Next photo"
          onClick={(e) => {
            e.stopPropagation()
            next()
          }}
          className="absolute right-2 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-porcelain transition-colors hover:bg-white/30 sm:right-6 sm:flex"
        >
          <Icon name="arrow" className="h-5 w-5" />
        </button>
      </div>

      <div className="px-4 pb-6 pt-4 sm:px-8" onClick={(e) => e.stopPropagation()}>
        <div className="glass mx-auto flex max-w-2xl flex-wrap items-center justify-between gap-4 rounded-[1.75rem] p-4 sm:p-5">
          <div>
            <p className="font-display text-2xl italic text-ink">{style.label}</p>
            <p className="text-sm text-ink-soft">
              {style.menuLabel} · <span className="font-medium text-rose-deep">{style.price}</span>
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              to="/services"
              className="inline-flex min-h-11 items-center rounded-full border border-ink/20 px-4 text-sm text-ink hover:bg-white/60"
            >
              See menu
            </Link>
            <ButtonA href={telHref(branding.phone)} className="px-5">
              <Icon name="phone" className="h-4 w-4" /> Book this look
            </ButtonA>
          </div>
        </div>
        <p className="mt-3 text-center text-xs text-porcelain/70 sm:hidden">Swipe for more</p>
      </div>
    </div>
  )
}
