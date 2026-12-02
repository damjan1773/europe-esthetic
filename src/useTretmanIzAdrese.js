import { useCallback, useEffect, useRef, useState } from 'react'
import { nadjiTretman } from './data/tretmani.js'

const PREFIKS = '#tretman/'

function procitaj() {
  const { hash } = window.location
  return hash.startsWith(PREFIKS) ? nadjiTretman(hash.slice(PREFIKS.length)) : null
}

// Otvorena stranica tretmana se čita iz adrese (#tretman/<id>), pa dugme "nazad"
// na telefonu zatvara stranicu, a link na tretman može da se pošalje klijentkinji.
export default function useTretmanIzAdrese() {
  const [tretman, setTretman] = useState(procitaj)
  // true kad u istoriji pre ove stranice postoji prethodni korak na sajtu
  const imaPrethodni = useRef(false)

  useEffect(() => {
    const naPromenu = () => {
      imaPrethodni.current = true
      setTretman(procitaj())
    }
    window.addEventListener('hashchange', naPromenu)
    return () => window.removeEventListener('hashchange', naPromenu)
  }, [])

  const zatvori = useCallback(() => {
    if (imaPrethodni.current) {
      window.history.back()
      return
    }
    // Stranica otvorena direktno preko linka: ostajemo na sajtu, kod liste tretmana.
    window.history.replaceState(null, '', '#tretmani')
    setTretman(null)
    document.documentElement.style.overflow = ''
    document.getElementById('tretmani')?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return { tretman, zatvori }
}
