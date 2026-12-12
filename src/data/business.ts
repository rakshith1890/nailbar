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

export interface Review {
  /** Reviewer's name as shown on Google; leave out if not supplied */
  name?: string
  quote: string
  /** Services they mention, or how long ago for Google reviews */
  service: string
  source?: 'google'
  /** Link to this review on Google, as supplied by the owner; the whole card opens it */
  url?: string
}

// Real 5-star reviews only, newest first. Google reviews are added exactly as the owner supplies
// them (copied from the salon's own Google listing); never write or edit review text.
export const reviews: Review[] = [
  {
    quote:
      "You're missing out if this isn't your go to salon!! I have been to almost all the salons in Kaufman county area, this one is THE BEST! Including all the ones in Forney. I will drive out of my way to come here. The ladies are so attentive and sweet! I never have any complaints, as they truly take their time! You also don't have to worry about paying $$$ for a half job pedicure. They really massage and make sure you're satisfied! Never any wait! I've always had a good experience with different employees but special shoutout to Kelly and Lan!",
    service: 'Acrylic, pedicure, dip & manicure',
    source: 'google',
    url: 'https://maps.app.goo.gl/niNyeiwnNAJRLeSb6',
  },
  {
    quote:
      'I had the absolute best experience ever! I love Sara, Donald and Lan! We talk and laughed and had a ball while getting great service. Definitely a customer for life!',
    service: 'Pedicure, dip & manicure',
    source: 'google',
    url: 'https://maps.app.goo.gl/3ujnANShXV83kwg79',
  },
  {
    quote:
      'I had never been to this nail salon before, and today was my first visit. I went in for a pedicure and had a wonderful experience from start to finish. I was greeted as soon as I walked in and helped right away. Everyone was very welcoming and friendly, and the gentleman who did my pedicure was especially kind and took his time to make sure everything was done well. I really enjoyed my experience and will definitely be coming back!',
    service: 'Pedicure',
    source: 'google',
    url: 'https://maps.app.goo.gl/Dukm1zZprigPzYsa8',
  },
  {
    quote:
      "I go all the time with my brother for pedicures and I’ve went a couple times for my nails. Out of every time I’ve been the people were extremely nice and i can gladly say this is the one place that hasn’t made my fingers bleed! The only problem I’ve had is not knowing what they put on after a eyebrow waxing and I ended up being allergic to it but I would still recommend Bliss over others! Update: angel nails- Always worth the wait when you get such beautiful results🥰",
    service: 'Dip, manicure, pedicure & waxing',
    source: 'google',
    url: 'https://maps.app.goo.gl/19cwoVegrnsH2ywt9',
  },
  {
    quote:
      "Oh wow! I am VERY IMPRESSED and blown away by how Bliss is! 💜 I had gone to several places in Kaufman and mainly did service in Mesquite. Today, my daughter and I walked in with no appointment and they didn't have a problem. I had a gel removal, dip done, pedicure, and my daughter had manicure with the same pedicure. Let me say....this is the first time I have been Pampered so much and I have been having feet & nails done for a while. They didn't try to talk me into something. Navy, Li, & Lisa were absolutely wonderful and we will DEFINITELY be back. I have paid way more in the past and never received the treatment, service, or quality like we did today! Today was worth every penny.....the massages alone were amazing!!! Thank you so much Bliss for our afternoon!!!",
    service: 'Dip, foot massage, manicure & pedicure',
    source: 'google',
    url: 'https://maps.app.goo.gl/BvU2ga7vgQSQHd6U6',
  },
  {
    quote:
      'Absolutely love getting my pedicures by Pookie! She always does such a beautiful job, is so sweet, and makes the whole experience relaxing. 💕💅🏼',
    service: 'Pedicure',
    source: 'google',
    url: 'https://maps.app.goo.gl/VRSaK5as7GnXgRtk9',
  },
  {
    quote:
      "I had a great time at Bliss today. Kevin did a great job and my nails they look exactly like what I asked for. My pedicure was relaxing and conversation with her was easy and comfortable. Thanks for a great experience! I'll definitely be returning.",
    service: 'Acrylic, manicure & pedicure',
    source: 'google',
    url: 'https://maps.app.goo.gl/3kpxADumqk3Wy7Vs9',
  },
  {
    quote:
      'Brought my daughter here as a reward, it was awesome! She had so much fun and everyone was great. Olivia exceeded all expectations, her artwork is exceptional. Definitely worth the trip!',
    service: 'Nail art',
    source: 'google',
    url: 'https://maps.app.goo.gl/kF1FCXTxxXfgp3YB6',
  },
  {
    quote:
      "Did my pedicure, manicure and waxs.. I love my nails.... the only thing is that the person that did my pedicure didn't checked for ingrown until I told her... besides that I like the service, will be going back soon 😉 Update i went today with Sara for pedicure and Ann for nails, I loved both services, for sure they will be my to go place from now on",
    service: 'Pedicure, manicure & waxing',
    source: 'google',
    url: 'https://maps.app.goo.gl/KHQLBTBLSicKv6tB8',
  },
  {
    quote:
      'The whole experience was so relaxing. The massage chairs feel sooo good, everyone was nice, and the place is just beautiful! Highly recommend to everyone! EDIT: I still absolutely love this place!! Nicki did amazing on my nails! And Yen and Lucas are amazing as well! Lucas transformed my mothers broken toe nail! They’re all so good!',
    service: 'Callus removal, manicure & pedicure',
    source: 'google',
    url: 'https://maps.app.goo.gl/H1QTGxJVfohGyTZe7',
  },
  {
    quote:
      'I had a wonderful experience today! Went in during my lunch break and got Hellen. She was very attentive and took the time to ask what I really wanted. I’ve had bad experiences with other places and she did the best set of nails I’ve ever had. I am so so happy! I recommend for the quality of work, professionalism, and speed or service… I was out quick and back to work before my break ended!',
    service: 'Dip powder',
    source: 'google',
    url: 'https://maps.app.goo.gl/Aot7EmqiHr2vhv9y7',
  },
  {
    quote: 'Love the people who work here at Bliss! Makes me feel comfortable and welcomed! Nails on point every time!',
    service: 'Nails',
    source: 'google',
    url: 'https://maps.app.goo.gl/zbhg8BXsTEhjenCi9',
  },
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
