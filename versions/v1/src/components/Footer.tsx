import LogoMark from './LogoMark'
import { APP_STORE_URL, EMAIL, NAV, PLAY_STORE_URL, SOCIALS } from '../content'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <a className="brand" href="#top" aria-label="Rydyt, back to top"><LogoMark className="brand-mark" /><span>RYDYT</span></a>
            <p>Every ride. Every rider. Connected.</p>
          </div>
          <nav aria-label="Product">
            <h2>Product</h2>
            {NAV.slice(0, 3).map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
            <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer">App Store</a>
            <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">Google Play</a>
          </nav>
          <nav aria-label="Company">
            <h2>Company</h2>
            <a href="blog.html">Blog</a>
            <a href="privacy.html">Privacy policy</a>
            <a href="terms.html">Terms and conditions</a>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </nav>
          <nav aria-label="Social">
            <h2>Follow</h2>
            {SOCIALS.map((s) => <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer">{s.name}</a>)}
          </nav>
        </div>
        <p className="footer-legal">© 2026 RYDYT Labs. All rights reserved.</p>
      </div>
    </footer>
  )
}
