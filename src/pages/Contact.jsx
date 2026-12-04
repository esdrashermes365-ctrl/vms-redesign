import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import usePageTitle from '../hooks/usePageTitle.js'
import { contactPage, footer } from '../data/site.js'
import { getProduct } from '../data/products.js'

export default function Contact() {
  const [searchParams] = useSearchParams()
  const product = getProduct(searchParams.get('produit') || '')
  const [status, setStatus] = useState(null)
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: product ? `Disponibilité — ${product.name}` : '',
    message: product
      ? `Bonjour, je souhaite connaître la disponibilité et le prix de « ${product.name} ». Merci.`
      : '',
  })

  usePageTitle('Contact', contactPage.intro)

  useEffect(() => {
    if (!product) return
    setForm((current) => ({
      ...current,
      subject: `Disponibilité — ${product.name}`,
      message: `Bonjour, je souhaite connaître la disponibilité et le prix de « ${product.name} ». Merci.`,
    }))
  }, [product?.slug])

  const update = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    if (status) setStatus(null)
  }

  const submit = (event) => {
    event.preventDefault()

    if (!footer.email) {
      setStatus('demo')
      return
    }

    const body = `Nom : ${form.name}\nE-mail : ${form.email}\n\n${form.message}`
    window.location.href = `mailto:${footer.email}?subject=${encodeURIComponent(
      form.subject || 'Contact VMS',
    )}&body=${encodeURIComponent(body)}`
    setStatus('sent')
  }

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={contactPage.title}
        intro={contactPage.intro}
        breadcrumbs={[{ label: 'Accueil', to: '/' }, { label: 'Contact' }]}
      />

      <section className="section contact-page">
        <div className="container contact-layout">
          <aside className="contact-panel">
            <p className="eyebrow">La boutique</p>
            <h2>Écrire, appeler, passer.</h2>
            <p className="contact-panel__intro">
              Les coordonnées officielles seront ajoutées ici. En attendant, le formulaire reste
              disponible.
            </p>

            <ul className="contact-panel__list">
              {contactPage.channels.map((channel) => (
                <li key={channel.label}>
                  <span className="contact-panel__label">{channel.label}</span>
                  {channel.value ? (
                    channel.href ? (
                      <a href={channel.href}>{channel.value}</a>
                    ) : (
                      <span>{channel.value}</span>
                    )
                  ) : (
                    <span className="todo">À renseigner</span>
                  )}
                </li>
              ))}
              <li>
                <span className="contact-panel__label">Horaires</span>
                {contactPage.hours ? (
                  <span>{contactPage.hours}</span>
                ) : (
                  <span className="todo">À renseigner</span>
                )}
              </li>
            </ul>

            <p className="contact-panel__note">
              Pour une réponse plus rapide, précise le produit, la taille et la ville de livraison
              dans ton message.
            </p>
          </aside>

          <div className="contact-form-wrap">
            <p className="eyebrow">Message</p>
            <h2>Une question sur une pièce ?</h2>
            <p className="contact-form__intro">
              Remplis ce formulaire : il prépare un e-mail avec les informations utiles.
            </p>

            {product && (
              <p className="contact-context">
                À propos de <strong>{product.name}</strong>
              </p>
            )}

            <form className="form" onSubmit={submit}>
              <div className="form-grid">
                <div className="field">
                  <label htmlFor="contact-name">Nom *</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={update}
                    autoComplete="name"
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="contact-email">E-mail *</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={update}
                    autoComplete="email"
                    required
                  />
                </div>
              </div>

              <div className="field">
                <label htmlFor="contact-subject">Sujet</label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={update}
                />
              </div>

              <div className="field">
                <label htmlFor="contact-message">Message *</label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={form.message}
                  onChange={update}
                  required
                />
              </div>

              <div className="contact-form__actions">
                <button className="btn btn--dark" type="submit">
                  Envoyer le message
                </button>
                <p className="form-note">* Champs obligatoires. Aucun paiement en ligne.</p>
              </div>
            </form>

            {status === 'demo' && (
              <div className="form-status form-status--demo" role="status">
                <strong>Formulaire prêt.</strong> L'adresse e-mail de la boutique n'est pas encore
                renseignée : ajoute-la dans <code>src/data/site.js</code> pour activer l'envoi, ou
                contacte la boutique via les coordonnées ci-contre.
              </div>
            )}

            {status === 'sent' && (
              <div className="form-status" role="status">
                Ton logiciel de messagerie devrait s'ouvrir avec le message prérempli.
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
