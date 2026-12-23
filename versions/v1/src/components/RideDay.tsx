import { useCallback, useEffect, useRef, useState } from 'react'
import { useMotionValueEvent, useReducedMotion, useScroll, useSpring } from 'motion/react'
import { asset } from '../lib/asset'
import { CHAPTERS } from '../content'

const ROUTE =
  'M60 482 C130 472 150 402 215 394 S300 432 345 382 S330 302 380 292 S420 342 455 317 S430 237 480 224 S560 252 590 202 S620 112 700 94'

const RIDERS = ['Arjun', 'Meera', 'Kiran', 'Ravi', 'Joe', 'Ram']

const T = 0.026 // spacing of a tight formation, as a fraction of the route
/* One row per chapter: each rider's position along the route, front to back. */
const POSITIONS = [
  [0.17, 0.17 - T, 0.17 - 2 * T, 0.17 - 3 * T, 0.17 - 4 * T, 0.17 - 5 * T],
  [0.34, 0.34 - T, 0.34 - 2 * T, 0.34 - 3 * T, 0.34 - 4 * T, 0.34 - 5 * T],
  [0.58, 0.58 - T, 0.58 - 2 * T, 0.58 - 3 * T, 0.43, 0.405],
  [0.7, 0.7 - T, 0.7 - 2 * T, 0.7 - 3 * T, 0.7 - 4 * T, 0.7 - 5 * T],
  [0.86, 0.86 - T, 0.86 - 2 * T, 0.86 - 3 * T, 0.755, 0.722],
  [1, 1 - T, 1 - 2 * T, 1 - 3 * T, 1 - 4 * T, 1 - 5 * T],
]
const SPREAD = [0.4, 0.6, 2.4, 0.7, 1.8, 0.2] // km, first bike to last
const TOTAL_KM = 548
const PHONE = '(max-width: 899px)'

/* Altitude along the route, metres. Illustrative. */
const ALT = [280, 290, 320, 360, 420, 520, 640, 790, 930, 1040, 1010, 900, 760, 620, 500, 420, 360, 310, 270, 240, 220]
const altX = (i: number) => (i / (ALT.length - 1)) * 760
const altY = (m: number) => 86 - (m / 1100) * 76
const ALT_LINE = ALT.map((m, i) => `${i ? 'L' : 'M'}${altX(i).toFixed(1)} ${altY(m).toFixed(1)}`).join(' ')

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))
const lerp = (a: number, b: number, f: number) => a + (b - a) * f
const hold = (f: number) => { const x = clamp((f - 0.15) / 0.7, 0, 1); return x * x * (3 - 2 * x) }

