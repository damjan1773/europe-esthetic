import { useLayoutEffect, useRef, useState } from 'react'
import Photo from './Photo.jsx'
import { Drag } from './Icons.jsx'
// Isti izgled klizača kao u sekciji Rezultati
import styles from './Rezultati.module.css'

const clamp = (v) => Math.min(100, Math.max(0, v))
const PRAG_POKRETA = 6 // px pre nego što odlučimo da li je potez horizontalan

// Jedan primer pre/posle sa klizačem (ponašanje preuzeto iz Rezultati.jsx).
export default function PrePosle({ primer: ex }) {
  const [pos, setPos] = useState(50)
  const sliderRef = useRef(null)
  const drag = useRef(null)

  // Položaj linije ide kroz CSS promenljivu, a clip-path i ručica je čitaju u CSS-u.
  useLayoutEffect(() => {
    sliderRef.current?.style.setProperty('--pos', `${pos}%`)
  }, [pos])

  const posFromEvent = (e) => {
    const r = sliderRef.current.getBoundingClientRect()
    return clamp(((e.clientX - r.left) / r.width) * 100)
  }

  // Prevlačenje bilo gde po slici
  const onDown = (e) => {
    const mouse = e.pointerType === 'mouse'
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, active: mouse }
    if (mouse) {
      e.currentTarget.setPointerCapture(e.pointerId)
      setPos(posFromEvent(e))
    }
  }

  const onMove = (e) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    if (!d.active) {
      const dx = Math.abs(e.clientX - d.x)
      const dy = Math.abs(e.clientY - d.y)
      if (dx > PRAG_POKRETA && dx > dy) {
        d.active = true
        e.currentTarget.setPointerCapture(e.pointerId)
      } else if (dy > PRAG_POKRETA) {
        drag.current = null // vertikalni skrol stranice
        return
      } else {
        return
      }
    }
    setPos(posFromEvent(e))
  }

  const onUp = (e) => {
    const d = drag.current
    if (d && d.id === e.pointerId && !d.active) setPos(posFromEvent(e)) // dodir = skok na tu tačku
    drag.current = null
  }

  const onKey = (e) => {
    const korak = e.shiftKey ? 10 : 5
    const mapa = {
      ArrowLeft: pos - korak,
      ArrowDown: pos - korak,
      ArrowRight: pos + korak,
      ArrowUp: pos + korak,
      Home: 0,
      End: 100,
    }
    if (e.key in mapa) {
      e.preventDefault()
      setPos(clamp(mapa[e.key]))
    }
  }

  return (
    <figure style={{ margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div
        ref={sliderRef}
        className={styles.compare}
        role="slider"
        tabIndex={0}
        aria-label={`Uporedi pre i posle: ${ex.name}`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pos)}
        aria-valuetext={`${Math.round(pos)}% posle`}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={() => (drag.current = null)}
        onKeyDown={onKey}
      >
        <Photo
          className={`${styles.layer} ${styles[`before-${ex.id}`]}`}
          src={ex.before}
          alt={`${ex.name}, pre tretmana`}
          hint="Mesto za fotografiju: stanje pre tretmana"
          label="FOTO PRE · FOTO POSLE"
          labelClassName={styles.placeholderLabel}
        />
        <div className={styles.afterClip}>
          <Photo
            className={`${styles.layer} ${styles[`after-${ex.id}`]}`}
            src={ex.after}
            alt={`${ex.name}, posle tretmana`}
            hint="Mesto za fotografiju: stanje posle tretmana"
            label="FOTO PRE · FOTO POSLE"
            labelClassName={styles.placeholderLabel}
          />
        </div>
        <span className={styles.tagBefore} aria-hidden="true">PRE</span>
        <span className={styles.tagAfter} aria-hidden="true">POSLE</span>
        <div className={styles.line} aria-hidden="true" />
        <div className={styles.handle} aria-hidden="true">
          <Drag size={22} />
        </div>
      </div>
      {/* PLACEHOLDER: opis primera – src/data/rezultati.js */}
      <figcaption className={styles.note} style={{ padding: '0 4px' }} data-placeholder="opis">
        {ex.note}
      </figcaption>
    </figure>
  )
}
