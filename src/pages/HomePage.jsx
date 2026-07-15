import { useCallback, useLayoutEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Loader from '../components/Loader'
import CustomCursor from '../components/CustomCursor'
import Nav from '../components/Nav'
import Hero from '../components/Hero'
import Models from '../components/Models'
import Marques from '../components/Marques'
import Performance from '../components/Performance'
import Craft from '../components/Craft'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

gsap.registerPlugin(ScrollTrigger)

export default function HomePage() {
  const [ready, setReady] = useState(false)
  const [showLoader, setShowLoader] = useState(true)

  const onLoaderDone = useCallback(() => {
    setShowLoader(false)
    setReady(true)
  }, [])

  useLayoutEffect(() => {
    ScrollTrigger.refresh()
  }, [ready])

  return (
    <>
      {showLoader && <Loader onDone={onLoaderDone} />}
      <CustomCursor />
      <Nav />
      <main>
        <Hero ready={ready} />
        <Models />
        <Marques />
        <Performance />
        <Craft />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
