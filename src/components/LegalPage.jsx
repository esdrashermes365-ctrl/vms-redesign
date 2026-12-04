import PageHero from './PageHero.jsx'
import usePageTitle from '../hooks/usePageTitle.js'

export default function LegalPage({ title, eyebrow, intro, updated, sections }) {
  usePageTitle(title, intro)

  return (
    <>
      <PageHero
        eyebrow={eyebrow}
        title={title}
        intro={intro}
        breadcrumbs={[{ label: 'Accueil', to: '/' }, { label: title }]}
      />

      <section className="section legal-page">
        <div className="container legal-page__inner">
          <p className="legal-note">
            <strong>À compléter avant mise en ligne.</strong> Cette page est une structure de
            départ : les informations juridiques doivent être validées et renseignées par VMS.
            {updated && <> Dernière mise à jour : {updated}.</>}
          </p>

          {sections.map((section) => (
            <section className="legal-section" key={section.title}>
              <h2>{section.title}</h2>
              {section.body}
            </section>
          ))}
        </div>
      </section>
    </>
  )
}
