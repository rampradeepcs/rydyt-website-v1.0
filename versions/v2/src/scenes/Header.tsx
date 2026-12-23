import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring, useTransform, type MotionValue } from 'motion/react'
import { Menu, X } from 'lucide-react'
import LogoMark from './LogoMark'
import { NAV } from '../content'

/* Page progress, ridden by the group: six lights move along the header line. */
function Light({ p, i }: { p: MotionValue<number>; i: number }) {
  const left = useTransform(p, (v) => `calc(${(v * 100).toFixed(2)}% - ${i * 11 * Math.min(1, v * 12)}px)`)
  return <motion.i style={{ left }} />
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  const { scrollYProgress } = useScroll()
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 28 })

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > window.innerHeight * 0.7)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const mq = window.matchMedia('(min-width: 900px)')
    const close = () => setOpen(false)
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    mq.addEventListener('change', close)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', close)
    }
  }, [open])

  return (
    <header className={`header${solid ? ' is-solid' : ''}${open ? ' is-open' : ''}`}>
      <div className="wrap header-row">
        <a className="brand" href="#top" aria-label="Rydyt home" onClick={() => setOpen(false)}>
          <LogoMark className="brand-mark" /><span>RYDYT</span>
        </a>
        <nav id="site-nav" className="nav" aria-label="Main">
          {NAV.map((l) => <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>)}
        </nav>
        <a className="btn btn-small" href="#get" onClick={() => setOpen(false)}>Get the app</a>
        <button className="menu-btn" aria-expanded={open} aria-controls="site-nav" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((v) => !v)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      <div className="header-line" aria-hidden>
        {[0, 1, 2, 3, 4, 5].map((i) => <Light key={i} p={p} i={i} />)}
      </div>
    </header>
  )
}
