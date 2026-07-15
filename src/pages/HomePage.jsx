import { useCallback, useLayoutEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Loader from '../components/Loader'
import Hero from '../components/Hero'
import Models from '../components/Models'
import Marques from '../components/Marques'
import Performance from '../components/Performance'
import Craft from '../components/Craft'
import Contact from '../components/Contact'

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
      <main>
        <Hero ready={ready} />
        <Models />
        <Marques />
        <Performance />
        <Craft />
        <Contact />
      </main>
    </>
  )
}
