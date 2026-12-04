import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Search, X } from 'lucide-react'
import PageHero from '../components/PageHero.jsx'
import ProductCard from '../components/ProductCard.jsx'
import usePageTitle from '../hooks/usePageTitle.js'
import { categories, getCategory } from '../data/site.js'
import { products } from '../data/products.js'

const sortLabels = {
  'nom-asc': 'Nom A–Z',
  'nom-desc': 'Nom Z–A',
  categorie: 'Catégorie',
}

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams()
  const categorySlug = searchParams.get('categorie') || ''
  const searchQuery = searchParams.get('q') || ''
  const activeCategory = categorySlug ? getCategory(categorySlug) : null

  const [query, setQuery] = useState(searchQuery)
  const [sort, setSort] = useState('nom-asc')

  usePageTitle(
    activeCategory ? activeCategory.name : 'Tout le catalogue',
    activeCategory
      ? `${activeCategory.name} chez VMS. ${activeCategory.description}`
      : 'Tout le catalogue VMS : Crocs, sacs à dos, Birkins et claquettes. Prix et disponibilité sur demande.',
  )

  useEffect(() => {
    setQuery(searchQuery)
  }, [searchQuery])

  const filtered = useMemo(() => {
    let list = [...products]

    if (activeCategory) {
      list = list.filter((product) => product.category === activeCategory.id)
    }

    if (searchQuery) {
      const needle = searchQuery.toLowerCase()
      list = list.filter((product) => {
        const category = getCategory(product.category)
        return [product.name, product.summary, category?.name || '']
          .join(' ')
          .toLowerCase()
          .includes(needle)
      })
    }

    list.sort((a, b) => {
      if (sort === 'nom-desc') return b.name.localeCompare(a.name, 'fr')
      if (sort === 'categorie') {
        return a.category.localeCompare(b.category, 'fr') || a.name.localeCompare(b.name, 'fr')
      }
      return a.name.localeCompare(b.name, 'fr')
    })

    return list
  }, [activeCategory, searchQuery, sort])

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams)
    if (value) next.set(key, value)
    else next.delete(key)
    setSearchParams(next, { replace: true })
  }

  const selectCategory = (slug) => {
    const next = new URLSearchParams(searchParams)
    if (slug) next.set('categorie', slug)
    else next.delete('categorie')
    next.delete('q')
    setSearchParams(next, { replace: true })
    setQuery('')
  }

  const submitSearch = (event) => {
    event.preventDefault()
    updateParam('q', query.trim())
  }

  const clearAll = () => {
    setSearchParams(new URLSearchParams(), { replace: true })
    setQuery('')
  }

  return (
    <>
      <PageHero
        eyebrow="Boutique"
        title={activeCategory ? activeCategory.name : 'Tout le catalogue'}
        intro={
          activeCategory
            ? activeCategory.description
            : 'Toutes les pièces de la sélection VMS, réunies au même endroit. Prix et disponibilité à confirmer avec la boutique.'
        }
        breadcrumbs={[
          { label: 'Accueil', to: '/' },
          { label: 'Boutique', to: '/boutique' },
          ...(activeCategory ? [{ label: activeCategory.name }] : []),
        ]}
      />

      <section className="section shop">
        <div className="container">
          <div className="shop-toolbar">
            <div className="filters" role="group" aria-label="Filtrer par catégorie">
              <button
                type="button"
                className={`filter-chip${!activeCategory ? ' is-active' : ''}`}
                onClick={() => selectCategory('')}
                aria-pressed={!activeCategory}
              >
                Tous
              </button>
              {categories.map((category) => {
                const active = activeCategory?.id === category.id
                return (
                  <button
                    type="button"
                    className={`filter-chip${active ? ' is-active' : ''}`}
                    key={category.id}
                    onClick={() => selectCategory(category.slug)}
                    aria-pressed={active}
                  >
                    {category.name}
                  </button>
                )
              })}
            </div>

            <div className="shop-tools">
              <form className="shop-search" role="search" onSubmit={submitSearch}>
                <Search size={16} aria-hidden="true" />
                <label className="sr-only" htmlFor="shop-search">
                  Rechercher dans la boutique
                </label>
                <input
                  id="shop-search"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Rechercher…"
                />
                {query && (
                  <button
                    type="button"
                    className="shop-search__clear"
                    aria-label="Effacer la recherche"
                    onClick={() => {
                      setQuery('')
                      updateParam('q', '')
                    }}
                  >
                    <X size={14} />
                  </button>
                )}
              </form>

              <label className="sort">
                <span className="sr-only">Trier les produits</span>
                <select value={sort} onChange={(event) => setSort(event.target.value)}>
                  {Object.entries(sortLabels).map(([value, label]) => (
                    <option value={value} key={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          <p className="results-count" aria-live="polite">
            {filtered.length} produit{filtered.length > 1 ? 's' : ''}
            {searchQuery ? ` pour « ${searchQuery} »` : ''}
          </p>

          {filtered.length > 0 ? (
            <>
              <h2 className="sr-only">Les produits</h2>
              <div className="product-grid">
                {filtered.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </>
          ) : (
            <div className="empty-state">
              <p className="eyebrow">Aucun résultat</p>
              <h2>Cette sélection est vide pour le moment.</h2>
              <p>Essaie une autre catégorie ou relance la recherche sans filtre.</p>
              <button type="button" className="btn btn--dark" onClick={clearAll}>
                Réinitialiser les filtres
              </button>
            </div>
          )}

          <div className="shop-help">
            <div>
              <p className="eyebrow">Besoin d'un coup de main ?</p>
              <h2>On te répond avec le stock et le prix exact.</h2>
            </div>
            <Link className="btn btn--dark" to="/contact">
              Nous contacter
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
