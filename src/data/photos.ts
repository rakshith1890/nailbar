// Example photos from Unsplash (free to use under the Unsplash License, hotlinked from their CDN).
// Replace any `src` with the salon's own photo (put it in /public/photos and use '/photos/name.jpg').
// Set `src: null` to show the soft glossy placeholder instead.

export type Tone = 'ballet' | 'lilac' | 'champagne'

export type PhotoKey =
  | 'hero-1'
  | 'hero-2'
  | 'pedicure'
  | 'organic'
  | 'manicure'
  | 'enhancements'
  | 'dip'
  | 'lashes'
  | 'chrome'
  | 'ombre'
  | 'marble'
  | 'french'
  | 'toes'
  | 'salon'
  | 'drinks'

const u = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1000&q=75`

export const photos: Record<PhotoKey, { src: string | null; alt: string; tone: Tone }> = {
  'hero-1': { src: u('photo-1604902396830-aca29e19b067'), alt: 'Soft pink manicure on a pink background', tone: 'ballet' },
  'hero-2': { src: u('photo-1619607146034-5a05296c8f9a'), alt: 'A wall of nail polish colours', tone: 'lilac' },
  pedicure: { src: u('photo-1519415510236-718bdfcd89c8'), alt: 'Spa pedicure with fresh flowers', tone: 'ballet' },
  organic: { src: u('photo-1519419451778-14599a49ec41'), alt: 'Pedicure in a warm foot bath', tone: 'champagne' },
  manicure: { src: u('photo-1612887390768-fb02affea7a6'), alt: 'Glossy pink manicure', tone: 'ballet' },
  enhancements: { src: u('photo-1736434518489-0eb84070017f'), alt: 'Long almond nails holding a flower', tone: 'champagne' },
  dip: { src: u('photo-1684609365994-a144ee021c88'), alt: 'Shimmering nude dip nails', tone: 'lilac' },
  lashes: { src: u('photo-1589710751893-f9a6770ad71b'), alt: 'Eyelash extensions being applied', tone: 'lilac' },
  chrome: { src: u('photo-1777287216954-2b4b22bb6bf2'), alt: 'Metallic chrome nail art', tone: 'lilac' },
  ombre: { src: u('photo-1610992015732-2449b76344bc'), alt: 'Soft ombre nails', tone: 'ballet' },
  marble: { src: u('photo-1772322586785-3a34772cbc61'), alt: 'White nails with marbled tips', tone: 'champagne' },
  french: { src: u('photo-1762373349045-c2decd4ec3f3'), alt: 'French manicure holding a small flower', tone: 'ballet' },
  toes: { src: u('photo-1664643411326-6c589531be3c'), alt: 'Freshly painted toenails', tone: 'lilac' },
  salon: { src: u('photo-1632345031435-8727f6897d53'), alt: 'A manicure in progress at the nail bar', tone: 'champagne' },
  drinks: { src: u('photo-1588134034989-cc5525cec241'), alt: 'Pink cocktail with a strawberry', tone: 'ballet' },
}
