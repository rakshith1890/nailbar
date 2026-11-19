import { useState } from 'react'
import { galleryItems } from '../data/gallery'
import Container from '../components/ui/Container'
import SectionHeading from '../components/ui/SectionHeading'

export default function Gallery() {
  const [active, setActive] = useState<string | null>(null)
  const activeItem = galleryItems.find((i) => i.id === active)

  return (
    <Container className="py-16">
      <SectionHeading
        eyebrow="Gallery"
        title="Work from our chairs"
        description="A look at recent manicures, pedicures, and nail art from our clients. Tap any photo to zoom in."
      />

      <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {galleryItems.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActive(item.id)}
            className="group relative aspect-square overflow-hidden rounded-xl"
          >
            <img
              src={item.src}
              alt={item.alt}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <span className="absolute bottom-2 left-2 rounded-full bg-ivory/90 px-2 py-0.5 text-xs font-medium text-charcoal opacity-0 transition-opacity group-hover:opacity-100">
              {item.category}
            </span>
          </button>
        ))}
      </div>

      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/80 p-4"
          onClick={() => setActive(null)}
        >
          <img
            src={activeItem.src.replace('w=800', 'w=1600')}
            alt={activeItem.alt}
            className="max-h-[85vh] max-w-full rounded-xl object-contain"
          />
        </div>
      )}
    </Container>
  )
}
