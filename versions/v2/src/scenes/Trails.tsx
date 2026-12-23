import { useCallback, useEffect, useRef, useState } from 'react'
import { useMotionValueEvent, useReducedMotion, useScroll, useSpring } from 'motion/react'
import { asset } from '../lib/asset'
import { NIGHT } from '../content'

/**
 * Six light trails. Left to right is the night; top to bottom is how many
 * kilometres each rider is behind the one in front. A tight bundle is a good ride.
 */
const RIDERS = ['Arjun', 'Meera', 'Ravi', 'Kiran', 'Joe', 'Ram']
const LEN = 3400
const TOP = 70
const KM = 150 // units per kilometre
const T = [0, 0.1, 0.2, 0.25, 0.3, 0.36, 0.42, 0.5, 0.56, 0.63, 0.7, 0.78, 0.84, 0.9, 1]
const GAPS: number[][] = [
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0.05, 0.11, 0.1, 0.03, 0.03, 0.1, 0.13, 0.17, 0.09, 0.03, 0.08, 0.2, 0.26, 0.12, 0.05],
  [0.1, 0.22, 0.2, 0.06, 0.06, 0.2, 0.27, 0.3, 0.18, 0.06, 0.17, 0.42, 0.55, 0.24, 0.1],
  [0.15, 0.3, 0.34, 0.09, 0.09, 0.3, 0.4, 0.46, 0.27, 0.09, 0.25, 0.6, 0.86, 0.36, 0.15],
  [0.2, 0.42, 0.44, 0.12, 0.12, 0.4, 0.82, 1.92, 1.1, 0.12, 0.33, 0.8, 1.14, 0.48, 0.2],
  [0.25, 0.5, 0.56, 0.15, 0.15, 0.5, 1.02, 2.4, 1.6, 0.15, 0.42, 1.0, 1.45, 0.6, 0.25],
]

const gapAt = (r: number, t: number) => {
  let i = 0
  while (i < T.length - 2 && t > T[i + 1]) i++
  const f = Math.max(0, Math.min(1, (t - T[i]) / (T[i + 1] - T[i])))
  const e = f * f * (3 - 2 * f)
  const g = GAPS[r][i] + (GAPS[r][i + 1] - GAPS[r][i]) * e
  return g + (r ? 0.014 * Math.sin(t * 90 + r * 2) + 0.01 * Math.sin(t * 210 + r) : 0)
}
const yAt = (r: number, t: number) => TOP + gapAt(r, t) * KM
const PATHS = RIDERS.map((_, r) => {
  let d = ''
  for (let i = 0; i <= 340; i++) d += `${i ? 'L' : 'M'}${((i / 340) * LEN).toFixed(0)} ${yAt(r, i / 340).toFixed(1)}`
  return d
})

/* Little drawn markers, one per event. */
const MARKS = [
  <g key="go"><path d="M-3 34V-26" /><path d="M-3-26h40l-10 12 10 12H-3" className="fill" /></g>,
  <g key="fuel"><path d="M-22 32V-22h30v54z" className="fill" /><path d="M-15-14H1v14h-16z" className="cut" /><path d="M8 4h8v18a6 6 0 0 0 12 0V-6L18-16M-28 32H14" /></g>,
  <g key="ghat"><path d="M-30 32C-30 8 24 18 24 0S-26-2-26-16 10-24 26-28" className="road" /><path d="M-30 32C-30 8 24 18 24 0S-26-2-26-16 10-24 26-28" className="road-dash" /></g>,
  <g key="rain"><path d="M-24 2a13 13 0 0 1 3-25 18 18 0 0 1 34 4A12 12 0 0 1 18 2z" className="fill" /><path d="M-16 11l-6 18M-1 11l-6 18M14 11L8 29" /></g>,
]

