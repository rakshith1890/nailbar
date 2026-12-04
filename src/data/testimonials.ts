// Real reviews only (from the current Bliss site). Add Google reviews as the owner supplies them.
export interface Testimonial {
  id: string
  name: string
  quote: string
  rating: number
}

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Elizabeth Santillana',
    quote:
      'Absolutely loved it! Had dip nails, and cucumber organic pedicure, and omg! amazing. They took their time, and made sure I was satisfied with the work they did. Found my new place!',
    rating: 5,
  },
  {
    id: 't2',
    name: 'Meredith Woosley',
    quote: 'Great new nail salon! Staff was very friendly and professional. My nails look great!',
    rating: 5,
  },
]
