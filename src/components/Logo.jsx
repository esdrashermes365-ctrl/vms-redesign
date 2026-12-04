import { useState } from 'react'
import { Link } from 'react-router-dom'
import { site } from '../data/site.js'

// Logo officiel fourni par la boutique. La version détourée est utilisée
// sur les fonds sombres ; une signature typographique prend le relais si
// l'image ne charge pas.
export default function Logo({ className = '' }) {
  const [failed, setFailed] = useState(false)

  return (
    <Link
      className={`logo ${className}`.trim()}
      to="/"
      aria-label={`${site.short} — ${site.name}, accueil`}
    >
      {failed ? (
        <span className="logo__fallback" aria-hidden="true">
          {site.short}
          <i className="logo__dot" />
        </span>
      ) : (
        <img
          className="logo__img"
          src="/images/logo/vms-logo.png"
          alt=""
          width="251"
          height="310"
          onError={() => setFailed(true)}
        />
      )}
    </Link>
  )
}
