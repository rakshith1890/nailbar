import { marqueeWords } from '../../data/business'
import Icon from '../ui/Icon'

export default function Marquee() {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden} className="flex shrink-0 items-center">
      {marqueeWords.map((w, i) => (
        <li key={w} className="flex items-center">
          <span
            className={`px-6 font-display text-3xl font-light sm:text-5xl ${
              i % 2 ? 'italic text-rose-deep' : 'text-ink'
            }`}
          >
            {w}
          </span>
          <Icon name="sparkle" filled className="h-5 w-5 text-rose-glaze" />
        </li>
      ))}
    </ul>
  )
  return (
    <section aria-label="What we do" className="marquee relative overflow-hidden border-y border-ink/10 bg-white/50 py-6 backdrop-blur">
      <div className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </section>
  )
}
