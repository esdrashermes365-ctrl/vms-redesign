import { Link } from 'react-router-dom'
import Media from './Media.jsx'
import Reveal from './Reveal.jsx'
import { categories } from '../data/site.js'

export default function Categories() {
  return (
    <Reveal
      as="section"
      className="section section--dark"
      id="categories"
      aria-labelledby="categories-title"
    >
      <div className="container">
        <div className="section__head section__head--split">
          <div>
            <h2 className="section__title" id="categories-title">
              Explore the collection
            </h2>
            <p className="section__intro">
              Quatre familles, une même exigence : des pièces faciles à porter, difficiles à
              ignorer.
            </p>
          </div>
          <Link className="section-link" to="/collections">
            Tout voir →
          </Link>
        </div>

        <div className="categories">
          {categories.map((category) => (
            <Link
              className="category-card"
              key={category.id}
              to={`/boutique?categorie=${category.slug}`}
            >
              <Media
                src={category.image}
                alt={category.name}
                slot={`Catégorie ${category.name}`}
                ratio="4 / 5"
                tone="dark"
              />
              <div className="category-card__row">
                <span className="category-card__name">{category.name}</span>
                <span className="category-card__index">{category.index}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </Reveal>
  )
}
