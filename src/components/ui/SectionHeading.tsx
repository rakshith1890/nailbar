export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
}: {
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
}) {
  const alignment = align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start'
  return (
    <div className={`flex max-w-2xl flex-col gap-3 ${alignment}`}>
      {eyebrow && (
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-rose">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-3xl font-medium text-charcoal sm:text-4xl">{title}</h2>
      {description && <p className="text-base text-charcoal-soft">{description}</p>}
    </div>
  )
}
