import { motion } from 'framer-motion'
import Reveal, { MARGINA } from './Reveal.jsx'
import SectionLabel from './SectionLabel.jsx'
import { ArrowUpRight, Sparkle } from './Icons.jsx'
import { tretmani } from '../data/tretmani.js'
import { izBlura } from './Hero.jsx'
import styles from './Tretmani.module.css'

// Tretmani se redom izoštre iz blura kad lista uđe u ekran (bez pomeranja, kao na prvoj strani)
const lista = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } }
const stavka = izBlura(8, 0.8)

export default function Tretmani() {
  return (
    <section id="tretmani" className={styles.section} aria-labelledby="tretmani-naslov">
      <Reveal as="header" className={styles.header}>
        <SectionLabel>TRETMANI</SectionLabel>
        <h2 id="tretmani-naslov" className={styles.title}>
          Nega prilagođena baš vama
        </h2>
        <p className={styles.lead}>
          Izaberite tretman za opis, trajanje i rezultate. Tačan plan pravimo zajedno, na prvom terminu.
        </p>
      </Reveal>

      <motion.ul
        className={styles.list}
        variants={lista}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2, margin: MARGINA }}
      >
        {tretmani.map((t) => (
          <motion.li key={t.id} variants={stavka}>
            {/* Ceo red otvara stranicu tretmana */}
            <a href={`#tretman/${t.id}`} className={`${styles.item} tap`}>
              <span className={styles.mark}>
                <Sparkle size={22} />
              </span>
              <span className={styles.name}>{t.name}</span>
              <span className={styles.arrow}>
                <ArrowUpRight size={17} />
              </span>
            </a>
          </motion.li>
        ))}
      </motion.ul>
    </section>
  )
}
