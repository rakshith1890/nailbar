import { useBranding } from '../../context/BrandingContext'
import { smsHref, telHref } from '../../data/business'
import Container from '../ui/Container'
import { ButtonA, ButtonLink } from '../ui/Button'
import Icon from '../ui/Icon'

export default function CtaBanner() {
  const { branding } = useBranding()
  return (
    <section className="py-10">
      <Container>
        <div
          data-reveal
          className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-ballet via-rose-glaze to-lilac-deep px-6 py-16 text-center sm:px-12 md:py-20"
        >
          <div className="blob left-[-4rem] top-[-4rem] h-72 w-72 bg-white/50" />
          <div className="blob bottom-[-5rem] right-[-3rem] h-80 w-80 bg-lilac" style={{ animationDelay: '-7s' }} />
          <div className="relative">
            <p className="font-script text-4xl text-white drop-shadow-sm">your chair is waiting</p>
            <h2 className="mx-auto mt-2 max-w-2xl font-display text-4xl font-light leading-tight text-ink sm:text-6xl">
              Book in one <em className="font-normal">tap.</em>
            </h2>
            <p className="mx-auto mt-4 max-w-md text-ink/80">
              Call or text us and we will find you a time that suits you.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <ButtonA href={telHref(branding.phone)} variant="ink" className="px-8 text-base">
                <Icon name="phone" className="h-4 w-4" /> Call {branding.phone}
              </ButtonA>
              <ButtonA href={smsHref(branding.phone)} variant="secondary" className="px-8 text-base">
                <Icon name="chat" className="h-4 w-4" /> Text us
              </ButtonA>
              <ButtonLink to="/book" variant="secondary" className="px-8 text-base">
                <Icon name="calendar" className="h-4 w-4" /> Request a time
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
