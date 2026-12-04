import { Link } from 'react-router-dom'
import Media from '../components/Media.jsx'
import PageHero from '../components/PageHero.jsx'
import Reveal from '../components/Reveal.jsx'
import usePageTitle from '../hooks/usePageTitle.js'
import { categories } from '../data/site.js'
import { getProductsByCategory } from '../data/products.js'

export default function Collections() {
  usePageTitle(
    'Collections',
    'Les quatre familles de produits VMS : Crocs, sacs à dos, Birkins et claquettes.',
  )

  return (
    <>
      <PageHero
        eyebrow="Collections"
        title="Quatre familles, un même esprit."
        intro="Des pièces choisies pour leur allure, leur confort et leur capacité à s'intégrer à ce que tu portes déjà."
        breadcrumbs={[{ label: 'Accueil', to: '/' }, { label: 'Collections' }]}
      />

      <section className="section collections">
        <div className="container">
          <div className="collection-list">
            {categories.map((category, index) => {
              const count = getProductsByCategory(category.id).length
              return (
                <Reveal
                  as="article"
                  className={`collection-row${index % 2 === 1 ? ' collection-row--reverse' : ''}`}
                  key={category.id}
                >
                  <Link
                    className="collection-row__media"
                    to={`/boutique?categorie=${category.slug}`}
                    aria-label={`Voir la collection ${category.name}`}
                  >
                    <Media
                      src={category.image}
                      alt={category.name}
                      slot={`Collection ${category.name}`}
                      ratio="4 / 3"
                      tone="light"
                    />
                  </Link>

                  <div className="collection-row__copy">
                    <span className="collection-row__index">
                      {category.index} / {String(categories.length).padStart(2, '0')}
                    </span>
                    <h2>{category.name}</h2>
                    <p>{category.description}</p>
                    <p className="collection-row__count">
                      {count} pièce{count > 1 ? 's' : ''} dans la sélection
                    </p>
                    <Link className="link-arrow link-arrow--dark" to={`/boutique?categorie=${category.slug}`}>
                      Voir la collection <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </Reveal>
              )
            })}
          </div>

          <div className="collections-cta">
            <div>
              <p className="eyebrow">La sélection complète</p>
              <h2>Toutes les pièces, au même endroit.</h2>
            </div>
            <Link className="btn" to="/boutique">
              Voir la boutique
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
