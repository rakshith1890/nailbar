import { ButtonLink } from '../ui/Button'

export default function StickyBookBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-charcoal/10 bg-ivory/95 p-3 backdrop-blur md:hidden">
      <ButtonLink to="/book" variant="primary" className="w-full">
        Book Appointment
      </ButtonLink>
    </div>
  )
}
