// The full Bliss Nail Bar menu, matched to the salon's printed menu (December 2026, NB-24).
// Prices and times are the owner's — never invent or round them. The printed menu's health
// claims about CBD and gold are left out on purpose.
import type { PhotoKey } from './photos'

export interface MenuItem {
  name: string
  price: string
  time?: string
  desc?: string
  /** Scent / serum / set choices shown as little pills */
  choices?: string[]
  /** Extras for this one service, e.g. "Paraffin +$5" */
  extras?: string[]
}

export interface MenuCategory {
  id: string
  tab: string
  eyebrow: string
  title: string
  accent: string
  intro: string
  note?: string
  photo?: PhotoKey
  /** 'cards' = full description cards; 'list' = compact dotted-leader list */
  layout: 'cards' | 'list'
  items: MenuItem[]
  footnote?: string
}

export const menu: MenuCategory[] = [
  {
    id: 'pedicure',
    tab: 'Pedicure',
    eyebrow: 'Pedicure & spa pedicure',
    title: 'Happy',
    accent: 'feet',
    intro: 'From a quick classic refresh to the full spa ritual with masks, serums and jelly baths. Organic and detox options too.',
    note: 'pick your scent',
    photo: 'pedicure',
    layout: 'cards',
    items: [
      {
        name: 'Signature Aroma Pedicure',
        price: '$47',
        time: '40 min',
        desc: 'Everything in the Bliss Pedicure, plus a special-scent exfoliating scrub, a mask wrapped in a hot towel, paraffin, hot stone massage, hot towel clean and regular polish.',
        choices: ['Pomegranate', 'Lemongrass & Ginger', 'Chanel No. 5', 'Gardenia'],
        extras: ['Collagen socks +$10', 'Jelly +$10'],
      },
      {
        name: 'Bliss Pedicure',
        price: '$42',
        time: '30 min',
        desc: 'The Classic Pedicure plus our signature callus treatment, a spearmint mask with hot towel wrap, hot stone massage and regular polish.',
        extras: ['Paraffin +$5', 'Collagen socks +$10', 'Jelly +$10'],
      },
      {
        name: 'Classic Pedicure',
        price: '$35',
        time: '20 min',
        desc: 'Salt-bath soak, pumice scrub, cuticle care, trim and shape, lotion foot and calf massage, hot towel and regular polish. No callus removal.',
        extras: ['Hot stone +$5', 'Paraffin +$5', 'Callus removal +$5', 'Collagen socks +$10', 'Jelly +$10'],
      },
      {
        name: 'Golden Mystique Pedicure',
        price: '$95',
        time: '85 min',
        desc: 'Aromatic jelly crystals with a gold powder soak and scrub, cuticle and heel treatment, gold-infused mask, paraffin, and a foot and leg massage with hot rocks and CBD candle oil. Finished with collagen socks and your choice of polish.',
      },
      {
        name: 'Serum Spa Pedicure',
        price: '$85',
        time: '80 min',
        desc: 'Mineral foot bath, refining skin polish, clarifying earth mask, paraffin, soothing cream with hot rock massage, skin serum, perfecting cream and collagen socks.',
        choices: ['Moisture · hydrating', 'Detox · deep pore cleanse', 'Slim · firming', 'Hemp seed candle massage oil'],
      },
      {
        name: 'Jelly Spa Pedicure',
        price: '$75',
        time: '70 min',
        desc: 'Salt soak, sugar scrub, mud mask, callus gel, paraffin, massage cream, lotion and collagen socks.',
        choices: ['Aloe Vera', 'Lavender', 'Cherry Blossom', 'Jasmine'],
      },
      {
        name: 'CBD Pedicure',
        price: '$70',
        desc: 'A fragrant “volcano eruption” foot soak, with a mask and lotion made with CBD oil, plus collagen to moisturize dry skin.',
        choices: ['Havana Secrets · coconut', 'Hot Lava', 'Beach Paradise'],
      },
      {
        name: 'Cosmo Spa Pedicure',
        price: '$65',
        time: '60 min',
        desc: 'Six steps: sea-salt soak, hydrating cleanser, sugar scrub, nourishing mask, massage cream and lotion, in a crystal-to-jelly bath.',
        choices: ['Pearl Powder', 'Green Tea', 'Chamomile', 'Onsen'],
      },
      {
        name: 'Organic Pedicure',
        price: '$57',
        time: '50 min',
        desc: 'Our Signature Aroma Pedicure with all-organic, non-toxic, fresh products like olive oil, lemon, cucumber and fresh-ground coffee.',
        choices: ['Olive Sensation', 'Chocolate Love', 'Lemon Quench', 'Cucumber Fresh', 'Coco Colada'],
        extras: ['Collagen socks +$10', 'Jelly +$10'],
      },
      {
        name: 'Detox Pedicure',
        price: '$52',
        time: '45 min',
        desc: 'Activated-charcoal soak, scrub and mask wrapped in a warm towel, callus reduction, hydrating leg and foot massage and regular polish.',
      },
    ],
  },
  {
    id: 'manicure',
    tab: 'Manicure',
    eyebrow: 'Manicure',
    title: 'Hands that',
    accent: 'glow',
    intro: 'From a quick classic to organic masks and paraffin, plus glossy gel that lasts.',
    note: 'glossy & long-lasting',
    photo: 'manicure',
    layout: 'cards',
    items: [
      {
        name: 'Organic Manicure',
        price: '$45',
        desc: 'Everything in the Signature Aroma Manicure, with an all-organic, non-toxic scrub, mask and paraffin.',
        choices: ['Olive Sensation', 'Chocolate Love', 'Cucumber Fresh', 'Lemon Quench', 'Coco Colada'],
        extras: ['Collagen gloves +$5'],
      },
      {
        name: 'Signature Aroma Manicure',
        price: '$35',
        desc: 'The Basic Manicure plus a scented scrub and mask, paraffin, hand, arm and shoulder massage, hot towel and regular polish.',
        choices: ['Pomegranate', 'Gardenia', 'Lemongrass & Ginger', 'Chanel No. 5'],
        extras: ['Collagen gloves +$5'],
      },
      {
        name: 'Gel Manicure',
        price: '$40',
        desc: 'Gel polish with cuticle grooming and massage. French gel with grooming and massage $45. Gel polish only $24.',
      },
      {
        name: 'Basic Manicure',
        price: '$20',
        desc: 'Nail trim and shape, cuticle treatment, arm and hand massage, finished with your choice of regular polish. Men $22.',
      },
    ],
  },
  {
    id: 'enhancements',
    tab: 'Enhancements',
    eyebrow: 'Nail enhancements',
    title: 'Length,',
    accent: 'shape & shine',
    intro: 'Acrylic, solar pink & white and acrylic with gel. Full sets and fills.',
    photo: 'enhancements',
    layout: 'list',
    items: [
      { name: 'Acrylic full set', price: '$40' },
      { name: 'Acrylic full set white tips', price: '$42' },
      { name: 'Acrylic fill', price: '$30' },
      { name: 'Solar pink & white full set', price: '$55' },
      { name: 'Solar pink & white fill', price: '$50' },
      { name: 'Solar pink & white, pink fill only', price: '$40' },
      { name: 'Solar color full set', price: '$50' },
      { name: 'Solar color fill', price: '$45' },
      { name: 'Solar color tip full set', price: '$55' },
      { name: 'Solar color tip fill', price: '$50' },
      { name: 'Acrylic with gel full set', price: '$60' },
      { name: 'Acrylic with gel fill', price: '$50' },
    ],
  },
  {
    id: 'dip',
    tab: 'Dip',
    eyebrow: 'Dipping powder',
    title: 'Dip, ombre &',
    accent: 'marble',
    intro: 'Strong, long-lasting colour on natural nails or acrylics.',
    note: 'our most-loved look',
    photo: 'dip',
    layout: 'list',
    items: [
      { name: 'Dip on natural nails or acrylics', price: '$41' },
      { name: 'Dip French', price: '$50' },
      { name: 'Dip color tip', price: '$55' },
      { name: 'Ombre', price: '$55+' },
      { name: 'Marble', price: '$55+' },
      { name: 'Add tips', price: '+$5' },
    ],
  },
  {
    id: 'extras',
    tab: 'Extras',
    eyebrow: 'Additional services',
    title: 'The little',
    accent: 'extras',
    intro: 'Colour changes, chrome, repairs and add-ons for any service.',
    layout: 'list',
    items: [
      { name: 'Polish change · nails / toes', price: '$8 / $10' },
      { name: 'American or French change · nails / toes', price: '$10 / $12' },
      { name: 'Chrome', price: '$15' },
      { name: 'Gel colour change · natural nails or toes', price: '$24' },
      { name: 'Gel colour change on full set', price: '$27' },
      { name: 'Gel American / French on full set', price: '$32' },
      { name: 'Add gel polish to full set or pedicure', price: '+$20' },
      { name: 'Length, shape, design', price: '$5+' },
      { name: 'Paraffin or hot stone', price: '$5 each' },
      { name: 'Collagen gloves or socks', price: '$10 / set' },
      { name: 'Gel polish remover', price: '$5' },
      { name: 'Callus remover', price: '$5' },
      { name: 'Nail removal · dip & solar', price: '$10' },
      { name: 'Nail repair', price: '$4+' },
      { name: 'Nail cut down', price: '$3' },
    ],
  },
  {
    id: 'waxing',
    tab: 'Waxing',
    eyebrow: 'Waxing',
    title: 'Smooth from',
    accent: 'brow to toe',
    intro: 'Face and body waxing, done gently.',
    layout: 'list',
    items: [
      { name: 'Eyebrows', price: '$10' },
      { name: 'Upper lip', price: '$7' },
      { name: 'Chin', price: '$7' },
      { name: 'Sideburns', price: '$12' },
      { name: 'Forehead', price: '$14' },
      { name: 'Nose', price: '$17' },
      { name: 'Ears', price: '$22' },
      { name: 'Full face', price: '$35' },
      { name: 'Underarm', price: '$20+' },
      { name: 'Half arms', price: '$25+' },
      { name: 'Full arms', price: '$35+' },
      { name: 'Tummy', price: '$20+' },
      { name: 'Chest', price: '$35+' },
      { name: 'Back', price: '$50' },
      { name: 'Bikini', price: '$25+' },
      { name: 'Brazilian', price: '$60+' },
      { name: 'Half legs', price: '$35+' },
      { name: 'Full legs', price: '$50+' },
    ],
  },
  {
    // Not on the printed menu. Prices are from the salon's register (NB-10); the owner wants only these two listed.
    id: 'facial',
    tab: 'Facial',
    eyebrow: 'Facial',
    title: 'Face',
    accent: 'time',
    intro: 'Choose a 30-minute or 1-hour facial.',
    photo: 'facial',
    layout: 'list',
    items: [
      { name: '30-minute facial', price: '$50' },
      { name: '1-hour facial', price: '$90' },
    ],
  },
  {
    id: 'lashes',
    tab: 'Lashes',
    eyebrow: 'Eyelashes & eyebrows',
    title: 'Lashes for',
    accent: 'days',
    intro: 'Full sets, refills and tints.',
    photo: 'lashes',
    layout: 'list',
    items: [
      { name: 'Eyelash full set', price: '$140' },
      { name: 'Eyelash refill', price: '$50+' },
      { name: 'Customized lashes (no refill)', price: '$45' },
      { name: 'Eyelash removal', price: '$25' },
      { name: 'Eyelash tint', price: '$30' },
      { name: 'Eyebrow tint', price: '$20' },
    ],
  },
  {
    id: 'kids',
    tab: 'Kids',
    eyebrow: 'Kids menu · 10 & under',
    title: 'Little',
    accent: 'bliss',
    intro: 'Mini manis and pedis for our smallest guests.',
    layout: 'list',
    items: [
      { name: 'Classic manicure', price: '$14' },
      { name: 'Classic pedicure', price: '$20' },
      { name: 'Signature Aroma manicure', price: '$23' },
      { name: 'Signature Aroma pedicure', price: '$38' },
      { name: 'Gel manicure', price: '$30' },
      { name: 'Gel pedicure', price: '$38' },
      { name: 'Gel colour change', price: '$18' },
      { name: 'Colour change · nails / toes', price: '$6 / $6' },
    ],
    footnote: 'Collagen gloves, collagen socks and jelly are extra.',
  },
]
