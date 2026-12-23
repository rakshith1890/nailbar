// Gallery — the salon's own photos (src/assets/gallery) come first, followed by EXAMPLE photos
// saved in src/images (see images.ts) used as style inspiration. To add more real
// photos, save name.webp in src/images and add an entry to `namedItems`.
// Prices are the real Bliss menu starting prices.

import { image } from './images'

export interface GalleryStyle {
  id: string
  label: string
  price: string
  menuLabel: string
}

export const styles: GalleryStyle[] = [
  { id: 'gel', label: 'Gel & nude', price: '$40+', menuLabel: 'Gel manicure' },
  { id: 'french', label: 'French', price: '$45+', menuLabel: 'French gel manicure' },
  { id: 'ombre', label: 'Ombre & marble', price: '$55+', menuLabel: 'Ombre or marble dip' },
  { id: 'art', label: 'Chrome & art', price: '$15+', menuLabel: 'Chrome · designs from $5+' },
  { id: 'dip', label: 'Dip & glitter', price: '$41+', menuLabel: 'Dipping powder' },
  { id: 'pedicure', label: 'Pedicure', price: '$35+', menuLabel: 'Pedicures' },
  { id: 'lashes', label: 'Lashes', price: '$140+', menuLabel: 'Eyelash full set' },
  { id: 'salon', label: 'The vibe', price: 'drinks on us', menuLabel: 'Complimentary drinks' },
]

export interface GalleryItem {
  id: string
  style: string
  alt: string
  /** 'tall' | 'square' | 'wide' — gives the masonry grid its rhythm */
  shape: 'tall' | 'square' | 'wide'
  src: string
}

// The salon's own photos (src/assets/gallery), bundled and hashed by Vite.
const ownPhotos = import.meta.glob('../assets/gallery/*.jpg', { eager: true, import: 'default' }) as Record<string, string>
export const ownPhoto = (n: string) => ownPhotos[`../assets/gallery/bliss-${n}.jpg`]

// More of the salon's own photos, saved by name in src/images (see images.ts).
const namedItems: GalleryItem[] = ([
  { id: 'autumn-gold-1', style: 'art', alt: 'Autumn stiletto nails with gold foil and leopard accents', shape: 'wide' },
  { id: 'autumn-gold-2', style: 'art', alt: 'Autumn nails in plum, orange and gold foil', shape: 'wide' },
  { id: 'cartoon', style: 'art', alt: 'Pink nails with cartoon shapes, stars and red tips', shape: 'wide' },
  { id: 'halloween', style: 'art', alt: 'Orange Halloween nails with flames, bats and spiderwebs', shape: 'wide' },
  { id: 'orange-flames', style: 'art', alt: 'Bright orange almond nails with black flame accents', shape: 'tall' },
  { id: 'black-flames', style: 'art', alt: 'Long black nails with flame accents and red gems', shape: 'square' },
  { id: 'french-tips-1', style: 'french', alt: 'White French tips resting on cream flowers', shape: 'square' },
  { id: 'french-tips-2', style: 'french', alt: 'Classic white French tips on almond nails', shape: 'square' },
  { id: 'christmas-holly-1', style: 'art', alt: 'Red Christmas nails with snowflakes, holly and a gift bow', shape: 'tall' },
  { id: 'french-bows-1', style: 'french', alt: 'White and pink glitter French tips with 3D white bows', shape: 'tall' },
  { id: 'green-shimmer-1', style: 'art', alt: 'Deep green shimmer nails on both hands', shape: 'wide' },
  { id: 'candy-stripes-1', style: 'art', alt: 'Red and pink nails with candy cane stripes', shape: 'tall' },
  { id: 'pink-gold-swirls-1', style: 'art', alt: 'Pink almond nails with hand-painted gold swirls', shape: 'wide' },
  { id: 'snowflake-dots-1', style: 'art', alt: 'White nails with pink polka dots and a snowflake accent', shape: 'tall' },
  { id: 'christmas-holly-2', style: 'art', alt: 'Christmas nails with snowflakes, holly and gift wrap designs', shape: 'tall' },
  { id: 'french-bows-2', style: 'french', alt: 'Pointed French tips in white and pink glitter with white bows', shape: 'wide' },
  { id: 'green-shimmer-2', style: 'art', alt: 'Dark green shimmer almond nails', shape: 'wide' },
  { id: 'snowflake-dots-2', style: 'art', alt: 'Pink polka dots and snowflake French tips on short square nails', shape: 'wide' },
  { id: 'christmas-holly-3', style: 'art', alt: 'Red snowflake nails with holly and berry accents', shape: 'tall' },
  { id: 'pink-gold-swirls-2', style: 'art', alt: 'Pink tips with raised gold line art', shape: 'wide' },
  { id: 'candy-stripes-2', style: 'art', alt: 'Short red and pink nails with striped accents', shape: 'wide' },
  { id: 'french-bows-3', style: 'french', alt: 'Side-swept French tips with pink glitter and white bows', shape: 'tall' },
  { id: 'christmas-holly-4', style: 'art', alt: 'Snowflake, holly and ribbon Christmas nail art on both hands', shape: 'tall' },
  { id: 'snowflake-dots-3', style: 'art', alt: 'Pink polka dot and snowflake nails on both hands', shape: 'wide' },
  { id: 'french-bows-4', style: 'french', alt: 'White bow accents on glitter-edged French tips', shape: 'tall' },
] satisfies Omit<GalleryItem, 'src'>[]).map((item) => ({ ...item, src: image(item.id) }))

