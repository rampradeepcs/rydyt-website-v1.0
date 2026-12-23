import { useEffect, useRef } from 'react'
import { useInView, useReducedMotion } from 'motion/react'
import { asset } from '../lib/asset'
import { FEATURES } from '../content'
import Reveal from './Reveal'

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

export default function Features() {
  return (
    <section className="section" id="features">
      <div className="wrap">
        <Reveal className="head">
          <h2>Useful before and after the ride, too</h2>
          <p>Planning, chat, events and bike records live in the same app as the ride itself.</p>
        </Reveal>
        <div className="features">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} className={`feature feature-${i}`} delay={i < 2 ? i * 0.08 : (i - 2) * 0.08}>
              <div className="feature-copy">
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </div>
              <div className="feature-shot">
                {f.src.endsWith('.mp4')
                  ? <Clip src={f.src} label={f.alt} />
                  : <img src={asset(f.src)} alt={f.alt} loading="lazy" />}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
