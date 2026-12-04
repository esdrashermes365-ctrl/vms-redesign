import { useEffect } from 'react'
import { site } from '../data/site.js'

function setMeta(name, content) {
  let el = document.head.querySelector(`meta[name="${name}"]`)
  if (!content) {
    el?.remove()
    return
  }
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute('name', name)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setCanonical(href) {
  let el = document.head.querySelector('link[rel="canonical"]')
  if (!href) {
    el?.remove()
    return
  }
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', 'canonical')
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

// Titre, description et indexation propres à chaque page.
export default function usePageTitle(title, description, { noindex = false } = {}) {
  useEffect(() => {
    const fullTitle = title ? `${title} · ${site.short}` : `${site.short} · ${site.name}`
    document.title = fullTitle
    setMeta('description', description || site.description)
    setMeta('robots', noindex ? 'noindex' : null)
    setCanonical(
      noindex || !__SITE_URL__ ? null : `${__SITE_URL__}${window.location.pathname}`,
    )
  }, [title, description, noindex])
}
