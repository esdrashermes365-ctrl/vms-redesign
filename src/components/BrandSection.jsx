import { Link } from 'react-router-dom'
import Media from './Media.jsx'
import Reveal from './Reveal.jsx'
import { brand } from '../data/site.js'

export default function BrandSection() {
  return (
    <Reveal as="section" className="brand-band" id="identite" aria-labelledby="brand-title">
      <div className="container brand-band__grid">
        <Media
          src={brand.image}
          alt=""
          slot={brand.imageSlot}
          ratio="4 / 3"
          tone="dark"
          className="brand-band__media"
        />

        <div className="brand-band__copy">
          <p className="eyebrow">{brand.eyebrow}</p>
          <h2 id="brand-title">{brand.title}</h2>
          <p>{brand.text}</p>
          <Link className="btn btn--dark" to={brand.cta.to}>
            {brand.cta.label}
          </Link>
        </div>
      </div>
    </Reveal>
  )
}
