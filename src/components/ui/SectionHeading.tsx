import type { ReactNode } from 'react'

/**
 * Eyebrow + serif headline. Put the accent word in `accent` — it renders italic in rose.
 * `note` is the one small handwritten line allowed per section.
 */
export default function SectionHeading({
  eyebrow,
  title,
  accent,
  after,
  description,
  note,
  align = 'left',
  className = '',
}: {
  eyebrow?: string
  title: string
  accent?: string
  after?: string
  description?: ReactNode
  note?: string
  align?: 'left' | 'center'
  className?: string
}) {
  const alignment = align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start'
  return (
    <div className={`flex max-w-2xl flex-col gap-4 ${alignment} ${className}`}>
      {eyebrow && (
        <span
          data-reveal
          className="inline-flex items-center gap-3 text-[0.7rem] font-medium uppercase tracking-[0.28em] text-rose-deep"
        >
          <span className="h-px w-8 bg-rose-glaze" />
          {eyebrow}
        </span>
      )}
      <h2
        data-reveal
        style={{ ['--delay' as string]: '80ms' }}
        className="font-display text-[2.4rem] font-light leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl"
      >
        {title}
        {accent && (
          <>
            {' '}
            <em className="font-normal text-rose-deep">{accent}</em>
          </>
        )}
        {after && <> {after}</>}
      </h2>
      {note && (
        <p data-reveal style={{ ['--delay' as string]: '160ms' }} className="-mt-1 font-script text-3xl text-rose-glaze">
          {note}
        </p>
      )}
      {description && (
        <p
          data-reveal
          style={{ ['--delay' as string]: '200ms' }}
          className="max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg"
        >
          {description}
        </p>
      )}
    </div>
  )
}
