// About page copy, built only from the current Bliss "About Us" page, the real menu and real reviews,
// plus wording the owner supplied (the intro).
// Do not add years in business, owner names or awards until the owner supplies them.
import type { PhotoKey } from './photos'

export const aboutIntro =
  "Our spacious and inviting salon is thoughtfully designed for your comfort, whether you're enjoying a quiet moment of self-care, a mother-daughter outing or a special celebration with friends and family."

export const story: { eyebrow: string; title: string; accent: string; body: string; note: string; photo: PhotoKey }[] = [
  {
    eyebrow: 'Pretty nails',
    title: 'Made with',
    accent: 'heart',
    body: 'Years of experience, constant learning and a heart full of dedication. Our technicians make sure every manicure is gorgeous and exceptional, and they take their time until you love it.',
    note: 'every set, every time',
    photo: 'french',
  },
  {
    eyebrow: 'Healthy products',
    title: 'Gentle by',
    accent: 'nature',
    body: 'There is no room at Bliss for low-quality products with harsh chemicals. We use organic beauty products that are gentle on your skin and nails, down to fresh olive oil, cucumber and fresh-ground coffee in our organic pedicures.',
    note: 'organic & non-toxic',
    photo: 'organic',
  },
  {
    eyebrow: 'Tasty drinks',
    title: 'Your little',
    accent: 'escape',
    body: 'We do pretty nails and make luscious drinks. A cocktail, a glass of wine or a soft drink while you are pampered. Two drinks are on us, every visit.',
    note: 'cheers to you',
    photo: 'drinks',
  },
]

// Every number here comes from the real menu or the About page — nothing estimated.
export const numbers = [
  { value: 8, label: 'pedicures to choose from', suffix: '' },
  { value: 2, label: 'complimentary drinks per guest', suffix: '' },
  { value: 7, label: 'days a week, open for you', suffix: '' },
  { value: 4, label: 'promises, every single visit', suffix: '' },
]

// From the About page, the promises and our guests' reviews.
export const beliefs = ['Happy guests', 'Organic care', 'Clean tools', 'Taking our time', 'Constant learning', 'A little sparkle']

export const photoStrip: PhotoKey[] = ['hero-1', 'pedicure', 'chrome', 'salon', 'ombre', 'hero-2', 'marble', 'toes', 'manicure', 'dip']
