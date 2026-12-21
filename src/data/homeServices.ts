// The home page's service photos, in the order the owner asked for.
import waxingPhoto from '../assets/services/waxing.jpg'
import { ownPhoto } from './gallery'

const unsplash = (id: string, crop = 'entropy') =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&crop=${crop}&w=640&h=800&q=75`

/** The waxing photo's licence (CC BY 2.0) requires this credit wherever the photo is shown. */
export const waxingPhotoCredit = {
  author: 'Shixart1985',
  source:
    'https://commons.wikimedia.org/wiki/File:A_woman_applies_sugar_paste_for_hair_depilation_on_her_legs.jpg',
  license: 'https://creativecommons.org/licenses/by/2.0/',
}

export const homeServices = [
  { name: 'Nail Enhancements', to: '/services#enhancements', src: ownPhoto('15') },
  { name: 'Manicures', to: '/services#manicure', src: ownPhoto('08') },
  { name: 'Spa Pedicures', to: '/services#pedicure', src: unsplash('photo-1577117633143-a2437fb9bdda') },
  { name: 'Waxing', to: '/services#waxing', src: waxingPhoto },
  // Facials aren't on the menu yet, so there is no section to open.
  { name: 'Facial', to: '/contact', src: unsplash('photo-1570172619644-dfd03ed5d881') },
  { name: 'Eyelashes', to: '/services#lashes', src: unsplash('photo-1589710751893-f9a6770ad71b') },
]