export default function RideDay() {
  const listRef = useRef<HTMLOListElement>(null)
  const routeRef = useRef<SVGPathElement>(null)
  const doneRef = useRef<SVGPathElement>(null)
  const riderRefs = useRef<(SVGGElement | null)[]>([])
  const altRef = useRef<SVGGElement>(null)
  const kmRef = useRef<HTMLElement>(null)
  const spreadRef = useRef<HTMLElement>(null)
  const altTextRef = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)
  const reduced = useReducedMotion()

  /* On phones the map covers the top half, so read progress from the text area below it. */
  const [line, setLine] = useState<'0.5' | '0.8'>(() => (window.matchMedia(PHONE).matches ? '0.8' : '0.5'))
  useEffect(() => {
    const mq = window.matchMedia(PHONE)
    const onChange = () => setLine(mq.matches ? '0.8' : '0.5')
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const { scrollYProgress } = useScroll({ target: listRef, offset: [`start ${line}`, `end ${line}`] })
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.0005 })

  const draw = useCallback((progress: number) => {
    const route = routeRef.current
    if (!route) return
    const n = CHAPTERS.length
    let t = clamp(progress * n - 0.5, 0, n - 1)
    if (reduced) t = Math.round(t)
    const i = Math.min(Math.floor(t), n - 2)
    const f = hold(t - i)
    const len = route.getTotalLength()
    const pos = RIDERS.map((_, r) => lerp(POSITIONS[i][r], POSITIONS[i + 1][r], f))

    pos.forEach((p, r) => {
      const at = clamp(p, 0, 1) * len
      const a = route.getPointAtLength(Math.max(0, at - 1))
      const b = route.getPointAtLength(Math.min(len, at + 1))
      const d = Math.hypot(b.x - a.x, b.y - a.y) || 1
      const side = r % 2 ? 7 : -7 // staggered formation
      const x = (a.x + b.x) / 2 - ((b.y - a.y) / d) * side
      const y = (a.y + b.y) / 2 + ((b.x - a.x) / d) * side
      riderRefs.current[r]?.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)})`)
    })
    doneRef.current?.setAttribute('stroke-dashoffset', String(1 - pos[0]))

    const ai = clamp(pos[0], 0, 1) * (ALT.length - 1)
    const a0 = Math.min(Math.floor(ai), ALT.length - 2)
    const alt = lerp(ALT[a0], ALT[a0 + 1], ai - a0)
    altRef.current?.setAttribute('transform', `translate(${(pos[0] * 760).toFixed(1)} ${altY(alt).toFixed(1)})`)

    if (kmRef.current) kmRef.current.textContent = `${Math.round(TOTAL_KM * (1 - pos[0]))} km`
    if (spreadRef.current) spreadRef.current.textContent = `${lerp(SPREAD[i], SPREAD[i + 1], f).toFixed(1)} km`
    if (altTextRef.current) altTextRef.current.textContent = `${Math.round(alt)} m`
    setActive(Math.round(t))
  }, [reduced])

  useMotionValueEvent(smooth, 'change', draw)
  useEffect(() => draw(smooth.get()), [draw, smooth])

  const c = CHAPTERS[active]

  return (
    <section className="section ride" id="ride">
      <div className="wrap ride-head">
        <h2>Follow six riders for a day</h2>
        <p>Scroll to move the group from Salem to Vellore. The ride is an example; the alerts are what each rider sees.</p>
      </div>

      <div className="wrap ride-grid">
        <div className="ride-sticky">
          <div className={`ride-panel scene-${active} tone-${c.tone}`}>
            <div className="ride-top">
              <div className="sign">
                <span>Vellore</span>
                <b ref={kmRef}>548 km</b>
              </div>
              <dl>
                <div><dt>Time</dt><dd>{c.time}</dd></div>
                <div className="spread"><dt>Group spread</dt><dd ref={spreadRef}>0.4 km</dd></div>
                <div><dt>Altitude</dt><dd ref={altTextRef}>280 m</dd></div>
              </dl>
            </div>

            <svg className="ride-map" viewBox="0 0 760 560" role="img" aria-label="Map of the example route from Salem to Vellore with six riders moving along it">
              <defs>
                <pattern id="rain" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(18)">
                  <path d="M4 0v8" stroke="#2f6f9f" strokeWidth="2" strokeLinecap="round" />
                </pattern>
              </defs>
              <path className="m-water" d="M-500 330 L-10 300 C60 290 90 330 150 322 S230 250 210 190 S130 90 200 -300 L-500 -300Z" />
              <g className="m-contour">
                <path d="M400 268c-42 10-62 52-30 86 34 36 104 22 126-18 24-44-40-82-96-68Z" />
                <path d="M392 236c-72 16-100 86-52 140 56 60 176 38 208-32 32-76-62-130-156-108Z" />
                <path d="M384 200c-106 22-146 128-74 204 80 82 250 54 294-50 44-108-92-184-220-154Z" />
              </g>
              <g className="m-road">
                <path d="M-300 420 L120 455 L560 860" /><path d="M215 394 L190 300 L250 200 L330 130 L340 -300" />
                <path d="M345 382 L420 450 L560 470 L1100 430" /><path d="M420 450 L400 860" />
                <path d="M480 224 L430 150 L330 130" /><path d="M590 202 L680 250 L1100 260" />
                <path d="M680 250 L650 350 L560 470" /><path d="M590 202 L540 100 L560 -300" />
                <path d="M700 94 L1100 40" /><path d="M700 94 L650 -300" /><path d="M60 482 L30 860" /><path d="M60 482 L-300 500" />
                <path d="M650 350 L1100 350" /><path d="M560 470 L590 860" />
              </g>
              <ellipse className="m-rain" cx="545" cy="222" rx="120" ry="78" fill="url(#rain)" />

              <path className="m-route-base" d={ROUTE} />
              <path ref={routeRef} className="m-route" d={ROUTE} />
              <path ref={doneRef} className="m-done" d={ROUTE} pathLength={1} strokeDasharray="1" strokeDashoffset="1" />

              <g className="m-place" transform="translate(60 482)"><circle r="8" /><text x="0" y="32" textAnchor="middle">Salem</text></g>
              <g className="m-place" transform="translate(700 94)"><circle r="8" /><text x="0" y="-22" textAnchor="middle">Vellore</text></g>

              <g className="m-pin pin-fuel" transform="translate(345 382)"><path d="M0 0v-46" /><g transform="translate(-52 -78)"><rect width="104" height="32" rx="7" /><text x="52" y="22" textAnchor="middle">Fuel stop</text></g></g>
              <g className="m-pin pin-regroup" transform="translate(590 202)"><path d="M0 0v-46" /><g transform="translate(-56 -78)"><rect width="112" height="32" rx="7" /><text x="56" y="22" textAnchor="middle">Regroup</text></g></g>

              {RIDERS.map((name, r) => (
                <g key={name} ref={(el) => { riderRefs.current[r] = el }} className={`m-rider rider-${r}`}>
                  <circle className="ring" r="11" />
                  <circle className="ping" r="11" />
                  <circle className="dot" r="9" />
                  <text className="r-name" x="0" y="34" textAnchor="middle">{name}</text>
                </g>
              ))}
            </svg>

            <svg className="ride-alt" viewBox="0 0 760 90" preserveAspectRatio="none" aria-hidden>
              <path className="alt-fill" d={`${ALT_LINE} L760 90 L0 90Z`} />
              <path className="alt-line" d={ALT_LINE} />
              <g ref={altRef}><path className="alt-mark" d="M0 0V90" /></g>
            </svg>

            <p className="ride-alert" role="status"><i aria-hidden /> <span key={active}>{c.alert}</span></p>
          </div>
        </div>

        <ol className="chapters" ref={listRef}>
          {CHAPTERS.map((ch, i) => (
            <li key={ch.time} className={i === active ? 'is-active' : ''}>
              <time>{ch.time}</time>
              <h3>{ch.title}</h3>
              <p>{ch.body}</p>
              {ch.image && <img src={asset(ch.image)} alt={ch.alt} width={1000} height={532} loading="lazy" />}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
