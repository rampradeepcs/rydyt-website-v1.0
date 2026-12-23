import { asset } from '../lib/asset'
import { STEPS } from '../content'
import Reveal from './Reveal'
import StoreButtons from './StoreButtons'

export default function GetApp() {
  return (
    <section className="get" id="get">
      <div className="wrap get-grid">
        <Reveal className="get-copy">
          <h2>Put your whole group on the same road</h2>
          <p>Free on iOS and Android while Rydyt is in early access.</p>
          <StoreButtons />
          <ol>
            {STEPS.map((s) => (
              <li key={s.title}><b>{s.title}</b><span>{s.body}</span></li>
            ))}
          </ol>
        </Reveal>
        <div className="get-photo">
          <img src={asset('/assets/blog/46ecc2639084.webp')} alt="A rider in gloves holding a phone running Rydyt above a motorcycle handlebar" loading="lazy" />
        </div>
      </div>
    </section>
  )
}
