// Example photos, saved in src/images (see images.ts).
// Replace any `src` with the salon's own photo: save it in src/images and use image('name').
// Set `src: null` to show the soft glossy placeholder instead.

import { image } from './images'

export type Tone = 'ballet' | 'lilac' | 'champagne'

export type PhotoKey =
  | 'hero-1'
  | 'hero-2'
  | 'pedicure'
  | 'organic'
  | 'manicure'
  | 'enhancements'
  | 'dip'
  | 'facial'
  | 'lashes'
  | 'chrome'
  | 'ombre'
  | 'marble'
  | 'french'
  | 'toes'
  | 'salon'
  | 'drinks'

export const photos: Record<PhotoKey, { src: string | null; alt: string; tone: Tone }> = {
  'hero-1': { src: image('pink-manicure'), alt: 'Soft pink manicure on a pink background', tone: 'ballet' },
  'hero-2': { src: image('polish-wall'), alt: 'A wall of nail polish colours', tone: 'lilac' },
  pedicure: { src: image('pedicure-orchids'), alt: 'Spa pedicure with fresh flowers', tone: 'ballet' },
  organic: { src: image('pedicure-foot-bath'), alt: 'Pedicure in a warm foot bath', tone: 'champagne' },
  manicure: { src: image('glossy-pink-manicure'), alt: 'Glossy pink manicure', tone: 'ballet' },
  enhancements: { src: image('almond-nails-flower'), alt: 'Long almond nails holding a flower', tone: 'champagne' },
  dip: { src: image('nude-dip'), alt: 'Shimmering nude dip nails', tone: 'lilac' },
  facial: { src: image('service-facial'), alt: 'Face mask being brushed on during a facial', tone: 'champagne' },
  lashes: { src: image('lash-extensions'), alt: 'Eyelash extensions being applied', tone: 'lilac' },
  chrome: { src: image('chrome-nails'), alt: 'Metallic chrome nail art', tone: 'lilac' },
  ombre: { src: image('nude-pink-ombre'), alt: 'Soft ombre nails', tone: 'ballet' },
  marble: { src: image('marble-tips'), alt: 'White nails with marbled tips', tone: 'champagne' },
  french: { src: image('french-daisy'), alt: 'French manicure holding a small flower', tone: 'ballet' },
  toes: { src: image('painted-toenails'), alt: 'Freshly painted toenails', tone: 'lilac' },
  salon: { src: image('manicure-in-progress'), alt: 'A manicure in progress at the nail bar', tone: 'champagne' },
  drinks: { src: image('pink-cocktail'), alt: 'Pink cocktail with a strawberry', tone: 'ballet' },
}
