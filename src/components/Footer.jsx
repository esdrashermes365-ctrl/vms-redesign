import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'
import { categories, footer, site } from '../data/site.js'

function ContactLine({ label, value, href }) {
  return (
    <li>
      <span className="footer__label">{label}</span>
      {value ? (
        href ? (
          <a href={href}>{value}</a>
        ) : (
          <span>{value}</span>
        )
      ) : (
        <span className="todo">À renseigner</span>
      )}
    </li>
  )
}

export default function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <Logo />
            <p>{site.tagline}</p>
          </div>

          <nav aria-label="Boutique">
            <p className="footer__title">Boutique</p>
            <ul className="footer__list">
              <li>
                <Link to="/boutique">Toute la boutique</Link>
              </li>
              {categories.map((category) => (
                <li key={category.id}>
                  <Link to={`/boutique?categorie=${category.slug}`}>{category.name}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Aide">
            <p className="footer__title">Aide</p>
            <ul className="footer__list">
              <li>
                <Link to="/contact">Nous contacter</Link>
              </li>
              <li>
                <Link to="/contact">Livraison</Link>
              </li>
              <li>
                <Link to="/contact">Retours</Link>
              </li>
              <li>
                <Link to="/collections">Collections</Link>
              </li>
            </ul>
          </nav>

          <div>
            <p className="footer__title">Contact</p>
            <ul className="footer__contact">
              <ContactLine label="Adresse" value={footer.address} />
              <ContactLine
                label="Téléphone"
                value={footer.phone}
                href={footer.phone ? `tel:${footer.phone.replace(/\s/g, '')}` : null}
              />
              <ContactLine
                label="E-mail"
                value={footer.email}
                href={footer.email ? `mailto:${footer.email}` : null}
              />
            </ul>

            <p className="footer__title footer__title--social">Suivre</p>
            <ul className="footer__list footer__social">
              {footer.socials.map((social) => (
                <li key={social.label}>
                  {social.href ? (
                    <a href={social.href} target="_blank" rel="noopener noreferrer">
                      {social.label}
                    </a>
                  ) : (
                    <span className="todo">{social.label}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer__legal">
          <p>
            © {site.year} {site.name}
          </p>
          <ul>
            {footer.legal.map((item) => (
              <li key={item.label}>
                <Link to={item.to}>{item.label}</Link>
              </li>
            ))}
            <li>
              <a href="#top">Retour en haut</a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
