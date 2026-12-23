import { useEffect, useRef } from 'react'
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { asset } from '../lib/asset'
import { FEATURES, LEAD_QUOTE, POSTS, QUOTES, STATS } from '../content'

function Clip({ src, label }: { src: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const inView = useInView(ref, { amount: 0.2 })
  const reduced = useReducedMotion()
  useEffect(() => {
    if (inView && !reduced) ref.current?.play().catch(() => {})
    else ref.current?.pause()
  }, [inView, reduced])
  return <video ref={ref} src={asset(src)} muted loop playsInline preload="metadata" aria-label={label} />
}

/* Five phones parked in a staggered row, like bikes outside a chai stall. */
const LEAN = [70, 0, 110, 30, 90]

function Phone({ f, i }: { f: (typeof FEATURES)[number]; i: number }) {
  const ref = useRef<HTMLLIElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [LEAN[i] + 70, LEAN[i] - 70])
  return (
    <li ref={ref}>
      <motion.div style={{ y: reduced ? LEAN[i] : y }}>
        {f.src.endsWith('.mp4') ? <Clip src={f.src} label={f.alt} /> : <img src={asset(f.src)} alt={f.alt} loading="lazy" />}
        <h3>{f.title}</h3>
        <p>{f.body}</p>
      </motion.div>
    </li>
  )
}

export default function Home() {
  return (
    <>
      <section className="plates">
        <div className="wrap">
          <h2>Home, and already planning the next one</h2>
          <dl>
            {STATS.map((s, i) => (
              <motion.div
                key={s.label}
                className="plate"
                initial={{ opacity: 0, y: 60, rotate: i % 2 ? 5 : -5 }}
                whileInView={{ opacity: 1, y: 0, rotate: [-2, 1.4, -1, 2, -1.6][i] }}
                viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                transition={{ type: 'spring', stiffness: 150, damping: 13, delay: i * 0.08 }}
              >
                <dt>{s.label}</dt>
                <dd><i aria-hidden>IND</i>{s.value.toFixed(s.decimals)}{s.suffix}</dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </section>

      <section className="riders" id="riders">
        <div className="wrap">
          <figure className="lead">
            <img src={asset('/assets/blog/dc54729e2c1b.webp')} alt="Five riders on a lakeside road in low sun" loading="lazy" />
            <div>
              <blockquote>{LEAD_QUOTE.quote}</blockquote>
              <figcaption><b>{LEAD_QUOTE.name}</b>, {LEAD_QUOTE.city}</figcaption>
            </div>
          </figure>
          <div className="quotes">
            {QUOTES.slice(0, 3).map((q) => (
              <figure key={q.name}>
                <img src={asset(q.img)} alt="" width={56} height={56} loading="lazy" />
                <blockquote>{q.quote}</blockquote>
                <figcaption><b>{q.name}</b>, {q.city}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="week">
        <div className="wrap week-head">
          <h2>For the other six days</h2>
          <p>Plan it, talk about it, fix the bike, then look back at where you went.</p>
        </div>
        <ul className="phones">
          {FEATURES.map((f, i) => <Phone key={f.title} f={f} i={i} />)}
        </ul>
      </section>

      <section className="stories" id="stories">
        <div className="wrap">
          <h2>Chai stop reading</h2>
          <ul>
            {POSTS.map((p) => (
              <li key={p.slug}>
                <a href={`blog-${p.slug}.html`}>
                  <img src={asset(p.img)} alt="" loading="lazy" />
                  <span><b>{p.title}</b>{p.category}</span>
                </a>
              </li>
            ))}
          </ul>
          <a className="btn btn-line" href="blog.html">Read all stories</a>
        </div>
      </section>
    </>
  )
}
