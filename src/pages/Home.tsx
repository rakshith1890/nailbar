import Hero from '../components/home/Hero'
import PhotoScroll from '../components/home/PhotoScroll'
import Marquee from '../components/home/Marquee'
import WhatToBook from '../components/home/WhatToBook'
import Promises from '../components/home/Promises'
import LoveNotes from '../components/home/LoveNotes'
import CtaBanner from '../components/home/CtaBanner'

export default function Home() {
  return (
    <>
      <Hero />
      <PhotoScroll />
      <Marquee />
      <WhatToBook />
      <LoveNotes />
      <Promises />
      <CtaBanner />
    </>
  )
}
