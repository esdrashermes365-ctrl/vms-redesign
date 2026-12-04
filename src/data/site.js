// Contenu éditorial du site.
// Les champs marqués TODO doivent être renseignés avec les informations
// officielles de VMS : rien n'est inventé à leur place.

export const site = {
  name: 'Veli Multi Service',
  short: 'VMS',
  year: 2026,
  tagline: 'Une sélection streetwear et accessoires, au juste prix.',
  description:
    'Veli Multi Service : une sélection resserrée de pièces et accessoires streetwear, choisie une à une.',
  // TODO : URL réelle de la boutique si elle diffère de la page /boutique.
  shopUrl: '/boutique',
}

// TODO : remplacer par les URLs réelles de velimultiservice.com si les pages
// ne sont pas celles de cette maquette.
export const nav = [
  { label: 'Accueil', to: '/' },
  { label: 'Boutique', to: '/boutique' },
  { label: 'Collections', to: '/collections' },
  { label: 'Contact', to: '/contact' },
]

export const hero = {
  eyebrow: 'Collection 2026 — Nouveautés',
  titleLead: 'Define your',
  titleAccent: 'own',
  titleTail: 'style.',
  text:
    "Les pièces et accessoires qui donnent du caractère à ton quotidien. Une sélection resserrée, des produits vérifiés, un style qui n'appartient qu'à toi.",
  cta: { label: 'Découvrir la boutique', to: '/boutique' },
  secondary: { label: 'Voir la collection', to: '/collections' },
  image: '/images/editorial/hero.jpg',
  imageSlot: 'Photo éditoriale — 4:5',
}

export const categories = [
  {
    id: 'crocs',
    slug: 'crocs',
    index: '01',
    name: 'Crocs',
    image: '/images/categories/crocs.jpg',
    description:
      'Le confort qui assume la couleur. Des modèles faciles à porter, du matin au soir.',
  },
  {
    id: 'sacs-a-dos',
    slug: 'sacs-a-dos',
    index: '02',
    name: 'Sacs à dos',
    image: '/images/categories/sacs-a-dos.jpg',
    description:
      'Un format pratique pour le quotidien, sans sacrifier le style. À porter en ville comme en voyage.',
  },
  {
    id: 'birkins',
    slug: 'birkins',
    index: '03',
    name: 'Birkins',
    image: '/images/categories/birkins.jpg',
    description:
      'Une silhouette structurée et des finitions soignées. La pièce qui change une tenue simple.',
  },
  {
    id: 'claquettes',
    slug: 'claquettes',
    index: '04',
    name: 'Claquettes',
    image: '/images/categories/claquettes.jpg',
    description:
      "L'essentiel de l'été, version streetwear. Confort immédiat, allure décontractée.",
  },
]

export const getCategory = (idOrSlug) =>
  categories.find((category) => category.slug === idOrSlug || category.id === idOrSlug) || null

export const brand = {
  eyebrow: "L'esprit VMS",
  title: 'More than a store.',
  text:
    "VMS, c'est une boutique de quartier avec une sélection de grandes enseignes. On choisit peu, on vérifie tout, et on te dit franchement ce qui vaut le détour.",
  image: '/images/editorial/identite.jpg',
  imageSlot: 'Photo lifestyle — 4:3',
  cta: { label: 'Nous contacter', to: '/contact' },
}

export const footer = {
  // TODO : coordonnées officielles de la boutique.
  address: null,
  phone: null,
  email: null,
  hours: null,
  // TODO : vérifier chaque lien avant mise en ligne.
  socials: [
    { label: 'Instagram', href: null },
    { label: 'TikTok', href: null },
    { label: 'WhatsApp', href: null },
  ],
  legal: [
    { label: 'Mentions légales', to: '/mentions-legales' },
    { label: 'Politique de confidentialité', to: '/confidentialite' },
  ],
}

export const contactPage = {
  eyebrow: 'Contact',
  title: 'Parlons de ta prochaine pièce.',
  intro:
    "Une question sur un produit, une taille ou une commande ? Écris-nous : on te répond avec le stock et le prix exact.",
  // TODO : renseigner les coordonnées réelles.
  channels: [
    { label: 'Téléphone', value: null, href: null },
    { label: 'E-mail', value: null, href: null },
    { label: 'WhatsApp', value: null, href: null },
  ],
  hours: null,
}