export default function Trails() {
  const section = useRef<HTMLElement>(null)
  const view = useRef<HTMLDivElement>(null)
  const pan = useRef<SVGGElement>(null)
  const clip = useRef<SVGRectElement>(null)
  const heads = useRef<(SVGGElement | null)[]>([])
  const spread = useRef<HTMLSpanElement>(null)
  const size = useRef({ w: 1200, k: 1 })
  const [active, setActive] = useState(0)
  const reduced = useReducedMotion()

  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.0004 })

  const draw = useCallback((p: number) => {
    const { w, k } = size.current
    const t = 0.035 + Math.max(0, Math.min(1, p)) * 0.915
    const x = t * LEN
    const vw = w / k
    const left = Math.min(0, Math.max(vw - LEN, vw * 0.56 - x))
    pan.current?.setAttribute('transform', `translate(${left.toFixed(1)} 0)`)
    clip.current?.setAttribute('width', (x + 20).toFixed(1))
    RIDERS.forEach((_, r) => heads.current[r]?.setAttribute('transform', `translate(${x.toFixed(1)} ${yAt(r, t).toFixed(1)})`))
    if (spread.current) spread.current.textContent = `${gapAt(5, t).toFixed(1)} km`
    let a = 0
    NIGHT.forEach((n, i) => { if (t > n.at - 0.065) a = i })
    setActive(a)
  }, [])

  useEffect(() => {
    const el = view.current!
    const ro = new ResizeObserver(() => {
      const svg = el.querySelector('svg')!
      const k = el.clientHeight / 480
      size.current = { w: el.clientWidth, k }
      svg.setAttribute('viewBox', `0 0 ${el.clientWidth / k} 480`)
      draw(smooth.get())
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [draw, smooth])
  useMotionValueEvent(reduced ? scrollYProgress : smooth, 'change', draw)

  const n = NIGHT[active]

  return (
    <section className="trails" id="night" ref={section}>
      <div className="trails-pin">
        <div className="wrap trails-head">
          <h2>Six riders, one night, no one lost</h2>
          <p>Each line is a rider. The lower it falls, the further behind the leader they are. <b>Last bike: <span ref={spread}>0.3 km</span> back</b></p>
        </div>
        <div className="trails-view" ref={view}>
          <svg viewBox="0 0 1200 480" role="img" aria-label="Chart of how far each of six riders is behind the leader. The lines stay close, spread to 2.4 kilometres in the hills, then close again.">
            <defs>
              <clipPath id="ridden"><rect ref={clip} x="-20" y="-60" height="640" width="0" /></clipPath>
              <radialGradient id="tail"><stop offset="0" stopColor="#ff5a4c" stopOpacity=".95" /><stop offset=".3" stopColor="#ff2a2f" stopOpacity=".38" /><stop offset="1" stopColor="#ff2a2f" stopOpacity="0" /></radialGradient>
            </defs>
            <g ref={pan}>
              {[1, 2].map((km) => (
                <g key={km} className="t-grid">
                  <path d={`M0 ${TOP + km * KM}H${LEN}`} />
                  {[0, 1, 2, 3, 4].map((i) => <text key={i} x={330 + i * 720} y={TOP + km * KM - 9}>{km} km behind</text>)}
                </g>
              ))}
              {PATHS.map((d, r) => <path key={r} d={d} className="t-ahead" />)}
              <g clipPath="url(#ridden)">
                {PATHS.map((d, r) => <path key={`g${r}`} d={d} className="t-glow" />)}
                {PATHS.map((d, r) => <path key={r} d={d} className={`t-line t-line-${r}`} />)}
              </g>
              {NIGHT.map((e, i) => (
                <g key={e.time} className={i <= active ? 't-mark is-on' : 't-mark'} transform={`translate(${e.at * LEN} ${i === 2 ? 225 : 330})`}>
                  {MARKS[i]}
                  <text y="62" textAnchor="middle">{e.time}</text>
                </g>
              ))}
              {RIDERS.map((name, r) => (
                <g key={name} ref={(el) => { heads.current[r] = el }}>
                  <circle r="34" fill="url(#tail)" />
                  <circle r="5" className="t-head" />
                </g>
              ))}
            </g>
          </svg>
        </div>
        <div className="wrap trails-card" key={active}>
          <div>
            <p className="when">{n.time}</p>
            <h3>{n.title}</h3>
            <p>{n.body}</p>
          </div>
          <img src={asset(n.image)} alt={n.alt} width={1000} height={532} />
        </div>
      </div>
    </section>
  )
}
