import { useState } from 'react'

// Image avec emplacement de remplacement.
// Tant que le fichier n'existe pas, un bloc graphique indique le visuel attendu.
export default function Media({
  src,
  alt = '',
  slot,
  ratio = '4 / 5',
  tone = 'dark',
  className = '',
  priority = false,
  children,
}) {
  const [failed, setFailed] = useState(false)
  const empty = !src || failed
  const classes = ['media', `media--${tone}`, empty ? 'media--empty' : '', className]
    .filter(Boolean)
    .join(' ')

  return (
    <div
      className={classes}
      style={ratio ? { aspectRatio: ratio } : undefined}
      role={empty ? 'img' : undefined}
      aria-label={empty ? `Emplacement photo : ${slot || src || 'visuel à fournir'}` : undefined}
    >
      {empty ? (
        <div className="media__placeholder">
          <span className="media__mark" aria-hidden="true">
            VMS
          </span>
          <span className="media__label">
            {slot || 'Photo à fournir'}
            {src && <small>{src}</small>}
          </span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setFailed(true)}
        />
      )}
      {children}
    </div>
  )
}
