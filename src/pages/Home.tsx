import Hero from '../components/home/Hero'
import ServicesTeaser from '../components/home/ServicesTeaser'
import GalleryTeaser from '../components/home/GalleryTeaser'
import Testimonials from '../components/home/Testimonials'
import CtaBanner from '../components/home/CtaBanner'

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesTeaser />
      <GalleryTeaser />
      <Testimonials />
      <CtaBanner />
    </>
  )
}
