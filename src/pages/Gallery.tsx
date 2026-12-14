import { useCallback, useMemo, useState } from 'react'
import { useBranding } from '../context/BrandingContext'
import { telHref } from '../data/business'
import { galleryItems, styles } from '../data/gallery'
import AnimatedHeadline from '../components/motion/AnimatedHeadline'
import GalleryTile from '../components/gallery/GalleryTile'
import Lightbox from '../components/gallery/Lightbox'
import CtaBanner from '../components/home/CtaBanner'
import Container from '../components/ui/Container'
import { ButtonA } from '../components/ui/Button'
import Icon from '../components/ui/Icon'

export default function Gallery() {
  const { branding } = useBranding()
  const [filter, setFilter] = useState('all')
  const [open, setOpen] = useState<number | null>(null)

  const shown = useMemo(
    () => (filter === 'all' ? galleryItems : galleryItems.filter((g) => g.style === filter)),
    [filter],
  )
  const counts = useMemo(() => {
    const c: Record<string, number> = {}
    for (const g of galleryItems) c[g.style] = (c[g.style] ?? 0) + 1
    return c
  }, [])
  const close = useCallback(() => setOpen(null), [])

  const active = styles.find((s) => s.id === filter)

  return (
    <>
      <section className="relative -mt-16 overflow-hidden pb-10 pt-28 text-center md:-mt-20 md:pb-14 md:pt-40">
        <div className="absolute inset-0 bg-gradient-to-b from-blush/80 via-porcelain to-porcelain" />
        <div className="blob -left-20 top-0 h-80 w-80 bg-ballet" />
        <div className="blob right-[-6rem] top-10 h-96 w-96 bg-lilac" style={{ animationDelay: '-6s' }} />
        <Container className="relative">
          <p className="word-rise text-[0.7rem] font-medium uppercase tracking-[0.3em] text-rose-deep">Gallery</p>
          <AnimatedHeadline
            text="Find your next"
            accents={['look', 'shade', 'set', 'obsession']}
            className="mx-auto mt-5 max-w-3xl font-display text-[3rem] font-light leading-[1] tracking-tight text-ink sm:text-7xl"
          />
          <p className="word-rise mx-auto mt-6 max-w-lg text-lg leading-relaxed text-ink-soft" style={{ ['--i' as string]: 5 }}>
            Tap a style to see the menu price, then call us to book the look. Show us a screenshot and
            we&rsquo;ll match it.
          </p>
        </Container>
      </section>

      {/* style filters */}
      <div className="sticky top-16 z-30 md:top-20">
        <div className="glass mx-4 max-w-6xl rounded-full sm:mx-8 lg:mx-auto">
          <div
            role="tablist"
            aria-label="Filter by style"
            className="flex gap-1 overflow-x-auto p-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {[{ id: 'all', label: 'All looks' }, ...styles].map((s) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={filter === s.id}
                onClick={() => setFilter(s.id)}
                className={`flex min-h-11 shrink-0 items-center gap-2 rounded-full px-4 text-sm transition-colors duration-300 ${
                  filter === s.id ? 'btn-jelly font-medium' : 'text-ink-soft hover:bg-white/70 hover:text-ink'
                }`}
              >
                {s.label}
                <span className={`text-[0.7rem] ${filter === s.id ? 'text-ink/70' : 'text-ink-soft/70'}`}>
                  {s.id === 'all' ? galleryItems.length : counts[s.id]}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <section className="py-10 md:py-14">
        <Container>
          <div className="mb-8 flex min-h-12 flex-wrap items-center justify-between gap-3">
            <p className="font-display text-2xl text-ink sm:text-3xl">
              {active ? (
                <>
                  <em className="text-rose-deep">{active.label}</em>
                  <span className="ml-3 align-middle text-sm text-ink-soft">
                    {active.menuLabel} · {active.price}
                  </span>
                </>
              ) : (
                <>
                  Every look, <em className="text-rose-deep">one tap away</em>
                </>
              )}
            </p>
            <p className="text-xs uppercase tracking-[0.22em] text-ink-soft">Our own work first · plus looks to inspire you</p>
          </div>

          <ul key={filter} className="columns-2 gap-4 sm:gap-5 lg:columns-3 xl:columns-4">
            {shown.map((item, i) => (
              <GalleryTile key={item.id} item={item} index={i} onOpen={() => setOpen(i)} />
            ))}
          </ul>

          <div className="mt-14 flex flex-col items-center gap-4 text-center">
            <p className="font-script text-4xl text-rose-deep">saw something you love?</p>
            <ButtonA href={telHref(branding.phone)} className="px-8 text-base">
              <Icon name="phone" className="h-4 w-4" /> Call {branding.phone} to book it
            </ButtonA>
          </div>
        </Container>
      </section>

      <CtaBanner />

      {open !== null && <Lightbox items={shown} index={open} onClose={close} onMove={setOpen} />}
    </>
  )
}
