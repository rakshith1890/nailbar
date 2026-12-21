// Photo for each menu category in the home page's scrolling service strip.
// Names, links and prices come from the menu, so they can't drift apart.
import { ownPhoto } from './gallery'
import { menu, type MenuCategory } from './menu'

const unsplash = (id: string, crop = 'entropy') =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&crop=${crop}&w=640&h=800&q=75`

const stripPhotos: Record<string, { src: string; position?: string }> = {
  pedicure: { src: unsplash('photo-1664643411326-6c589531be3c') },
  manicure: { src: ownPhoto('08') },
  enhancements: { src: ownPhoto('15') },
  dip: { src: ownPhoto('13') },
  extras: { src: ownPhoto('14') },
  waxing: { src: unsplash('photo-1696192410531-dc179772a0e8', 'right') },
  lashes: { src: unsplash('photo-1589710751893-f9a6770ad71b') },
  kids: { src: ownPhoto('03'), position: 'right' },
}

/** Lowest price in a category, ignoring add-ons ("+$5"), which can't be booked on their own. */
function lowestPrice(cat: MenuCategory) {
  const amounts = cat.items
    .filter((item) => !item.price.startsWith('+'))
    .flatMap((item) => (item.price.match(/\d+(\.\d+)?/g) ?? []).map(Number))
  return Math.min(...amounts)
}

export const serviceStrip = menu
  .filter((cat) => stripPhotos[cat.id])
  .map((cat) => ({
    id: cat.id,
    name: cat.tab,
    from: `from $${lowestPrice(cat)}`,
    ...stripPhotos[cat.id],
  }))