const numberedItems: GalleryItem[] = ([
  { id: 'bliss-01', style: 'art', alt: 'Festive French tips with plaid and snowflake accents', shape: 'tall' },
  { id: 'bliss-02', style: 'art', alt: 'Glossy green nails with black-and-white swirl accents', shape: 'tall' },
  { id: 'bliss-03', style: 'art', alt: 'Playful cartoon nail art with stripes and polka dots', shape: 'square' },
  { id: 'bliss-04', style: 'french', alt: 'Navy French tips with sparkle on almond nails', shape: 'tall' },
  { id: 'bliss-05', style: 'art', alt: 'Hand-painted flower and line art on nude nails', shape: 'tall' },
  { id: 'bliss-06', style: 'french', alt: 'White French tips with little red hearts', shape: 'tall' },
  { id: 'bliss-07', style: 'gel', alt: 'Bubblegum pink gel nails with a leopard accent', shape: 'tall' },
  { id: 'bliss-08', style: 'gel', alt: 'Nude gel nails with white polka dots', shape: 'tall' },
  { id: 'bliss-09', style: 'dip', alt: 'Soft pink nails with glitter and a black accent', shape: 'tall' },
  { id: 'bliss-10', style: 'art', alt: 'Red, white and navy star nails with silver glitter', shape: 'tall' },
  { id: 'bliss-11', style: 'gel', alt: 'Red nails with nude polka-dot accents', shape: 'tall' },
  { id: 'bliss-12', style: 'art', alt: 'Fireworks and star nail art in red, white and blue', shape: 'tall' },
  { id: 'bliss-13', style: 'ombre', alt: 'Nude nails with soft white swirl marbling', shape: 'tall' },
  { id: 'bliss-14', style: 'art', alt: 'Bright mix-and-match nails with hearts and cow print', shape: 'tall' },
  { id: 'bliss-15', style: 'french', alt: 'Hot pink French tips with heart accents', shape: 'tall' },
] satisfies Omit<GalleryItem, 'src'>[]).map((item) => ({ ...item, src: ownPhoto(item.id.slice(-2)) }))

export const salonItems: GalleryItem[] = [...numberedItems, ...namedItems]

const inspirationItems: GalleryItem[] = ([
  { id: 'pink-manicure', style: 'gel', alt: 'Soft pink almond nails on pink', shape: 'tall' },
  { id: 'french-daisy', style: 'french', alt: 'Classic French tips holding a daisy', shape: 'square' },
  { id: 'chrome-nails', style: 'art', alt: 'Metallic chrome and jewelled stiletto nails', shape: 'tall' },
  { id: 'pedicure-orchids', style: 'pedicure', alt: 'Spa pedicure with orchids', shape: 'wide' },
  { id: 'soft-ombre', style: 'ombre', alt: 'Soft ombre nails', shape: 'tall' },
  { id: 'nude-dip', style: 'dip', alt: 'Shimmering nude dip nails', shape: 'square' },
  { id: 'light-pink-manicure', style: 'gel', alt: 'Light pink manicure on a soft white surface', shape: 'square' },
  { id: 'marble-tips', style: 'ombre', alt: 'White nails with marbled tips', shape: 'tall' },
  { id: 'lash-extensions', style: 'lashes', alt: 'Eyelash extensions being applied', shape: 'wide' },
  { id: 'french-glitter', style: 'french', alt: 'French manicure with glitter accents', shape: 'tall' },
  { id: 'painted-toenails', style: 'pedicure', alt: 'Freshly painted toenails', shape: 'tall' },
  { id: 'mauve-silver-glitter', style: 'dip', alt: 'Mauve, white and silver glitter nails', shape: 'square' },
  { id: 'red-lettering', style: 'art', alt: 'Red nails with hand-painted lettering', shape: 'square' },
  { id: 'polish-wall', style: 'salon', alt: 'A wall of nail polish colours', shape: 'tall' },
  { id: 'glossy-pink-manicure', style: 'gel', alt: 'Glossy pink manicure', shape: 'tall' },
  { id: 'nude-pink-ombre', style: 'ombre', alt: 'Nude-to-pink nails on white fur', shape: 'square' },
  { id: 'pink-white-manicure', style: 'french', alt: 'Pink and white manicure', shape: 'square' },
  { id: 'almond-nails-flower', style: 'art', alt: 'Long almond nails holding a flower', shape: 'tall' },
  { id: 'pedicure-foot-bath', style: 'pedicure', alt: 'Pedicure in a warm foot bath', shape: 'square' },
  { id: 'pink-cocktail', style: 'salon', alt: 'Pink cocktail with a strawberry', shape: 'square' },
  { id: 'pink-manicures-pair', style: 'gel', alt: 'Pink manicures side by side', shape: 'wide' },
  { id: 'glitter-polish-brush', style: 'dip', alt: 'Glitter polish being brushed onto pink nails', shape: 'tall' },
  { id: 'fluttery-lashes', style: 'lashes', alt: 'Long, fluttery lashes up close', shape: 'square' },
  { id: 'multicolour-nail-art', style: 'art', alt: 'Bright multicolour nail art', shape: 'square' },
  { id: 'manicure-in-progress', style: 'salon', alt: 'A manicure in progress at the nail bar', shape: 'tall' },
  { id: 'pink-white-designs', style: 'ombre', alt: 'Pink and white nail designs', shape: 'square' },
  { id: 'mani-pedi', style: 'pedicure', alt: 'Matching mani and pedi', shape: 'square' },
  { id: 'nude-manicure-rings', style: 'gel', alt: 'Nude manicure with rings', shape: 'square' },
] satisfies Omit<GalleryItem, 'src'>[]).map((item) => ({ ...item, src: image(item.id) }))

// The salon's own work first, then the inspiration photos.
export const galleryItems: GalleryItem[] = [...salonItems, ...inspirationItems]

export const styleById = Object.fromEntries(styles.map((s) => [s.id, s]))
