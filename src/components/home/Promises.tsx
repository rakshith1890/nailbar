import { promises } from '../../data/business'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import Icon from '../ui/Icon'

export default function Promises() {
  return (
    <section className="py-20 md:py-28">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="Our promise"
          title="Pretty, healthy,"
          accent="spotless."
          description="Four things you can count on every single visit."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {promises.map((p, i) => (
            <div
              key={p.title}
              data-reveal
              style={{ ['--delay' as string]: `${i * 110}ms` }}
              className="group rounded-[2rem] border border-ink/5 bg-white/70 p-7 text-center transition-all duration-500 hover:-translate-y-1.5 hover:bg-white hover:shadow-[0_30px_60px_-35px_rgba(181,83,107,0.5)]"
            >
              <span className="btn-jelly mx-auto flex h-16 w-16 items-center justify-center rounded-full transition-transform duration-500 group-hover:rotate-[10deg] group-hover:scale-110">
                <Icon name={p.icon} className="h-7 w-7" />
              </span>
              <h3 className="mt-5 font-display text-2xl text-ink">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{p.body}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
