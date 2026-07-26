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

/** Survives StrictMode remount so the intro only plays once per visit */
let introComplete = false

export default function HomePage() {
  const [ready, setReady] = useState(introComplete)
  const [showLoader, setShowLoader] = useState(!introComplete)
  /** Capture on mount — animate hero only on the first visit with the loader */
  const [playHeroIntro] = useState(!introComplete)

  const onExitStart = useCallback(() => {
    setReady(true)
    document.documentElement.dataset.intro = 'revealing'
  }, [])

  const onLoaderDone = useCallback(() => {
    introComplete = true
    setShowLoader(false)
    document.documentElement.dataset.intro = 'done'
  }, [])

  useLayoutEffect(() => {
    if (introComplete) {
      document.documentElement.dataset.intro = 'done'
      return
    }
    document.documentElement.dataset.intro = 'loading'
    return () => {
      if (!introComplete) {
        delete document.documentElement.dataset.intro
      }
    }
  }, [])

  useLayoutEffect(() => {
    if (!ready || !playHeroIntro) return
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 1100)
    return () => window.clearTimeout(id)
  }, [ready, playHeroIntro])

  return (
    <>
      {showLoader && (
        <Loader onExitStart={onExitStart} onDone={onLoaderDone} />
      )}
      <main>
        <Hero ready={ready} animate={playHeroIntro} />
        <Models />
        <Marques />
        <Performance />
        <Craft />
        <Contact />
      </main>
    </>
  )
}
