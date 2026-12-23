// Gallery — the salon's own photos (src/assets/gallery) come first, followed by EXAMPLE photos
// from Unsplash (free under the Unsplash License) used as style inspiration. To add more real
// photos, drop bliss-NN.jpg into src/assets/gallery and add an entry to `salonItems`.
// Prices are the real Bliss menu starting prices.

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
  { id: 'dip', label: 'Dip & glitter', price: '$40+', menuLabel: 'Dipping powder' },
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
  src?: string
}

// The salon's own photos (src/assets/gallery), bundled and hashed by Vite.
const ownPhotos = import.meta.glob('../assets/gallery/*.jpg', { eager: true, import: 'default' }) as Record<string, string>
export const ownPhoto = (n: string) => ownPhotos[`../assets/gallery/bliss-${n}.jpg`]

export const salonItems: GalleryItem[] = ([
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
  { id: 'bliss-16', style: 'art', alt: 'Autumn stiletto nails with gold foil and leopard accents', shape: 'tall' },
  { id: 'bliss-17', style: 'art', alt: 'Autumn nails in plum, orange and gold foil', shape: 'wide' },
  { id: 'bliss-18', style: 'art', alt: 'Pink nails with cartoon shapes, stars and red tips', shape: 'wide' },
  { id: 'bliss-19', style: 'art', alt: 'Orange Halloween nails with flames, bats and spiderwebs', shape: 'wide' },
  { id: 'bliss-20', style: 'art', alt: 'Bright orange almond nails with black flame accents', shape: 'tall' },
  { id: 'bliss-21', style: 'art', alt: 'Long black nails with flame accents and red gems', shape: 'tall' },
  { id: 'bliss-22', style: 'french', alt: 'White French tips resting on cream flowers', shape: 'tall' },
  { id: 'bliss-23', style: 'french', alt: 'Classic white French tips on almond nails', shape: 'tall' },
] satisfies Omit<GalleryItem, 'src'>[]).map((item) => ({ ...item, src: ownPhoto(item.id.slice(-2)) }))

const inspirationItems: GalleryItem[] = [
  { id: 'photo-1604902396830-aca29e19b067', style: 'gel', alt: 'Soft pink almond nails on pink', shape: 'tall' },
  { id: 'photo-1762373349045-c2decd4ec3f3', style: 'french', alt: 'Classic French tips holding a daisy', shape: 'square' },
  { id: 'photo-1777287216954-2b4b22bb6bf2', style: 'art', alt: 'Metallic chrome and jewelled stiletto nails', shape: 'tall' },
  { id: 'photo-1519415510236-718bdfcd89c8', style: 'pedicure', alt: 'Spa pedicure with orchids', shape: 'wide' },
  { id: 'photo-1746607242420-12fc2604775d', style: 'ombre', alt: 'Soft ombre nails', shape: 'tall' },
  { id: 'photo-1684609365994-a144ee021c88', style: 'dip', alt: 'Shimmering nude dip nails', shape: 'square' },
  { id: 'photo-1610992015762-45dca7fa3a85', style: 'gel', alt: 'Light pink manicure on a soft white surface', shape: 'square' },
  { id: 'photo-1772322586785-3a34772cbc61', style: 'ombre', alt: 'White nails with marbled tips', shape: 'tall' },
  { id: 'photo-1589710751893-f9a6770ad71b', style: 'lashes', alt: 'Eyelash extensions being applied', shape: 'wide' },
  { id: 'photo-1772322586754-34c9e6f5be6f', style: 'french', alt: 'French manicure with glitter accents', shape: 'tall' },
  { id: 'photo-1664643411326-6c589531be3c', style: 'pedicure', alt: 'Freshly painted toenails', shape: 'tall' },
  { id: 'photo-1607779097040-26e80aa78e66', style: 'dip', alt: 'Mauve, white and silver glitter nails', shape: 'square' },
  { id: 'photo-1519014816548-bf5fe059798b', style: 'art', alt: 'Red nails with hand-painted lettering', shape: 'square' },
  { id: 'photo-1619607146034-5a05296c8f9a', style: 'salon', alt: 'A wall of nail polish colours', shape: 'tall' },
  { id: 'photo-1612887390768-fb02affea7a6', style: 'gel', alt: 'Glossy pink manicure', shape: 'tall' },
  { id: 'photo-1610992015732-2449b76344bc', style: 'ombre', alt: 'Nude-to-pink nails on white fur', shape: 'square' },
  { id: 'photo-1680540555907-c99c665a20b7', style: 'french', alt: 'Pink and white manicure', shape: 'square' },
  { id: 'photo-1736434518489-0eb84070017f', style: 'art', alt: 'Long almond nails holding a flower', shape: 'tall' },
  { id: 'photo-1519419451778-14599a49ec41', style: 'pedicure', alt: 'Pedicure in a warm foot bath', shape: 'square' },
  { id: 'photo-1588134034989-cc5525cec241', style: 'salon', alt: 'Pink cocktail with a strawberry', shape: 'square' },
  { id: 'photo-1727199433231-346fd8101839', style: 'gel', alt: 'Pink manicures side by side', shape: 'wide' },
  { id: 'photo-1522337660859-02fbefca4702', style: 'dip', alt: 'Glitter polish being brushed onto pink nails', shape: 'tall' },
  { id: 'photo-1683719312734-e31de63957ab', style: 'lashes', alt: 'Long, fluttery lashes up close', shape: 'square' },
  { id: 'photo-1571290274554-6a2eaa771e5f', style: 'art', alt: 'Bright multicolour nail art', shape: 'square' },
  { id: 'photo-1632345031435-8727f6897d53', style: 'salon', alt: 'A manicure in progress at the nail bar', shape: 'tall' },
  { id: 'photo-1697771662409-e670b8aa2bdb', style: 'ombre', alt: 'Pink and white nail designs', shape: 'square' },
  { id: 'photo-1529982412356-901cc3a363cf', style: 'pedicure', alt: 'Matching mani and pedi', shape: 'square' },
  { id: 'photo-1572743686183-729b40b9230e', style: 'gel', alt: 'Nude manicure with rings', shape: 'square' },
]

// The salon's own work first, then the inspiration photos.
export const galleryItems: GalleryItem[] = [...salonItems, ...inspirationItems]

const dims = { tall: [800, 1060], square: [800, 800], wide: [1000, 700] } as const

export function gallerySrc(item: GalleryItem, scale = 1) {
  if (item.src) return item.src
  const [w, h] = dims[item.shape]
  return `https://images.unsplash.com/${item.id}?auto=format&fit=crop&w=${Math.round(w * scale)}&h=${Math.round(h * scale)}&q=75`
}

export const styleById = Object.fromEntries(styles.map((s) => [s.id, s]))
