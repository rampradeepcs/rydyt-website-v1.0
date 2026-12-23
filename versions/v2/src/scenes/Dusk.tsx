import { useEffect, useRef, type KeyboardEvent } from 'react'
import { DUSK, createRoad } from '../road'

const TOGETHER = [...'together.']

export default function Dusk() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const road = useRef<ReturnType<typeof createRoad> | null>(null)
  const title = useRef<HTMLHeadingElement>(null)
  const speedEl = useRef<HTMLSpanElement>(null)
  const gapEl = useRef<HTMLSpanElement>(null)
  const youEl = useRef<SVGGElement>(null)
  const linkEl = useRef<SVGLineElement>(null)

  useEffect(() => {
    let frame = 0
    const scene = createRoad(canvas.current!, {
      palette: DUSK,
      horizon: 0.57,
      centre: () => (window.innerWidth < 900 ? 0.52 : 0.64),
      tags: true,
      intro: true,
      onState: ({ speed, gap }) => {
        const g = Math.min(1, gap / 300)
        title.current?.style.setProperty('--gap', g.toFixed(3))
        youEl.current?.setAttribute('transform', `translate(${(150 - g * 132).toFixed(1)} 0)`)
        linkEl.current?.setAttribute('x1', (150 - g * 132).toFixed(1))
        if (frame++ % 6) return
        if (speedEl.current) speedEl.current.textContent = String(Math.round(speed))
        if (gapEl.current) {
          gapEl.current.textContent = gap < 12 ? 'You’re with the group' : `You’re ${Math.round(gap / 10) * 10} m back`
        }
      },
    })
    road.current = scene
    const release = () => scene.hold(false)
    window.addEventListener('pointerup', release)
    window.addEventListener('blur', release)
    return () => {
      window.removeEventListener('pointerup', release)
      window.removeEventListener('blur', release)
      scene.destroy()
    }
  }, [])

  const key = (on: boolean) => (e: KeyboardEvent) => {
    if (e.key !== ' ' && e.key !== 'Enter') return
    e.preventDefault()
    road.current?.hold(on)
  }

  return (
    <section className="dusk" id="top">
      <canvas ref={canvas} role="img" aria-label="Animated view from the last bike in a group, following five riders into the sunset on a road lined with palms" />
      <div className="dusk-shade" aria-hidden />
      <div className="wrap dusk-copy">
        <h1 ref={title} aria-label="Keep the pack together.">
          <span aria-hidden>Keep the pack</span>
          <span aria-hidden className="apart">
            {TOGETHER.map((c, i) => <span key={i} style={{ '--i': i } as React.CSSProperties}>{c}</span>)}
          </span>
        </h1>
        <p>Rydyt puts your whole riding group on one route, one call and one map.</p>
        <a className="btn" href="#get">Get the app</a>
      </div>

      <div className="wrap dusk-dash">
        <div className="gauge">
          <p className="gauge-speed"><span ref={speedEl}>72</span> km/h</p>
          <svg viewBox="0 0 320 34" aria-hidden>
            <line x1="0" x2="320" y1="17" y2="17" className="g-road" />
            <line ref={linkEl} x1="150" x2="190" y1="17" y2="17" className="g-link" />
            {[190, 214, 240, 266, 292].map((x) => <circle key={x} cx={x} cy="17" r="6" className="g-pack" />)}
            <g ref={youEl} transform="translate(150 0)"><circle cx="0" cy="17" r="8" className="g-you" /></g>
          </svg>
          <p className="gauge-gap"><span ref={gapEl}>You’re with the group</span></p>
        </div>
        <button
          className="throttle"
          onPointerDown={() => road.current?.hold(true)}
          onKeyDown={key(true)}
          onKeyUp={key(false)}
          onBlur={() => road.current?.hold(false)}
          onContextMenu={(e) => e.preventDefault()}
        >
          <svg viewBox="0 0 46 46" aria-hidden>
            <path d="M6 30a18 18 0 1 1 34 0" className="t-arc" />
            <rect x="19" y="14" width="8" height="24" rx="4" />
          </svg>
          <span><b>Hold to ride</b>Let go and you drop back</span>
        </button>
      </div>
    </section>
  )
}
