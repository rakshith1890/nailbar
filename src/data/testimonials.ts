export interface Testimonial {
  id: string
  name: string
  quote: string
  rating: number
}

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Amanda R.',
    quote:
      'The most relaxing manicure I’ve had in the city. The space is gorgeous and my gel set lasted three full weeks.',
    rating: 5,
  },
  {
    id: 't2',
    name: 'Priya K.',
    quote:
      'Booking online took thirty seconds and they actually ran on time. My nail tech remembered my go-to shade from last visit.',
    rating: 5,
  },
  {
    id: 't3',
    name: 'Jasmine T.',
    quote:
      'Obsessed with the nail art add-on. Clean lines, great color matching, and the staff are so warm.',
    rating: 5,
  },
]
