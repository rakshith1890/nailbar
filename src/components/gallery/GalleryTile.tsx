import { useState } from 'react'
import { gallerySrc, styleById, type GalleryItem } from '../../data/gallery'
import { useImageFx } from '../../lib/imageFx'
import Icon from '../ui/Icon'

const shapeClass = {
  tall: 'aspect-[4/5.3]',
  square: 'aspect-square',
  wide: 'aspect-[10/7]',
}

export default function GalleryTile({
  item,
  index,
  onOpen,
}: {
  item: GalleryItem
  index: number
  onOpen: () => void
}) {
  const frame = useImageFx()
  const [loaded, setLoaded] = useState(false)
  const style = styleById[item.style]

  return (
    <li
      className="gallery-in mb-4 break-inside-avoid sm:mb-5"
      style={{ ['--i' as string]: index % 12 }}
    >
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Open photo: ${item.alt}. ${style.label}, ${style.price}`}
        className="group relative block w-full overflow-hidden rounded-[1.75rem] text-left shadow-[0_24px_50px_-32px_rgba(59,47,63,0.55)] transition-transform duration-500 hover:-translate-y-1"
      >
        <div ref={frame} className={`photo-fx sheen relative ${shapeClass[item.shape]} ${loaded ? '' : 'animate-pulse'} bg-gradient-to-br from-blush to-lilac`}>
          <img
            src={gallerySrc(item, 0.6)}
            alt={item.alt}
            loading={index < 6 ? 'eager' : 'lazy'}
            decoding="async"
            onLoad={() => setLoaded(true)}
            className={`transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`}
          />
          <span aria-hidden className="photo-fx-glare" />
        </div>

        {/* caption: always on phones, slides up on hover on desktop */}
        <span className="absolute inset-x-2 bottom-2 flex items-center justify-between gap-1.5 rounded-full bg-white/75 px-3 py-1.5 sm:inset-x-3 sm:bottom-3 sm:px-4 sm:py-2 backdrop-blur-md transition-all duration-500 md:translate-y-3 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-visible:translate-y-0 md:group-focus-visible:opacity-100">
          <span className="truncate font-display text-sm italic text-ink sm:text-base">{style.label}</span>
          <span className="shrink-0 text-[11px] font-medium text-rose-deep sm:text-xs">{style.price}</span>
        </span>
        <span className="absolute right-3 top-3 flex h-10 w-10 scale-75 items-center justify-center rounded-full bg-white/80 text-ink opacity-0 backdrop-blur transition-all duration-500 group-hover:scale-100 group-hover:opacity-100">
          <Icon name="sparkle" className="h-4 w-4" />
        </span>
      </button>
    </li>
  )
}
