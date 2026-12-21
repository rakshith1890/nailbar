import Hero from '../components/home/Hero'
import PhotoScroll from '../components/home/PhotoScroll'
import Marquee from '../components/home/Marquee'
import WhatToBook from '../components/home/WhatToBook'
import SipAndPolish from '../components/home/SipAndPolish'
import Promises from '../components/home/Promises'
import GalleryPeek from '../components/home/GalleryPeek'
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
      <SipAndPolish />
      <Promises />
      <GalleryPeek />
      <CtaBanner />
    </>
  )
}
