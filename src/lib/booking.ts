// Helpers for the "Request a time" flow. Hours come from business.schedule (the salon's real hours).
import { business } from '../data/business'
import { menu, type MenuItem } from '../data/menu'

export interface PickedService {
  key: string
  category: string
  name: string
  price: string
  time?: string
}

/** Highest starting price first; add-ons ("+$5") go last because they can't be booked on their own. */
function byPriceHighToLow(a: MenuItem, b: MenuItem) {
  const addOn = (i: MenuItem) => Number(i.price.startsWith('+'))
  return addOn(a) - addOn(b) || (firstAmount(b.price) ?? 0) - (firstAmount(a.price) ?? 0)
}

/** Every bookable service on the real menu, keyed "category:name", dearest first in each category. */
export const bookable: { id: string; tab: string; items: PickedService[] }[] = menu.map((c) => ({
  id: c.id,
  tab: c.tab,
  items: [...c.items].sort(byPriceHighToLow).map((i) => ({
    key: `${c.id}:${i.name}`,
    category: c.tab,
    name: i.name,
    price: i.price,
    time: i.time,
  })),
}))

export const bookableByKey = Object.fromEntries(bookable.flatMap((c) => c.items).map((i) => [i.key, i]))

/** First dollar amount in a menu price ("$47", "$55+", "$8 / $10", "+$5") or null. */
function firstAmount(price: string) {
  const m = price.match(/\$(\d+(?:\.\d+)?)/)
  return m ? Number(m[1]) : null
}

/** Sum of starting prices, always shown with a "+" because prices may vary. */
export function estimate(picked: PickedService[]) {
  const total = picked.reduce((sum, p) => sum + (firstAmount(p.price) ?? 0), 0)
  return total > 0 ? `$${Math.round(total)}+` : ''
}

export function isoDate(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export function parseIso(iso: string) {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function fmtTime(mins: number) {
  const h = Math.floor(mins / 60)
  const m = mins % 60
  const suffix = h >= 12 ? 'PM' : 'AM'
  const hr = h % 12 === 0 ? 12 : h % 12
  return `${hr}:${String(m).padStart(2, '0')} ${suffix}`
}

/** Half-hour start times for a day: from opening until an hour before closing. */
export function slotsFor(date: Date, now = new Date()) {
  const [open, close] = business.schedule[date.getDay()] ?? [0, 0]
  const out: string[] = []
  const sameDay = isoDate(date) === isoDate(now)
  const earliest = sameDay ? now.getHours() * 60 + now.getMinutes() + 45 : 0
  for (let t = open * 60; t <= (close - 1) * 60; t += 30) if (t >= earliest) out.push(fmtTime(t))
  return out
}

/** The next `count` days that still have a free start time. */
export function upcomingDays(count = 14, now = new Date()) {
  const days: Date[] = []
  for (let i = 0; days.length < count && i < count + 7; i++) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i)
    if (slotsFor(d, now).length) days.push(d)
  }
  return days
}

export function dayLabel(iso: string, now = new Date()) {
  const d = parseIso(iso)
  const diff = Math.round((d.getTime() - parseIso(isoDate(now)).getTime()) / 86400000)
  const base = d.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })
  if (diff === 0) return `Today, ${base.split(', ').slice(1).join(', ')}`
  if (diff === 1) return `Tomorrow, ${base.split(', ').slice(1).join(', ')}`
  return base
}

export const ANY_TIME = 'Any time'

export function digits(phone: string) {
  return phone.replace(/\D/g, '').slice(-10)
}
