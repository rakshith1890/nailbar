// Home-page picks from the real menu (docs/design-research.md §5). Prices are the owner's.
import type { PhotoKey } from './photos'

export const signatures: {
  eyebrow: string
  title: string
  accent: string
  rest: string
  price: string
  body: string
  chips: string[]
  photo: PhotoKey
}[] = [
  {
    eyebrow: 'Pedicure · 40 min',
    title: 'Signature',
    accent: 'Aroma',
    rest: 'Pedicure',
    price: '$47',
    body: 'An exfoliating scrub in the scent you choose, a mask wrapped in a hot towel, paraffin and a hot stone massage.',
    chips: ['Pomegranate', 'Lemongrass & Ginger', 'Chanel No. 5', 'Gardenia'],
    photo: 'pedicure',
  },
  {
    eyebrow: 'Pedicure · 50 min',
    title: 'The',
    accent: 'Organic',
    rest: 'Pedicure',
    price: '$57',
    body: 'All-organic, non-toxic and made fresh with olive oil, cucumber and fresh-ground coffee. Pick your set.',
    chips: ['Olive Sensation', 'Chocolate', 'Lemon Quench', 'Cucumber Fresh', 'Coco Colada'],
    photo: 'organic',
  },
  {
    eyebrow: 'Dipping powder',
    title: 'Ombre &',
    accent: 'marble',
    rest: 'dip',
    price: '$55+',
    body: 'Soft fades and swirled-stone looks in long-lasting dip. Classic dip from $40, dip French $50.',
    chips: ['Ombre $55+', 'Marble $55+', 'French $50', 'Chrome add-on $15'],
    photo: 'dip',
  },
]

export const galleryTeaser: { label: string; price: string; photo: PhotoKey }[] = [
  { label: 'Chrome', price: '+$15', photo: 'chrome' },
  { label: 'Ombre', price: '$55+', photo: 'ombre' },
  { label: 'Marble', price: '$55+', photo: 'marble' },
  { label: 'French gel', price: '$45', photo: 'french' },
  { label: 'Pedicure', price: '$35', photo: 'toes' },
  { label: 'The salon', price: 'Kaufman', photo: 'salon' },
]
