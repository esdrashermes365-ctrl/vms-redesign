import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Accordion from '../components/Accordion.jsx'
import Breadcrumbs from '../components/Breadcrumbs.jsx'
import Media from '../components/Media.jsx'
import ProductCard from '../components/ProductCard.jsx'
import Reveal from '../components/Reveal.jsx'
import NotFound from './NotFound.jsx'
import usePageTitle from '../hooks/usePageTitle.js'
import { getCategory } from '../data/site.js'
import { getProduct, getRelatedProducts } from '../data/products.js'

export default function Product() {
  const { slug } = useParams()
  const product = getProduct(slug)
  const category = product ? getCategory(product.category) : null
  const related = product ? getRelatedProducts(product) : []

  const [size, setSize] = useState(product?.sizes[0] ?? null)
  const [activeShot, setActiveShot] = useState(0)

  usePageTitle(product?.name || 'Produit introuvable', product?.summary, { noindex: !product })

  useEffect(() => {
    setSize(product?.sizes[0] ?? null)
    setActiveShot(0)
  }, [product?.slug])

  if (!product) return <NotFound />

  // Une seule photo est fournie par produit pour le moment. La galerie
  // s'enrichit automatiquement dès qu'un tableau `gallery` est renseigné.
  const gallery = [product.image, ...(product.gallery ?? [])]
  const activeImage = gallery[activeShot] || product.image

  const accordionItems = [
    {
      title: 'Description',
      content: (
        <>
          <p>{product.summary}</p>
          <p>
            Les photos sont non contractuelles. Les détails exacts de la pièce sont à confirmer
            avec la boutique.
          </p>
        </>
      ),
    },
    {
      title: 'Tailles & disponibilité',
      content: (
        <p>
          Tailles proposées : {product.sizes.join(', ')}. La disponibilité et le prix exact
          doivent être confirmés avec la boutique avant toute commande.
        </p>
      ),
    },
    {
      title: 'Livraison & retours',
      content: (
        <p>
          Les modalités de livraison et de retour restent à confirmer avec VMS. Aucun paiement en
          ligne n'est disponible pour le moment.
        </p>
      ),
    },
  ]

  return (
    <>
      <div className="product-top">
        <div className="container">
          <Breadcrumbs
            items={[
              { label: 'Accueil', to: '/' },
              { label: 'Boutique', to: '/boutique' },
              ...(category
                ? [{ label: category.name, to: `/boutique?categorie=${category.slug}` }]
                : []),
              { label: product.name },
            ]}
          />
        </div>
      </div>

      <section className="product-page">
        <div className="container product-page__grid">
          <div className="product-gallery">
            <Media
              src={activeImage}
              alt={product.name}
              slot={`Photo produit — vue ${activeShot + 1}`}
              ratio="4 / 5"
              tone="light"
              className="product-gallery__main"
              priority
            />

            {gallery.length > 1 && (
              <div className="product-gallery__thumbs">
                {gallery.map((image, index) => (
                  <button
                    type="button"
                    className={`product-gallery__thumb${activeShot === index ? ' is-active' : ''}`}
                    key={image}
                    onClick={() => setActiveShot(index)}
                    aria-label={`Voir la vue ${index + 1}`}
                    aria-pressed={activeShot === index}
                  >
                    <Media src={image} alt="" slot={`Vue ${index + 1}`} ratio="1 / 1" tone="light" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="product-detail">
            {category && (
              <Link
                className="product-detail__category"
                to={`/boutique?categorie=${category.slug}`}
              >
                {category.name}
              </Link>
            )}
            <h1>{product.name}</h1>
            <p className="product-detail__price">{product.priceLabel || 'Prix sur demande'}</p>
            <p className="product-detail__summary">{product.summary}</p>

            <div className="product-detail__block">
              <p className="product-detail__label">Taille</p>
              <div className="size-list" role="group" aria-label="Choisir une taille">
                {product.sizes.map((value) => (
                  <button
                    type="button"
                    className={`size-btn${size === value ? ' is-active' : ''}`}
                    key={value}
                    onClick={() => setSize(value)}
                    aria-pressed={size === value}
                  >
                    {value}
                  </button>
                ))}
              </div>
            </div>

            <div className="product-actions">
              <Link className="btn" to={`/contact?produit=${product.slug}`}>
                Demander disponibilité
              </Link>
              <Link className="link-arrow link-arrow--dark" to="/contact">
                Poser une question <span aria-hidden="true">→</span>
              </Link>
            </div>

            <p className="product-detail__note">
              Prix, tailles et stock à confirmer avec la boutique. Aucun paiement en ligne pour le
              moment.
            </p>

            <Accordion items={accordionItems} />
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <Reveal
          as="section"
          className="section section--dark related-products"
          aria-labelledby="related-title"
        >
          <div className="container">
            <div className="section__head section__head--split">
              <div>
                <h2 className="section__title" id="related-title">
                  Dans la même catégorie
                </h2>
                <p className="section__intro">D'autres pièces qui vont avec celle-ci.</p>
              </div>
              <Link className="section-link" to={`/boutique?categorie=${category?.slug || ''}`}>
                Voir tout →
              </Link>
            </div>
            <div className="product-grid">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        </Reveal>
      )}
    </>
  )
}
