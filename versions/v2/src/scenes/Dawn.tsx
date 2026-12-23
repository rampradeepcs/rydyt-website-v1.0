import { useEffect, useRef } from 'react'
import { DAWN, createRoad } from '../road'
import { EMAIL, SOCIALS } from '../content'
import LogoMark from './LogoMark'
import StoreButtons from './StoreButtons'

export default function Dawn() {
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const scene = createRoad(canvas.current!, { palette: DAWN, horizon: 0.6, centre: () => 0.5 })
    return () => scene.destroy()
  }, [])

  return (
    <section className="dawn" id="get">
      <canvas ref={canvas} role="img" aria-label="The same road at sunrise, with the whole group riding together" />
      <div className="wrap dawn-copy">
        <p className="when">5:58 am</p>
        <h2>All six made it.</h2>
        <p>Bring your group. Rydyt is free on iOS and Android during early access.</p>
        <StoreButtons />
      </div>
      <footer className="footer">
        <div className="wrap">
          <a className="brand" href="#top" aria-label="Rydyt, back to top"><LogoMark className="brand-mark" /><span>RYDYT</span></a>
          <nav aria-label="Footer">
            <a href="blog.html">Blog</a>
            <a href="privacy.html">Privacy</a>
            <a href="terms.html">Terms</a>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            {SOCIALS.map((s) => <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer">{s.name}</a>)}
          </nav>
          <p>© 2026 RYDYT Labs</p>
        </div>
      </footer>
    </section>
  )
}
