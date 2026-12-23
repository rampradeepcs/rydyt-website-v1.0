import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react'
import { useReducedMotion } from 'motion/react'

const HOLD_MS = 1300
/* Each rider: bearing in degrees, start and end distance from centre. */
const PACK = [
  { name: 'Arjun', a: -58, far: 372, near: 236 },
  { name: 'Meera', a: -38, far: 330, near: 214 },
  { name: 'Ravi', a: -84, far: 300, near: 218 },
  { name: 'Kiran', a: -12, far: 366, near: 206 },
  { name: 'Joe', a: -112, far: 350, near: 220 },
]

export default function Sos() {
  const [sent, setSent] = useState(false)
  const ring = useRef<SVGCircleElement>(null)
  const raf = useRef(0)
  const started = useRef(0)
  const reduced = useReducedMotion()

  const cancel = useCallback(() => {
    cancelAnimationFrame(raf.current)
    started.current = 0
    ring.current?.setAttribute('stroke-dashoffset', '1')
  }, [])

  const begin = useCallback(() => {
    if (sent || started.current) return
    started.current = performance.now()
    const tick = (now: number) => {
      const f = Math.min(1, (now - started.current) / HOLD_MS)
      ring.current?.setAttribute('stroke-dashoffset', String(1 - f))
      if (f < 1) raf.current = requestAnimationFrame(tick)
      else { started.current = 0; setSent(true) }
    }
    raf.current = requestAnimationFrame(tick)
  }, [sent])

  useEffect(() => {
    window.addEventListener('pointerup', cancel)
    return () => { window.removeEventListener('pointerup', cancel); cancelAnimationFrame(raf.current) }
  }, [cancel])

  const down = (e: KeyboardEvent) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!e.repeat) begin() } }
  const up = (e: KeyboardEvent) => { if (e.key === ' ' || e.key === 'Enter') cancel() }
  /* Screen readers send a plain click with no pointer behind it. */
  const click = (e: MouseEvent) => { if (e.detail === 0) setSent(true) }

  return (
    <section className={sent ? 'sos is-sent' : 'sos'} id="sos">
      <div className="wrap sos-grid">
        <div className="sos-copy">
          <p className="when">3:37 am</p>
          <h2>{sent ? 'Everyone is turning around.' : 'Ram is down.'}</h2>
          <p>A low-speed fall at the back, on a road with no street lights. An SOS shares Ram’s location with the whole group, so the people who can help first are the ones already on the road.</p>
          <p className="sos-status" role="status">
            {sent ? 'SOS sent. Five riders have Ram’s location.' : 'Hold the button to see what the group sees.'}
          </p>
          {sent && <button className="quiet" onClick={() => { setSent(false); cancel() }}>Start again</button>}
        </div>
        <div>
          <div className="sos-art">
          <svg viewBox="-420 -420 840 560" role="img" aria-label={sent ? 'Five riders heading back to the rider who fell' : 'Five riders moving away from the rider who fell'}>
            {[140, 220, 300, 380].map((r) => <circle key={r} r={r} className="s-ring" />)}
            <path className="s-road" d="M-40 140 C-20 60 -30 30 0 0 C50 -60 30 -160 90 -220 S250 -300 300 -420" />
            <path className="s-road-dash" d="M-40 140 C-20 60 -30 30 0 0 C50 -60 30 -160 90 -220 S250 -300 300 -420" />
            {[0, 1, 2].map((i) => <circle key={i} r="120" className="s-wave" style={{ animationDelay: `${i * 0.7}s` }} />)}
            {PACK.map((r, i) => {
              const d = sent ? r.near : r.far
              const rad = (r.a * Math.PI) / 180
              const x = Math.cos(rad) * d
              const y = Math.sin(rad) * d
              return (
                <g key={r.name} className="s-rider" style={{ transform: `translate(${x}px, ${y}px)`, transitionDelay: sent && !reduced ? `${0.25 + i * 0.13}s` : '0s' }}>
                  <g className="s-arrow" style={{ transform: `rotate(${r.a + (sent ? -90 : 90)}deg)`, transitionDelay: sent && !reduced ? `${i * 0.13}s` : '0s' }}>
                    <path d="M0-19 L13 14 L0 7 L-13 14Z" />
                  </g>
                  <text x="22" y="6">{r.name}</text>
                </g>
              )
            })}
          </svg>
          <button className="sos-btn" aria-label="Hold to send a demo SOS" onPointerDown={begin} onKeyDown={down} onKeyUp={up} onBlur={cancel} onClick={click} onContextMenu={(e) => e.preventDefault()}>
            <svg viewBox="0 0 200 200" aria-hidden>
              <circle cx="100" cy="100" r="92" className="k-track" />
              <circle ref={ring} cx="100" cy="100" r="92" className="k-fill" pathLength={1} strokeDasharray="1" strokeDashoffset="1" transform="rotate(-90 100 100)" />
            </svg>
            <span>{sent ? 'Sent' : 'Hold'}</span>
          </button>
          </div>
          <p className="sos-note">This is a demo. Nothing is sent.</p>
        </div>
      </div>
    </section>
  )
}
