import Breadcrumbs from './Breadcrumbs.jsx'

export default function PageHero({ eyebrow, title, intro, breadcrumbs, children }) {
  return (
    <section className="page-hero">
      <div className="container">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="page-hero__title">{title}</h1>
        {intro && <p className="page-hero__intro">{intro}</p>}
        {children && <div className="page-hero__extra">{children}</div>}
      </div>
    </section>
  )
}
