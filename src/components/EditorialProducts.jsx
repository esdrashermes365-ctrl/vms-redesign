import { Link } from 'react-router-dom'
import ProductCard from './ProductCard.jsx'
import Reveal from './Reveal.jsx'
import { getHomeProducts } from '../data/products.js'

export default function EditorialProducts() {
  const { featured, side, wide } = getHomeProducts()

  return (
    <Reveal
      as="section"
      className="section section--light"
      id="selection"
      aria-labelledby="selection-title"
    >
      <div className="container">
        <div className="section__head section__head--split">
          <div>
            <h2 className="section__title" id="selection-title">
              The VMS selection
            </h2>
            <p className="section__intro">
              Les pièces du moment, choisies une à une. Stock limité, prix affichés, aucune
              mauvaise surprise.
            </p>
          </div>
          <Link className="section-link" to="/boutique">
            Voir la sélection →
          </Link>
        </div>

        <div className="selection">
          {featured && <ProductCard product={featured} variant="featured" priority />}

          <div className="selection__side">
            {side.map((product) => (
              <ProductCard key={product.id} product={product} variant="side" />
            ))}
          </div>

          {wide && <ProductCard product={wide} variant="wide" />}
        </div>
      </div>
    </Reveal>
  )
}
