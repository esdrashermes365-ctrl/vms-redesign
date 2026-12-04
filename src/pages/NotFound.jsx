import { Link } from 'react-router-dom'
import usePageTitle from '../hooks/usePageTitle.js'

export default function NotFound() {
  usePageTitle('Page introuvable', null, { noindex: true })

  return (
    <section className="not-found">
      <div className="container">
        <p className="eyebrow">Erreur 404</p>
        <p className="not-found__code">404</p>
        <h1>Cette page n'existe pas.</h1>
        <p className="not-found__text">
          Le lien est peut-être obsolète, ou la page a été déplacée. Retourne à l'accueil ou
          parcours la boutique.
        </p>
        <div className="actions">
          <Link className="btn" to="/">
            Retour à l'accueil
          </Link>
          <Link className="link-arrow" to="/boutique">
            Voir la boutique <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
