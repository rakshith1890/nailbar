import { useRotating } from '../../lib/motion'

/**
 * Headline whose words rise in one by one, ending in an italic accent word that rotates.
 * Screen readers get the plain sentence with the first accent word.
 */
export default function AnimatedHeadline({
  text,
  accents,
  className = '',
  accentOnOwnLine = false,
}: {
  text: string
  accents: string[]
  className?: string
  /** For centred headlines: keeps the other words still when the accent word changes width. */
  accentOnOwnLine?: boolean
}) {
  const { item, index } = useRotating(accents, 2600)
  const words = text.split(' ')
  return (
    <h1 className={className} aria-label={`${text} ${accents[0]}`}>
      <span aria-hidden>
        {words.map((w, i) => (
          <span key={i} className="word-rise" style={{ ['--i' as string]: i }}>
            {w}&nbsp;
          </span>
        ))}
        {accentOnOwnLine && <br />}
        <span className="word-rise" style={{ ['--i' as string]: words.length }}>
          <span
            key={index}
            className="word-swap bg-gradient-to-r from-rose-deep via-rose-glaze to-lilac-deep bg-clip-text pr-2 italic text-transparent"
          >
            {item}
          </span>
        </span>
      </span>
    </h1>
  )
}
