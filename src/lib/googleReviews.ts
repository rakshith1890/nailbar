// Loads Bliss Nail Bar's reviews live from Google (Maps JavaScript API, Places library).
// Review text is never stored in this repo: it comes from Google on each visit and is shown
// with Google and reviewer attribution, as Google's terms require.
import { business } from '../data/business'

const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined

export const googleReviewsEnabled = Boolean(apiKey)

export interface GoogleReview {
  author: string
  authorUrl?: string
  authorPhoto?: string
  rating: number
  text: string
  when: string
}

// Just the parts of the Maps JavaScript API used here, so no extra type package is needed.
interface PlacesReview {
  rating?: number | null
  text?: string | null
  relativePublishTimeDescription?: string | null
  authorAttribution?: { displayName?: string | null; uri?: string | null; photoURI?: string | null } | null
}
interface PlacesLibrary {
  Place: new (opts: { id: string; requestedLanguage?: string }) => {
    reviews?: PlacesReview[] | null
    fetchFields(opts: { fields: string[] }): Promise<unknown>
  }
}
type MapsWindow = Window & {
  google?: { maps?: { importLibrary?: (name: string) => Promise<unknown> } }
  __blissMapsReady?: () => void
}

let loader: Promise<void> | null = null

/** Adds Google's script tag once and resolves when google.maps.importLibrary is ready. */
function loadMaps(key: string) {
  const w = window as MapsWindow
  if (w.google?.maps?.importLibrary) return Promise.resolve()
  loader ??= new Promise<void>((resolve, reject) => {
    w.__blissMapsReady = () => resolve()
    const s = document.createElement('script')
    s.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(key)}&v=weekly&loading=async&callback=__blissMapsReady`
    s.async = true
    s.onerror = () => reject(new Error('Google Maps script failed to load'))
    document.head.appendChild(s)
  })
  return loader
}

let cached: Promise<GoogleReview[]> | null = null

/** Bliss's 5-star Google reviews that have text. Empty when there is no key or Google fails. */
export function fetchFiveStarReviews(): Promise<GoogleReview[]> {
  if (!apiKey) return Promise.resolve([])
  cached ??= (async () => {
    await loadMaps(apiKey)
    const maps = (window as MapsWindow).google!.maps!
    const { Place } = (await maps.importLibrary!('places')) as PlacesLibrary
    const place = new Place({ id: business.googlePlaceId, requestedLanguage: 'en' })
    await place.fetchFields({ fields: ['reviews'] })
    return (place.reviews ?? [])
      .filter((r) => r.rating === 5 && r.text?.trim())
      .map((r) => ({
        author: r.authorAttribution?.displayName ?? 'Google user',
        authorUrl: r.authorAttribution?.uri ?? undefined,
        authorPhoto: r.authorAttribution?.photoURI ?? undefined,
        rating: 5,
        text: r.text!.trim(),
        when: r.relativePublishTimeDescription ?? '',
      }))
  })().catch((err) => {
    console.warn('Could not load Google reviews, showing site reviews instead.', err)
    cached = null
    return []
  })
  return cached
}
