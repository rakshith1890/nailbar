// The home page's service photos, in the order the owner asked for.
import waxingPhoto from '../assets/services/waxing.jpg'
import { ownPhoto } from './gallery'

const unsplash = (id: string, crop = 'entropy') =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&crop=${crop}&w=640&h=800&q=75`

export const homeServices = [
  { name: 'Nail Enhancements', to: '/services#enhancements', src: ownPhoto('15') },
  { name: 'Manicures', to: '/services#manicure', src: ownPhoto('08') },
  { name: 'Spa Pedicures', to: '/services#pedicure', src: unsplash('photo-1577117633143-a2437fb9bdda') },
  // Unsplash photo-1677091508089-2958f18244fe, turned upright, cropped and brightened
  { name: 'Waxing', to: '/services#waxing', src: waxingPhoto },
  // Facials aren't on the menu yet, so there is no section to open.
  { name: 'Facial', to: '/contact', src: unsplash('photo-1570172619644-dfd03ed5d881') },
  { name: 'Eyelashes', to: '/services#lashes', src: unsplash('photo-1589710751893-f9a6770ad71b') },
]
