import { Link } from 'react-router-dom'
import { galleryItems } from '../../data/gallery'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'

export default function GalleryTeaser() {
  const items = galleryItems.slice(0, 6)

  return (
    <section className="bg-ivory-dark py-20">
      <Container>
        <div className="flex flex-col gap-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Gallery" title="Recent work from our chairs." />
            <Link to="/gallery" className="text-sm font-semibold text-rose hover:underline">
              View full gallery &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {items.map((item) => (
              <div key={item.id} className="aspect-square overflow-hidden rounded-xl">
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
