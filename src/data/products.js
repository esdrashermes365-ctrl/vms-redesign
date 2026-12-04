// Catalogue de démonstration.
// Les noms proviennent de la sélection actuelle de VMS. Les prix, tailles,
// descriptions et photos doivent être confirmés avec la boutique avant mise
// en ligne. `priceLabel: null` affiche « Prix sur demande ».
// `fit: 'contain'` évite de rogner les photos produit sur fond studio.

export const products = [
  {
    id: 'birkin-beige',
    slug: 'birkin-beige',
    name: 'Birkins beige',
    category: 'birkins',
    priceLabel: null,
    oldPriceLabel: null,
    image: '/images/products/birkin-beige.jpg',
    hoverImage: null,
    badge: 'Nouveau',
    homeSlot: 'featured',
    sizes: ['Unique'],
    summary:
      'Une silhouette structurée, des finitions soignées. La pièce qui change une tenue simple.',
  },
  {
    id: 'birkin-noir',
    slug: 'birkin-noir',
    name: 'Birkins noir',
    category: 'birkins',
    priceLabel: null,
    oldPriceLabel: null,
    image: '/images/products/birkin-noir.jpg',
    hoverImage: null,
    badge: null,
    sizes: ['Unique'],
    summary:
      'Le même volume, en version noir. Facile à associer, pensé pour durer.',
  },
  {
    id: 'birkin-marron',
    slug: 'birkin-marron',
    name: 'Birkins marrons',
    category: 'birkins',
    priceLabel: null,
    oldPriceLabel: null,
    image: '/images/products/birkin-marron.jpg',
    hoverImage: null,
    badge: null,
    sizes: ['Unique'],
    summary:
      'Un marron profond qui réchauffe les tenues neutres. La paire facile à porter toute l’année.',
  },
  {
    id: 'claquette-nike-grise',
    slug: 'claquette-nike-grise',
    name: 'Claquette Nike grise',
    category: 'claquettes',
    priceLabel: null,
    oldPriceLabel: null,
    image: '/images/products/claquette-nike-grise.jpg',
    hoverImage: null,
    badge: null,
    homeSlot: 'side',
    sizes: ['38', '39', '40', '41', '42', '43', '44'],
    summary:
      "L'essentiel de l'été, version streetwear. Confort immédiat, allure décontractée.",
  },
  {
    id: 'claquette-nike-rose',
    slug: 'claquette-nike-rose',
    name: 'Claquette Nike rose clair',
    category: 'claquettes',
    priceLabel: null,
    oldPriceLabel: null,
    image: '/images/products/claquette-nike-rose.jpg',
    hoverImage: null,
    badge: null,
    sizes: ['38', '39', '40', '41', '42', '43'],
    summary:
      'Une touche de rose sur une semelle sombre. À porter avec une tenue volontairement neutre.',
  },
  {
    id: 'crocs-bape',
    slug: 'crocs-bape',
    name: 'Crocs Bape bleu',
    category: 'crocs',
    priceLabel: null,
    oldPriceLabel: null,
    image: '/images/products/crocs-bape.jpg',
    hoverImage: null,
    badge: 'Sélection',
    homeSlot: 'side',
    sizes: ['38', '39', '40', '41', '42', '43', '44', '45'],
    summary:
      'Camouflage bleu et charms Bape : une paire qui assume la couleur et le détail.',
  },
  {
    id: 'crocs-classic',
    slug: 'crocs-classic',
    name: 'Crocs classique beige',
    category: 'crocs',
    priceLabel: null,
    oldPriceLabel: null,
    image: '/images/products/crocs-classic.jpg',
    hoverImage: null,
    badge: null,
    sizes: ['36', '37', '38', '39', '40', '41', '42', '43', '44', '45'],
    summary:
      'Le modèle classique en beige, facile à porter avec tout. Confort immédiat, aucune prise de tête.',
  },
  {
    id: 'sac-lightning-blue',
    slug: 'sac-lightning-blue',
    name: 'Sac Lightning blue',
    category: 'sacs-a-dos',
    priceLabel: null,
    oldPriceLabel: null,
    image: '/images/products/sac-lightning-blue.jpg',
    hoverImage: null,
    badge: null,
    homeSlot: 'wide',
    sizes: ['Unique'],
    summary:
      "Un sac à dos noir traversé d'un éclair bleu. Assez de place pour le quotidien, assez de caractère pour tout.",
  },
  {
    id: 'sac-panther-rose',
    slug: 'sac-panther-rose',
    name: 'Sac Panther rose',
    category: 'sacs-a-dos',
    priceLabel: null,
    oldPriceLabel: null,
    image: '/images/products/sac-panther-rose.jpg',
    hoverImage: null,
    badge: 'Nouveau',
    sizes: ['Unique'],
    summary:
      "Un motif rose et noir qui ne passe pas inaperçu. La pièce forte d'une tenue simple.",
  },
]

export const getProduct = (slug) => products.find((product) => product.slug === slug)

export const getProductsByCategory = (category) =>
  products.filter((product) => product.category === category)

export const getHomeProducts = () => ({
  featured: products.find((product) => product.homeSlot === 'featured') || products[0],
  side: products.filter((product) => product.homeSlot === 'side').slice(0, 2),
  wide: products.find((product) => product.homeSlot === 'wide') || products[products.length - 1],
})

export const getRelatedProducts = (product, limit = 3) =>
  products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, limit)
