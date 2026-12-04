import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Media from './Media.jsx'

const ratios = {
  featured: '4 / 5',
  side: '16 / 10',
  wide: '16 / 9',
  default: '4 / 5',
}

export default function ProductCard({ product, variant = 'default', priority = false }) {
  const ratio = ratios[variant] || ratios.default

  return (
    <Link
      className={`product-card product-card--${variant}`}
      to={`/produit/${product.slug}`}
    >
      <Media
        src={product.image}
        alt=""
        slot={`Produit — ${product.name}`}
        ratio={ratio}
        tone="light"
        priority={priority}
        className="product-card__media"
      >
        {product.badge && <span className="badge">{product.badge}</span>}
      </Media>

      <div className="product-card__info">
        <h3 className="product-card__name">{product.name}</h3>
        <p className="product-card__price">
          <span>{product.priceLabel || 'Prix sur demande'}</span>
          {product.oldPriceLabel && <s>{product.oldPriceLabel}</s>}
        </p>
        <span className="product-card__link">
          Voir le produit <ArrowRight size={14} aria-hidden="true" />
        </span>
      </div>
    </Link>
  )
}
