import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import LogoMark from './LogoMark'
import { NAV } from '../content'

export default function Header() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const mq = window.matchMedia('(min-width: 900px)')
    const onWide = () => setOpen(false)
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    mq.addEventListener('change', onWide)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onWide)
    }
  }, [open])

  return (
    <header className="header">
      <div className="wrap header-row">
        <a className="brand" href="#top" aria-label="Rydyt home" onClick={() => setOpen(false)}>
          <LogoMark className="brand-mark" />
          <span>RYDYT</span>
        </a>
        <nav id="site-nav" className={open ? 'nav is-open' : 'nav'} aria-label="Main">
          {NAV.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
          ))}
        </nav>
        <a className="btn btn-red btn-small" href="#get" onClick={() => setOpen(false)}>Get the app</a>
        <button
          className="menu-btn"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  )
}
