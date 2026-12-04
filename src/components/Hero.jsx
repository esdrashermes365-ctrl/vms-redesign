import { Link } from 'react-router-dom'
import Media from './Media.jsx'
import { hero } from '../data/site.js'

export default function Hero() {
  return (
    <section className="hero container" aria-labelledby="hero-title">
      <div className="hero__copy">
        <p className="eyebrow">{hero.eyebrow}</p>
        <h1 className="hero__title" id="hero-title">
          {hero.titleLead} <em>{hero.titleAccent}</em> {hero.titleTail}
        </h1>
        <p className="hero__text">{hero.text}</p>
        <div className="actions">
          <Link className="btn" to={hero.cta.to}>
            {hero.cta.label}
          </Link>
          <Link className="link-arrow" to={hero.secondary.to}>
            {hero.secondary.label} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>

      <div className="hero__frame">
        <span className="hero__tag">01 — Visuel hero</span>
        <Media
          src={hero.image}
          alt="Pièce de la boutique VMS"
          slot={hero.imageSlot}
          ratio="4 / 5"
          tone="dark"
          className="hero__media"
          priority
        />
        <span className="hero__caption">Veli Multi Service</span>
      </div>
    </section>
  )
}
