import { plus } from '../../lib/price'
import { galleryTeaser } from '../../data/highlights'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import { ButtonLink } from '../ui/Button'
import Photo from '../ui/Photo'

const shapes = ['arch', 'rounded-[2rem]', 'rounded-full', 'rounded-[2rem]', 'arch', 'rounded-[2rem]']
const offsets = ['', 'md:translate-y-14', '', '', 'md:translate-y-14', '']

export default function GalleryPeek() {
  return (
    <section className="bg-gradient-to-b from-porcelain to-shell py-20 md:py-28">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Fresh sets" title="Made at" accent="Bliss." note="each look with its menu price" />
          <ButtonLink to="/gallery" variant="ghost">
            Open the gallery
          </ButtonLink>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 md:mb-14 md:grid-cols-3 md:gap-6">
          {galleryTeaser.map((g, i) => (
            <figure
              key={g.label}
              data-reveal="wipe"
              style={{ ['--delay' as string]: `${(i % 3) * 120}ms` }}
              className={`group relative ${offsets[i]}`}
            >
              <div
                className={`sheen aspect-square overflow-hidden shadow-[0_30px_60px_-35px_rgba(59,47,63,0.5)] transition-transform duration-500 group-hover:-translate-y-1.5 ${shapes[i]}`}
              >
                <Photo name={g.photo} label={false} />
              </div>
              <figcaption className="glass absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm">
                <span className="font-display italic text-ink">{g.label}</span>
                <span className="text-xs text-rose-deep">{plus(g.price)}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  )
}
