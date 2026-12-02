import { useEffect } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import Hero from './components/Hero.jsx'
import Tatjana from './components/Tatjana.jsx'
import Tretmani from './components/Tretmani.jsx'
// Sekcija Rezultati (pre/posle) je privremeno isključena (fajl ostaje u src/components/Rezultati.jsx);
// rezultati se sada vide na stranici pojedinačnog tretmana.
// import Rezultati from './components/Rezultati.jsx'
// Sekcija Kamuflaža je privremeno skrivena (fajl ostaje u src/components/Kamuflaza.jsx).
// Za vraćanje: import Kamuflaza from './components/Kamuflaza.jsx' i <Kamuflaza onOpenKategorija={() => {}} /> posle <Tretmani />
// (uz to uskladiti nazive usluga u toj sekciji sa src/data/tretmani.js).
import Utisci from './components/Utisci.jsx'
import Kontakt from './components/Kontakt.jsx'
import PillNav from './components/PillNav.jsx'
import TretmanStranica from './components/TretmanStranica.jsx'
import useTretmanIzAdrese from './useTretmanIzAdrese.js'

export default function App() {
  const { tretman, zatvori } = useTretmanIzAdrese()
  const otvorenTretman = tretman !== null

  // Dok je stranica tretmana otvorena, sajt ispod nje se ne skroluje.
  useEffect(() => {
    if (!otvorenTretman) return
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [otvorenTretman])

  return (
    // reducedMotion="user": uz prefers-reduced-motion nema pomeranja ni layout animacija
    <MotionConfig reducedMotion="user">
      <main inert={otvorenTretman}>
        <Hero />
        <Tretmani />
        {/* <Rezultati /> */}
        <Utisci />
        <Tatjana />
        <Kontakt />
      </main>
      <div inert={otvorenTretman}>
        <PillNav />
      </div>
      <AnimatePresence>
        {tretman && <TretmanStranica key={tretman.id} tretman={tretman} onClose={zatvori} />}
      </AnimatePresence>
    </MotionConfig>
  )
}
