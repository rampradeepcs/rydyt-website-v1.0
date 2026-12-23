import { useEffect, useRef, type CSSProperties } from 'react'
import { animate, motion, useInView, useReducedMotion } from 'motion/react'
import { asset } from '../lib/asset'
import { STATS } from '../content'
import { EASE } from './Reveal'

/* Helmet positions in the photo, as a percentage of its width and height. */
const TAGS = [
  { name: 'You', note: 'riding sweep', x: 27.8, y: 42, stem: 26, side: 'r', self: true },
  { name: 'Ravi', note: '18 m ahead', x: 47.5, y: 49.5, stem: 34, side: 'l' },
  { name: 'Ram', note: '46 m ahead', x: 56.6, y: 51.3, stem: 132, side: 'l' },
  { name: 'Meera', note: '61 m ahead', x: 59.9, y: 52.2, stem: 84, side: 'r', wide: true },
  { name: 'Arjun', note: '22 m ahead', x: 65.7, y: 49.7, stem: 22, side: 'r' },
]

function Stat({ s }: { s: (typeof STATS)[number] }) {
  const ref = useRef<HTMLElement>(null)
  const seen = useInView(ref, { once: true })
  const reduced = useReducedMotion()
  const final = s.value.toFixed(s.decimals) + s.suffix
  useEffect(() => {
    const el = ref.current
    if (!seen || reduced || !el) return
    const c = animate(0, s.value, {
      duration: 1.4,
      ease: EASE,
      onUpdate: (v) => { el.textContent = v.toFixed(s.decimals) + s.suffix },
    })
    return () => { c.stop(); el.textContent = final }
  }, [seen, reduced, s, final])
  return (
    <div>
      <dt>{s.label}</dt>
      <dd ref={ref}>{final}</dd>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap">
        <div className="hero-copy">
          <h1 aria-label="Ride smarter. Ride together.">
            {['Ride smarter.', 'Ride together.'].map((t, i) => (
              <span className="line" key={t} aria-hidden>
                <motion.span
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.05 + i * 0.09, ease: EASE }}
                >
                  {t}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.div
            className="hero-side"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: EASE }}
          >
            <p>
              Rydyt keeps a motorcycle group on the same route, on the same call and on the
              same map, from the first fuel stop to the last bike home.
            </p>
            <div className="actions">
              <a className="btn btn-red" href="#get">Get the app</a>
              <a className="btn btn-line" href="#ride">Follow a ride</a>
            </div>
          </motion.div>
        </div>

        <motion.figure
          className="convoy"
          initial={{ clipPath: 'inset(100% 0% 0% 0% round 14px)' }}
          animate={{ clipPath: 'inset(0% 0% 0% 0% round 14px)' }}
          transition={{ duration: 1.1, delay: 0.25, ease: EASE }}
        >
          <div className="convoy-stage">
            <img
              src={asset('/assets/blog/e337513f3c51.webp')}
              width={1400}
              height={933}
              alt="Five motorcyclists riding in formation along a mountain valley road, each labelled with their live position"
            />
            <svg viewBox="0 0 900 600" aria-hidden>
              <motion.path
                d="M424 600 C440 540 452 505 464 476 C482 438 500 408 530 366 L535 368 C508 412 492 444 477 480 C466 512 458 545 448 600 Z"
                fill="#e11b22"
                initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
                animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                transition={{ duration: 1.1, delay: 1.1, ease: EASE }}
              />
            </svg>
            {TAGS.map((t, i) => (
              <motion.div
                key={t.name}
                aria-hidden
                className={`tag tag-${t.side}${t.self ? ' tag-self' : ''}${t.wide ? ' tag-wide' : ''}`}
                style={{ left: `${t.x}%`, top: `${t.y}%`, '--stem': `${t.stem}px` } as CSSProperties}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.35 + i * 0.14, ease: EASE }}
              >
                <span className="tag-label"><b>{t.name}</b> <span>{t.note}</span></span>
              </motion.div>
            ))}
          </div>
        </motion.figure>

        <dl className="stats">
          {STATS.map((s) => <Stat key={s.label} s={s} />)}
        </dl>
      </div>
    </section>
  )
}
