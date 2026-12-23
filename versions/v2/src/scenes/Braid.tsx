import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'

/* Three separate threads that tangle, then lie down side by side as one road. */
const THREADS = [
  { key: 'route', label: 'Maps has the route', y: 70, d: 'M0 70 H400 C490 70 500 310 590 330 S710 90 800 130 S930 262 1010 262 L1600 262' },
  { key: 'plan', label: 'Chat has the plan', y: 210, d: 'M0 210 H400 C470 210 500 60 590 80 S700 345 790 330 S930 280 1010 280 L1600 280' },
  { key: 'voice', label: 'A call has whoever picked up', y: 350, d: 'M0 350 H480 C550 350 540 160 610 180 S700 240 780 220 S930 298 1010 298 L1600 298' },
]

export default function Braid() {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.6'] })
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 26 })
  const draw = useTransform(p, [0, 0.9], [0.04, 1])
  const end = useTransform(p, [0.72, 0.95], [0, 1])

  return (
    <section className="braid">
      <div className="wrap braid-head">
        <h2>Maps knows the way. Chat knows the plan. Nobody knows where Ram is.</h2>
      </div>
      <div className="braid-art" ref={ref}>
        <svg viewBox="0 0 1600 420" role="img" aria-label="Three tangled lines for maps, chat and calls straighten out into a single road">
          <motion.g style={{ opacity: reduced ? 1 : end }}>
            <path d="M1000 246 H1600 V314 H1000Z" className="b-tar" />
            <path d="M1010 280 H1600" className="b-dash" />
          </motion.g>
          {THREADS.map((t) => (
            <motion.path key={t.key} d={t.d} className={`b-line b-${t.key}`} style={{ pathLength: reduced ? 1 : draw }} />
          ))}
          <g className="b-labels">
            {THREADS.map((t) => <text key={t.key} x="112" y={t.y - 16}>{t.label}</text>)}
          </g>
        </svg>
      </div>
      <div className="wrap braid-foot">
        <p className="big">Navigation is built for one driver. Rydyt is built for the group.</p>
        <p>The route, the voice call and every rider’s position sit on the same screen. You stop juggling three apps with gloves on, and you always know who is behind you.</p>
      </div>
    </section>
  )
}
