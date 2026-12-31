import { useEffect } from 'react'
import { Outlet, useLocation, useMatch } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import TribuneBackground from '../ui/TribuneBackground'
import WhatsAppButton from '../ui/WhatsAppButton'

export default function Layout() {
  const { pathname } = useLocation()
  const isPlayerGallery = useMatch('/futbolistas')
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname])

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-ink"
      >
        Saltar al contenido
      </a>
      <TribuneBackground />
      <Header />
      <main id="contenido" className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton className={isPlayerGallery ? 'max-[1360px]:hidden' : ''} />
    </div>
  )
}
