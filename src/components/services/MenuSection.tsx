import { plus } from '../../lib/price'
import type { MenuCategory, MenuItem } from '../../data/menu'
import Container from '../ui/Container'
import Photo from '../ui/Photo'
import Icon from '../ui/Icon'

function NameAndPrice({ item, big = false }: { item: MenuItem; big?: boolean }) {
  return (
    <div className="flex items-baseline gap-3">
      <span className={big ? 'font-display text-2xl leading-tight text-ink' : 'text-ink'}>{item.name}</span>
      <span className="leader" aria-hidden />
      <span className={`shrink-0 font-display ${big ? 'text-2xl text-rose-deep' : 'text-lg text-rose-deep'}`}>
        {plus(item.price)}
      </span>
    </div>
  )
}

function ServiceCard({ item, i }: { item: MenuItem; i: number }) {
  return (
    <article
      data-reveal
      style={{ ['--delay' as string]: `${(i % 2) * 110}ms` }}
      className="group sheen relative flex flex-col rounded-[1.75rem] border border-white bg-gradient-to-br from-white via-white to-blush/70 p-6 shadow-[0_24px_50px_-32px_rgba(181,83,107,0.55)] transition-transform duration-500 hover:-translate-y-1 sm:p-7"
    >
      <NameAndPrice item={item} big />
      {item.time && (
        <span className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-lilac/70 px-3 py-1 text-xs text-ink">
          <Icon name="clock" className="h-3.5 w-3.5" /> {item.time}
        </span>
      )}
      {item.desc && <p className="mt-3 text-sm leading-relaxed text-ink-soft">{plus(item.desc)}</p>}
      {item.choices && (
        <div className="mt-4">
          <p className="font-script text-xl text-rose-deep">choose your favourite</p>
          <ul className="mt-1.5 flex flex-wrap gap-1.5">
            {item.choices.map((c) => (
              <li key={c} className="rounded-full border border-rose-glaze/35 bg-white/80 px-3 py-1 text-xs text-ink">
                {c}
              </li>
            ))}
          </ul>
        </div>
      )}
      {item.extras && (
        <p className="mt-4 border-t border-dashed border-rose-glaze/40 pt-3 text-xs leading-relaxed text-ink-soft">
          <span className="font-medium uppercase tracking-[0.18em] text-rose-deep">Add </span>
          {item.extras.map(plus).join(' · ')}
        </p>
      )}
    </article>
  )
}

export default function MenuSection({ cat, index }: { cat: MenuCategory; index: number }) {
  const flip = index % 2 === 1
  return (
    <section id={cat.id} className="scroll-mt-36 py-14 md:scroll-mt-44 md:py-20">
      <Container>
        <div className={`grid items-end gap-8 ${cat.photo ? 'md:grid-cols-[1.2fr_1fr]' : ''}`}>
          <div className={flip && cat.photo ? 'md:order-2' : ''}>
            <p data-reveal className="inline-flex items-center gap-3 text-[0.7rem] font-medium uppercase tracking-[0.28em] text-rose-deep">
              <span className="font-display text-base italic tracking-normal text-rose-glaze">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="h-px w-8 bg-rose-glaze" />
              {cat.eyebrow}
            </p>
            <h2
              data-reveal
              style={{ ['--delay' as string]: '80ms' }}
              className="mt-3 font-display text-[2.6rem] font-light leading-[1.02] tracking-tight text-ink sm:text-6xl"
            >
              {cat.title} <em className="font-normal text-rose-deep">{cat.accent}</em>
            </h2>
            {cat.note && (
              <p data-reveal style={{ ['--delay' as string]: '140ms' }} className="mt-1 font-script text-3xl text-rose-glaze">
                {cat.note}
              </p>
            )}
            <p data-reveal style={{ ['--delay' as string]: '180ms' }} className="mt-3 max-w-lg text-base leading-relaxed text-ink-soft sm:text-lg">
              {cat.intro}
            </p>
          </div>
          {cat.photo && (
            <div data-reveal="wipe" className={`relative mx-auto w-full max-w-[15rem] sm:max-w-xs ${flip ? 'md:order-1' : ''}`}>
              <div className="group sheen arch aspect-[4/5] overflow-hidden shadow-[0_35px_60px_-35px_rgba(181,83,107,0.6)]">
                <Photo name={cat.photo} />
              </div>
            </div>
          )}
        </div>

        {cat.layout === 'cards' ? (
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {cat.items.map((item, i) => (
              <ServiceCard key={item.name} item={item} i={i} />
            ))}
          </div>
        ) : (
          <div
            data-reveal
            className="relative mt-10 overflow-hidden rounded-[2rem] border border-white bg-gradient-to-br from-blush/80 via-white to-lilac/60 p-6 shadow-[0_24px_50px_-32px_rgba(181,83,107,0.5)] sm:p-9"
          >
            <span className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/70 blur-2xl" />
            <ul className="relative grid gap-x-12 gap-y-3.5 md:grid-cols-2">
              {cat.items.map((item) => (
                <li key={item.name}>
                  <NameAndPrice item={item} />
                </li>
              ))}
            </ul>
          </div>
        )}
        {cat.footnote && <p className="mt-4 text-sm text-ink-soft">{cat.footnote}</p>}
      </Container>
    </section>
  )
}
