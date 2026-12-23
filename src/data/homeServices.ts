// The home page's service photos, in the order the owner asked for.
import waxingPhoto from '../assets/services/waxing.jpg'
import { ownPhoto } from './gallery'
import { image } from './images'

export const homeServices = [
  { name: 'Nail Enhancements', to: '/services#enhancements', src: ownPhoto('15') },
  { name: 'Manicures', to: '/services#manicure', src: ownPhoto('08') },
  { name: 'Spa Pedicures', to: '/services#pedicure', src: image('service-pedicure') },
  // Unsplash photo-1677091508089-2958f18244fe, turned upright, cropped and brightened
  { name: 'Waxing', to: '/services#waxing', src: waxingPhoto },
  // Facials aren't on the menu yet, so there is no section to open.
  { name: 'Facial', to: '/contact', src: image('service-facial') },
  { name: 'Eyelashes', to: '/services#lashes', src: image('lash-extensions') },
]
