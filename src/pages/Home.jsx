import Hero from '../components/Hero.jsx'
import Categories from '../components/Categories.jsx'
import EditorialProducts from '../components/EditorialProducts.jsx'
import BrandSection from '../components/BrandSection.jsx'
import usePageTitle from '../hooks/usePageTitle.js'

export default function Home() {
  usePageTitle(null)

  return (
    <>
      <Hero />
      <Categories />
      <EditorialProducts />
      <BrandSection />
    </>
  )
}
