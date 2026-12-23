import { asset } from '../lib/asset'
import { POSTS } from '../content'
import Reveal from './Reveal'

export default function Stories() {
  return (
    <section className="section" id="stories">
      <div className="wrap">
        <Reveal className="head head-row">
          <h2>From the road</h2>
          <a className="btn btn-line" href="blog.html">Read all stories</a>
        </Reveal>
        <div className="stories">
          {POSTS.map((p, i) => (
            <Reveal key={p.slug} className={i === 0 ? 'story story-lead' : 'story'} delay={i * 0.08}>
              <a href={`blog-${p.slug}.html`}>
                <div className="story-img"><img src={asset(p.img)} alt="" loading="lazy" /></div>
                <div className="story-copy">
                  <span>{p.category}, {p.date}</span>
                  <h3>{p.title}</h3>
                  {p.excerpt && <p>{p.excerpt}</p>}
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
