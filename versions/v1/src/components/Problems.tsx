import { motion } from 'motion/react'
import { asset } from '../lib/asset'
import { PROBLEMS } from '../content'
import Reveal, { EASE } from './Reveal'

export default function Problems() {
  return (
    <section className="section problems">
      <div className="wrap problems-grid">
        <Reveal className="problems-intro">
          <h2>Group rides come apart in predictable ways</h2>
          <p>Rydyt is built around the five moments when a group usually loses touch.</p>
          <img src={asset('/assets/blog/7e4c334f77d2.webp')} alt="Riders strung out along a wet mountain road in the monsoon" loading="lazy" />
        </Reveal>
        <ul className="problems-list">
          {PROBLEMS.map((p) => (
            <motion.li
              key={p.pain}
              initial="off"
              whileInView="on"
              viewport={{ once: true, margin: '0px 0px -18% 0px' }}
            >
              <motion.i
                aria-hidden
                variants={{ off: { scaleX: 0 }, on: { scaleX: 1 } }}
                transition={{ duration: 0.9, ease: EASE }}
              />
              <p className="pain">{p.pain}</p>
              <motion.p
                className="fix"
                variants={{ off: { opacity: 0, x: -16 }, on: { opacity: 1, x: 0 } }}
                transition={{ duration: 0.6, delay: 0.25, ease: EASE }}
              >
                {p.fix}
              </motion.p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
