import Photo from '../ui/Photo'
import { drinks, drinksLimit } from '../../data/business'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import Icon from '../ui/Icon'

export default function SipAndPolish() {
  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      <div className="absolute inset-0 bg-gradient-to-br from-lilac via-[#efe6f5] to-blush" />
      <div className="blob right-0 top-0 h-80 w-80 bg-white/70" />
      <Container className="relative grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
        <SectionHeading
          eyebrow="Sip & polish"
          title="Drinks are"
          accent="on us."
          note="cheers, darling"
          description="Complimentary cocktails, wine, champagne, frozen margaritas, soft drinks, juice and water while you're pampered. Two drinks per guest, on the house."
        />

        <div
          data-reveal
          className="glass relative mx-auto w-full max-w-xl rounded-[2rem] p-6 sm:p-9"
        >
          <div className="group absolute -right-4 -top-16 w-32 rotate-[8deg] sm:-right-10 sm:w-40">
            <div className="sheen rounded-[1rem] bg-white p-1.5 pb-6 shadow-[0_25px_50px_-25px_rgba(59,47,63,0.5)]">
              <div className="aspect-square overflow-hidden rounded-[0.7rem]">
                <Photo name="drinks" label={false} />
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between border-b border-ink/10 pb-5 pr-24 sm:pr-28">
            <p className="whitespace-nowrap font-display text-2xl italic text-ink sm:text-3xl">The bar menu</p>
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/80 text-rose-deep">
              <Icon name="glass" className="h-6 w-6" />
            </span>
          </div>

          {drinks
            .filter((g) => g.feature)
            .map((g) => (
              <div key={g.group}>
                <h3 className="mt-6 text-[0.7rem] font-medium uppercase tracking-[0.26em] text-rose-deep">{g.group}</h3>
                <ul className="mt-3 grid gap-x-6 gap-y-1.5 text-ink sm:grid-cols-2">
                  {g.items.map((d) => (
                    <li key={d} className="flex items-baseline gap-2">
                      <span className="text-rose-glaze">✦</span> {d}
                    </li>
                  ))}
                </ul>
              </div>
            ))}

          <ul className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {drinks
              .filter((g) => !g.feature)
              .map((g) => {
                const single = g.items.length === 1 && g.items[0] === g.group
                return (
                  <li
                    key={g.group}
                    className="rounded-[1.25rem] border border-white/80 bg-white/55 px-4 py-3 transition-colors duration-300 hover:bg-white/85"
                  >
                    <h3 className="text-[0.65rem] font-medium uppercase tracking-[0.24em] text-rose-deep">{g.group}</h3>
                    <p className="mt-1 text-sm leading-snug text-ink">
                      {single ? <span className="font-script text-xl text-ink-soft">on the house</span> : g.items.join(' · ')}
                    </p>
                  </li>
                )
              })}
          </ul>

          <p className="mt-7 rounded-full bg-white/70 px-4 py-2 text-center text-xs text-ink-soft">
            Complimentary · {drinksLimit.toLowerCase()}
          </p>
        </div>
      </Container>
    </section>
  )
}
