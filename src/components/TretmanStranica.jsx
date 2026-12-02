import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import PrePosle from './PrePosle.jsx'
import { EASE } from './Reveal.jsx'
import SectionLabel from './SectionLabel.jsx'
import { Calendar, ChevronLeft, Clock } from './Icons.jsx'
import { primeri } from '../data/rezultati.js'
import styles from './TretmanStranica.module.css'

// Stranica jednog tretmana: opis, trajanje i rezultati klijentkinja.
export default function TretmanStranica({ tretman, onClose }) {
  const nazad = useRef(null)
  const rezultati = primeri.filter((p) => tretman.rezultati.includes(p.id))

  useEffect(() => {
    const prethodniFokus = document.activeElement
    nazad.current?.focus({ preventScroll: true })
    return () => {
      // Posle zatvaranja fokus se vraća na karticu sa koje se krenulo
      requestAnimationFrame(() => prethodniFokus?.focus?.({ preventScroll: true }))
    }
  }, [])

  useEffect(() => {
    const naTaster = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', naTaster)
    return () => window.removeEventListener('keydown', naTaster)
  }, [onClose])

  return (
    <motion.div
      className={styles.page}
      role="dialog"
      aria-modal="true"
      aria-labelledby="tretman-naslov"
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 32 }}
      transition={{ duration: 0.35, ease: EASE }}
    >
      <div className={styles.top}>
        <button ref={nazad} type="button" className={`${styles.back} tap`} onClick={onClose}>
          <ChevronLeft size={18} />
          <span>Tretmani</span>
        </button>
      </div>

      <header className={styles.header}>
        <SectionLabel>TRETMAN</SectionLabel>
        <h2 id="tretman-naslov" className={styles.title}>{tretman.name}</h2>
        <p className={styles.lead}>{tretman.desc}</p>
      </header>

      {/* PLACEHOLDER: trajanje – src/data/tretmani.js */}
      <dl className={styles.facts}>
        <div className={styles.fact}>
          <dt>
            <Clock size={14} />
            <span>Trajanje</span>
          </dt>
          <dd data-placeholder={tretman.time.startsWith('XX') ? 'trajanje' : undefined}>{tretman.time}</dd>
        </div>
      </dl>

      <section className={styles.about}>
        <h3 className={styles.subtitle}>O tretmanu</h3>
        {/* PLACEHOLDER: duži opis – polje `about` u src/data/tretmani.js */}
        {/* `about` je jedan pasus (tekst) ili više njih (niz) */}
        {[tretman.about ?? '[Detaljniji opis tretmana: kome je namenjen, kako izgleda i nega posle tretmana]']
          .flat()
          .map((pasus) => (
            <p key={pasus} data-placeholder={tretman.about ? undefined : 'opis'}>{pasus}</p>
          ))}
        {tretman.odeljci?.map((o) => (
          <div key={o.naslov} className={o.istaknuto ? styles.note : undefined}>
            <h4 className={styles.stepsTitle}>{o.naslov}</h4>
            {o.tekst.map((pasus) => (
              <p key={pasus}>{pasus}</p>
            ))}
            {o.lista && (
              <>
                <h5 className={styles.listTitle}>{o.listaNaslov}</h5>
                <ul className={styles.tags}>
                  {o.lista.map((stavka) => (
                    <li key={stavka}>{stavka}</li>
                  ))}
                </ul>
              </>
            )}
          </div>
        ))}
        {tretman.koraci && (
          <>
            <h4 className={styles.stepsTitle}>Kako se radi</h4>
            <ol className={styles.steps}>
              {tretman.koraci.map((korak, i) => (
                <li key={korak}>
                  <span className={styles.stepNum} aria-hidden="true">{i + 1}</span>
                  <span>{korak}</span>
                </li>
              ))}
            </ol>
          </>
        )}
      </section>

      <section className={styles.results}>
        <div className={styles.resultsHead}>
          <SectionLabel tone="dark">REZULTATI</SectionLabel>
          <h3 className={styles.resultsTitle}>Pre i posle</h3>
          {rezultati.length > 0 && <p>Prevucite liniju levo i desno da uporedite.</p>}
        </div>
        {rezultati.length > 0 ? (
          rezultati.map((p) => <PrePosle key={p.id} primer={p} />)
        ) : (
          <p className={styles.empty} data-placeholder="rezultati">
            [Fotografije rezultata za ovaj tretman]
          </p>
        )}
      </section>

      <div className={styles.actions}>
        <a href="#kontakt" className={`${styles.cta} tap`}>
          <Calendar size={18} strokeWidth={1.7} />
          <span>Zakaži termin</span>
        </a>
      </div>
    </motion.div>
  )
}
