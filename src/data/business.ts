// Real Bliss Nail Bar facts (source: blissnailbarkaufman.com — see docs/design-research.md §4).
// Do not change without the owner. Phone, address and hours shown on the site come from Branding
// (editable in the admin); these are the defaults plus things the admin does not edit.

export const business = {
  name: 'Bliss Nail Bar',
  tagline: 'For your blissful experience.',
  city: 'Kaufman, TX',
  address: '380 E US-175 Suite 100, Kaufman, TX 75142',
  phone: '(972) 962-1141',
  email: 'blissnailbarkaufman@gmail.com',
  // Google Place ID for Bliss Nail Bar, 380 E US-175 Ste 100 (from Google's Place ID Finder).
  googlePlaceId: 'ChIJRYG9ycxJSYYR-WeKQwPyPKQ',
  /** The salon's own Google listing, where people read reviews. */
  googleReviewsUrl: 'https://www.google.com/maps/place/?q=place_id:ChIJRYG9ycxJSYYR-WeKQwPyPKQ',
  /** Opens Google's "write a review" box for the salon directly. */
  googleWriteReviewUrl: 'https://search.google.com/local/writereview?placeid=ChIJRYG9ycxJSYYR-WeKQwPyPKQ',
  yelpUrl: 'https://www.yelp.com/biz/bliss-nail-bar-kaufman',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Bliss+Nail+Bar,+380+E+US-175+Suite+100,+Kaufman,+TX+75142',
  mapEmbedUrl:
    'https://www.google.com/maps?q=Bliss+Nail+Bar,+380+E+US-175+Suite+100,+Kaufman,+TX+75142&output=embed',
  // Opening hours by weekday (0 = Sunday), 24h clock, salon local time (America/Chicago).
  schedule: {
    0: [11, 17],
    1: [10, 19],
    2: [10, 19],
    3: [10, 19],
    4: [10, 19],
    5: [10, 19],
    6: [9, 18],
  } as Record<number, [number, number]>,
}

export function telHref(phone: string) {
  return `tel:+1${phone.replace(/\D/g, '').slice(-10)}`
}

export function smsHref(phone: string) {
  return `sms:+1${phone.replace(/\D/g, '').slice(-10)}`
}

function fmtHour(h: number) {
  const suffix = h >= 12 ? 'PM' : 'AM'
  const hr = h % 12 === 0 ? 12 : h % 12
  return `${hr} ${suffix}`
}

function salonClock(now: Date) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Chicago',
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    hour12: false,
  }).formatToParts(now)
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? ''
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'))
  const hour = (Number(get('hour')) % 24) + Number(get('minute')) / 60
  return { day, hour }
}

/** Today's weekday (0 = Sunday) in salon local time. */
export function salonDay(now = new Date()) {
  return salonClock(now).day
}

/** Does an hours label like "Mon – Fri" or "Saturday" cover this weekday (0 = Sunday)? */
export function hoursRowCovers(label: string, day: number) {
  const names = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat']
  const found = label
    .toLowerCase()
    .match(/sun|mon|tue|wed|thu|fri|sat/g)
    ?.map((n) => names.indexOf(n))
  if (!found?.length) return false
  if (found.length >= 2 && /[–-]|to/.test(label)) {
    const [a, b] = [found[0], found[found.length - 1]]
    return a <= b ? day >= a && day <= b : day >= a || day <= b
  }
  return found.includes(day)
}

/** "Open now · until 7 PM" / "Opens today at 10 AM" using salon local time. */
export function openStatus(now = new Date()) {
  const { day, hour } = salonClock(now)
  const [open, close] = business.schedule[day]
  if (hour >= open && hour < close) return { open: true, label: `Open now · until ${fmtHour(close)}` }
  if (hour < open) return { open: false, label: `Opens today at ${fmtHour(open)}` }
  const [nextOpen] = business.schedule[(day + 1) % 7]
  return { open: false, label: `Closed now · opens tomorrow ${fmtHour(nextOpen)}` }
}

export const promises = [
  {
    title: 'Pretty nails',
    body: 'Experienced technicians who keep learning the newest techniques and trends.',
    icon: 'sparkle',
  },
  {
    title: 'Healthy products',
    body: 'Organic, non-toxic products, with no harsh chemicals on your skin or nails.',
    icon: 'leaf',
  },
  {
    title: 'Tasty drinks',
    body: 'Complimentary cocktails, wine and soft drinks while you relax.',
    icon: 'glass',
  },
  {
    title: 'Sanitary space',
    body: 'Disinfected daily, sterilised equipment and single-use items for every guest.',
    icon: 'shield',
  },
] as const

// Real reviews from the current site. Add more from Google as the owner supplies them.
export const reviews = [
  {
    name: 'Elizabeth Santillana',
    quote:
      'Absolutely loved it! Had dip nails, and cucumber organic pedicure, and omg! amazing. They took their time, and made sure I was satisfied with the work they did. Found my new place!',
    service: 'Dip + Organic Pedicure',
  },
  {
    name: 'Meredith Woosley',
    quote: 'Great new nail salon! Staff was very friendly and professional. My nails look great!',
    service: 'Nails',
  },
]

// Complimentary drinks, as the owner gave them in December 2026 (limit 2 per customer).
export const drinksLimit = 'Limit 2 drinks per customer'

export const drinks: { group: string; items: string[]; feature?: boolean }[] = [
  {
    group: 'Cocktails',
    feature: true,
    items: ['Tequila Sunrise', 'Cosmopolitan', 'Sex on the Beach'],
  },
  { group: 'Wine', items: ['Moscato', 'Sangria'] },
  { group: 'Soft drinks', items: ['Coke', 'Diet Coke', 'Dr Pepper', 'Diet Dr Pepper', 'Sprite'] },
]

export const marqueeWords = [
  'organic pedicures',
  'gel manicures',
  'dip powder',
  'ombre & marble',
  'solar pink & white',
  'chrome',
  'lashes & brows',
  'waxing',
  'kids menu',
  'tequila sunrise',
]
