import Hero from '../components/home/Hero'
import Marquee from '../components/home/Marquee'
import WhatToBook from '../components/home/WhatToBook'
import Signatures from '../components/home/Signatures'
import SipAndPolish from '../components/home/SipAndPolish'
import Promises from '../components/home/Promises'
import GalleryPeek from '../components/home/GalleryPeek'
import LoveNotes from '../components/home/LoveNotes'
import CtaBanner from '../components/home/CtaBanner'

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <WhatToBook />
      <LoveNotes />
      <Signatures />
      <SipAndPolish />
      <Promises />
      <GalleryPeek />
      <CtaBanner />
    </>
  )
}
