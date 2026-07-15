import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import CustomCursor from './CustomCursor'
import Nav from './Nav'
import Footer from './Footer'
import { useFleet } from '../context/FleetContext'

export default function Layout() {
  const { pathname } = useLocation()
  const { stopMedia } = useFleet()

  useEffect(() => {
    window.scrollTo(0, 0)
    stopMedia()
  }, [pathname, stopMedia])

  return (
    <>
      <CustomCursor />
      <Nav />
      <Outlet />
      <Footer />
    </>
  )
}
