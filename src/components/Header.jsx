import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, Search, X } from 'lucide-react'
import Logo from './Logo.jsx'
import { nav } from '../data/site.js'

function isNavActive(item, pathname) {
  if (item.to === '/') return pathname === '/'
  if (item.to === '/boutique') {
    return pathname.startsWith('/boutique') || pathname.startsWith('/produit')
  }
  return pathname.startsWith(item.to)
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const searchRef = useRef(null)
  const location = useLocation()
  const navigate = useNavigate()

  // Ferme les panneaux à chaque changement de page.
  useEffect(() => {
    setMenuOpen(false)
    setSearchOpen(false)
  }, [location.pathname, location.search])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen && !searchOpen) return
    const onKey = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        setSearchOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen, searchOpen])

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus()
  }, [searchOpen])

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen)
    return () => document.body.classList.remove('menu-open')
  }, [menuOpen])

  const submitSearch = (event) => {
    event.preventDefault()
    const value = query.trim()
    navigate(value ? `/boutique?q=${encodeURIComponent(value)}` : '/boutique')
    setQuery('')
    setSearchOpen(false)
  }

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`} id="top">
      <div className="header__bar container">
        <Logo />

        <nav className="nav" aria-label="Navigation principale">
          {nav.map((item) => {
            const active = isNavActive(item, location.pathname)
            return (
              <Link
                key={item.label}
                className={`nav__link${active ? ' is-active' : ''}`}
                to={item.to}
                aria-current={active ? 'page' : undefined}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="header__actions">
          <button
            type="button"
            className="icon-btn"
            aria-label={searchOpen ? 'Fermer la recherche' : 'Rechercher'}
            aria-expanded={searchOpen}
            aria-controls="site-search-panel"
            onClick={() => {
              setSearchOpen((value) => !value)
              setMenuOpen(false)
            }}
          >
            {searchOpen ? <X size={19} /> : <Search size={19} />}
          </button>

          <button
            type="button"
            className="icon-btn menu-toggle"
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            onClick={() => {
              setMenuOpen((value) => !value)
              setSearchOpen(false)
            }}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="search-panel" id="site-search-panel">
          <div className="container">
            <form className="search-form" role="search" onSubmit={submitSearch}>
              <Search size={18} aria-hidden="true" />
              <label className="sr-only" htmlFor="site-search">
                Rechercher un produit
              </label>
              <input
                id="site-search"
                ref={searchRef}
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Rechercher un produit, une catégorie…"
              />
              <button className="btn btn--small" type="submit">
                Rechercher
              </button>
            </form>
          </div>
        </div>
      )}

      <div
        id="menu-mobile"
        className={`mobile-menu${menuOpen ? ' is-open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <nav className="mobile-menu__nav" aria-label="Navigation mobile">
          {nav.map((item) => {
            const active = isNavActive(item, location.pathname)
            return (
              <Link
                key={item.label}
                className={`mobile-menu__link${active ? ' is-active' : ''}`}
                to={item.to}
                aria-current={active ? 'page' : undefined}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>
        <div className="mobile-menu__meta">
          <Link className="btn btn--small" to="/boutique">
            Voir la boutique
          </Link>
          <p>VMS — Veli Multi Service</p>
        </div>
      </div>
    </header>
  )
}
