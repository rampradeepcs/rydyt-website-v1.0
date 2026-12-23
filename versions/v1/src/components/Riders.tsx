import { asset } from '../lib/asset'
import { LEAD_QUOTE, QUOTES } from '../content'
import Reveal from './Reveal'

function Person({ name, city, img }: { name: string; city: string; img: string }) {
  return (
    <figcaption>
      <img src={asset(img)} alt="" loading="lazy" width={44} height={44} />
      <span><b>{name}</b>{city}</span>
    </figcaption>
  )
}

export default function Riders() {
  return (
    <section className="section riders" id="riders">
      <div className="wrap">
        <Reveal className="lead-quote">
          <figure>
            <blockquote>{LEAD_QUOTE.quote}</blockquote>
            <Person {...LEAD_QUOTE} />
          </figure>
          <img className="lead-photo" src={asset('/assets/blog/dc54729e2c1b.webp')} alt="A group of riders on a lakeside road at sunset" loading="lazy" />
        </Reveal>
        <div className="quotes">
          {QUOTES.map((q, i) => (
            <Reveal key={q.name} delay={(i % 3) * 0.08}>
              <figure>
                <blockquote>{q.quote}</blockquote>
                <Person {...q} />
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
