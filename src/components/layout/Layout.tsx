import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import StickyBookBar from './StickyBookBar'
import ScrollProgress from '../motion/ScrollProgress'
import { useScrollReveal } from '../../lib/motion'

export default function Layout() {
  const { pathname } = useLocation()
  useScrollReveal(pathname)

  useEffect(() => {
    // Links such as /services#waxing open at that section; every other page opens at the top.
    const target = document.getElementById(window.location.hash.slice(1))
    if (target) target.scrollIntoView({ behavior: 'instant' })
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-porcelain"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <Navbar />
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <StickyBookBar />
    </div>
  )
}
