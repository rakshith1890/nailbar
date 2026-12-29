// Website photos saved in src/images, bundled and hashed by Vite. Never load a photo from a link:
// save it as src/images/name.webp (about 1400px wide) and use image('name').
// The photos there now came from Unsplash (free to use under the Unsplash License).
const files = import.meta.glob('../images/*.webp', { eager: true, import: 'default' }) as Record<string, string>

export function image(name: string) {
  const src = files[`../images/${name}.webp`]
  if (!src) throw new Error(`Missing photo: src/images/${name}.webp`)
  return src
}
