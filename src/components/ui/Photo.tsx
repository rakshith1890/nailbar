import { useState } from 'react'
import { photos, type PhotoKey, type Tone } from '../../data/photos'
import { useImageFx } from '../../lib/imageFx'

const toneBg: Record<Tone, string> = {
  ballet: 'from-[#fde4e4] via-ballet to-rose-glaze',
  lilac: 'from-[#f3effa] via-lilac to-lilac-deep',
  champagne: 'from-[#fbf3e6] via-champagne to-ballet',
}


function Placeholder({ tone, alt, label, className }: { tone: Tone; alt: string; label: boolean; className: string }) {
  return (
    <div role="img" aria-label={alt} className={`relative h-full w-full overflow-hidden bg-gradient-to-br ${toneBg[tone]} ${className}`}>
      <div className="absolute inset-x-0 top-0 bottom-[-8%] flex items-end justify-center gap-[5%] transition-transform duration-700 group-hover:-translate-y-2">
        {[0.7, 0.86, 1, 0.9, 0.62].map((h, i) => (
          <span
            key={i}
            className="relative block w-[13%] rounded-t-full bg-gradient-to-b from-white/70 via-white/25 to-white/5 shadow-[inset_0_2px_6px_rgba(255,255,255,0.9),0_10px_20px_-10px_rgba(59,47,63,0.35)]"
            style={{ height: `${h * 58}%` }}
          >
            <span className="absolute left-[22%] top-[8%] h-[30%] w-[22%] rounded-full bg-white/80 blur-[1px]" />
          </span>
        ))}
      </div>
      <span className="absolute -right-6 -top-6 h-28 w-28 rounded-full bg-white/35 blur-2xl" />
      {label && (
        <span className="absolute left-1/2 top-4 -translate-x-1/2 whitespace-nowrap rounded-full bg-white/60 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-ink/70 backdrop-blur">
          photo soon
        </span>
      )}
    </div>
  )
}

export default function Photo({
  name,
  className = '',
  label = true,
  eager = false,
}: {
  name: PhotoKey
  className?: string
  label?: boolean
  /** load immediately (photos in the first screen) */
  eager?: boolean
}) {
  const p = photos[name]
  const [failed, setFailed] = useState(false)
  const frame = useImageFx()

  if (!p.src || failed) return <Placeholder tone={p.tone} alt={p.alt} label={label} className={className} />

  return (
    <div ref={frame} className={`photo-fx relative h-full w-full overflow-hidden bg-blush ${className}`}>
      <img src={p.src} alt={p.alt} loading={eager ? 'eager' : 'lazy'} decoding="async" onError={() => setFailed(true)} />
      <span aria-hidden className="photo-fx-glare" />
    </div>
  )
}
