// The home page's service photos, in the order the owner asked for.
import { ownPhoto } from './gallery'

const unsplash = (id: string, crop = 'entropy') =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&crop=${crop}&w=640&h=800&q=75`

export const homeServices = [
  { name: 'Nails', to: '/services#enhancements', src: ownPhoto('15') },
  { name: 'Manicure', to: '/services#manicure', src: ownPhoto('08') },
  { name: 'Pedicure', to: '/services#pedicure', src: unsplash('photo-1664643411326-6c589531be3c') },
  { name: 'Waxing', to: '/services#waxing', src: unsplash('photo-1696192410531-dc179772a0e8', 'right') },
  // Facials aren't on the menu yet, so there is no section to open.
  { name: 'Facial', to: '/contact', src: unsplash('photo-1570172619644-dfd03ed5d881') },
  { name: 'Eyelashes', to: '/services#lashes', src: unsplash('photo-1589710751893-f9a6770ad71b') },
]
