// Home-page picks from the real menu (docs/design-research.md §5). Prices are the owner's.
import type { PhotoKey } from './photos'

export const galleryTeaser: { label: string; price: string; photo: PhotoKey }[] = [
  { label: 'Chrome', price: '+$15', photo: 'chrome' },
  { label: 'Ombre', price: '$55+', photo: 'ombre' },
  { label: 'Marble', price: '$55+', photo: 'marble' },
  { label: 'French gel', price: '$45', photo: 'french' },
  { label: 'Pedicure', price: '$35', photo: 'toes' },
  { label: 'The salon', price: 'Kaufman', photo: 'salon' },
]
