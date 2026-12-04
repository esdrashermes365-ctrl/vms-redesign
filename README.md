# VMS · refonte du site

Site vitrine React + Vite de **Veli Multi Service**. Aucun back-end : le catalogue et
les contenus sont des données locales, prêtes à être remplacées par les informations
officielles de la boutique.

## Lancer le projet

```
npm install
npm run dev
npm run build
npm run preview
```

## Pages

| Route | Contenu |
| --- | --- |
| `/` | Accueil : hero, catégories, sélection produits, bande « More than a store » |
| `/boutique` | Catalogue filtrable par catégorie et recherche locale (`?categorie=`, `?q=`) |
| `/collections` | Présentation des quatre familles de produits |
| `/produit/:slug` | Fiche produit, choix de taille, accordéons, produits associés |
| `/contact` | Coordonnées et formulaire de contact (prérempli depuis une fiche produit) |
| `/mentions-legales` | Structure des mentions légales, à compléter |
| `/confidentialite` | Structure de la politique de confidentialité, à compléter |

Une route inconnue affiche la page 404.

## Ressources graphiques

Les visuels fournis par la boutique sont déjà intégrés dans `public/images/`. Le logo
détouré est utilisé dans le header et le footer, et le favicon reprend l'icône carrée.

| Fichier | Emplacement |
| --- | --- |
| `logo/vms-logo.png` | Logo officiel détouré (header et footer) |
| `favicon.png` | Icône de l'onglet du navigateur |
| `editorial/hero.jpg` | Grande photo du hero |
| `categories/crocs.jpg`, `sacs-a-dos.jpg`, `birkins.jpg`, `claquettes.jpg` | Cartes de catégories et visuels de collections |
| `products/birkin-beige.jpg`, `birkin-noir.jpg`, `birkin-marron.jpg` | Produits Birkins |
| `products/claquette-nike-grise.jpg`, `claquette-nike-rose.jpg` | Produits Claquettes |
| `products/crocs-bape.jpg`, `crocs-classic.jpg` | Produits Crocs |
| `products/sac-lightning-blue.jpg`, `sac-panther-rose.jpg` | Produits Sacs à dos |
| `editorial/identite.jpg` | Photo lifestyle de la section « More than a store » |

Pour remplacer une photo, conserve le même nom de fichier ou mets à jour le chemin
dans `src/data/site.js` / `src/data/products.js`. Les visuels promotionnels contenant
des prix, un numéro de téléphone ou des textes incrustés n'ont volontairement pas été
utilisés.

## Renseigner le contenu réel

- `src/data/products.js` : noms, prix (`priceLabel`), ancien prix si la promo est
  vérifiée, tailles, descriptions. Ajoute les photos correspondant aux chemins indiqués.
- `src/data/site.js` : liens de navigation, textes éditoriaux, coordonnées, horaires,
  réseaux vérifiés, liens légaux.
- `src/pages/Legal.jsx` et `src/pages/Privacy.jsx` : informations juridiques réelles.

Un champ à `null` affiche un repère « À renseigner ». Les prix valent
« Prix sur demande » tant qu'ils ne sont pas confirmés.

## Fonctionnement

- Les filtres de la boutique et la recherche sont **locaux** (pas de WordPress ni d'API).
- Le formulaire de contact prépare un e-mail (`mailto:`) dès que `footer.email` est
  renseigné dans `src/data/site.js`. Sans adresse, il affiche un message explicite.
- Aucun paiement ni compte client.

## Déployer sur Vercel

1. Pousse le dossier sur GitHub (`node_modules` et `dist` sont ignorés par `.gitignore`).
2. Sur vercel.com, **Add New > Project**, importe le dépôt. Vercel détecte Vite : commande `npm run build`, dossier de sortie `dist`.
3. Clique sur **Deploy**.

`vercel.json` fait le reste : les liens directs (`/boutique`, `/produit/birkin-noir`) renvoient
vers l'application au lieu d'une 404, les en-têtes de sécurité sont actifs (HTTPS forcé,
CSP, anti-clickjacking) et les images et scripts sont mis en cache.

Les polices Inter et Oswald sont servies par le site lui-même (paquets `@fontsource-variable`),
sans appel à Google.

### Domaine personnalisé

Au build, `vite.config.js` génère `robots.txt`, `sitemap.xml` et les balises `og:image` / `og:url`
à partir de l'URL de production exposée par Vercel. Si tu branches un domaine à toi
(par exemple `velimultiservice.com`), ajoute la variable d'environnement
`SITE_URL=https://velimultiservice.com` dans **Settings > Environment Variables**, puis redéploie.

## À renseigner avant d'annoncer le site

Ces éléments sont visibles en ligne tant qu'ils ne sont pas remplis. Rien n'a été inventé.

- `src/data/site.js` : adresse, téléphone, e-mail, horaires, liens Instagram, TikTok, WhatsApp. Tant que `footer.email` est vide, le formulaire de contact n'envoie rien.
- `src/data/products.js` : prix, tailles et descriptions confirmés.
- `src/pages/Legal.jsx` et `src/pages/Privacy.jsx` : informations juridiques réelles (éditeur, hébergeur, durée de conservation, droits). Le bandeau « À compléter avant mise en ligne » disparaît en retirant la note dans `src/components/LegalPage.jsx`.

## Hors périmètre

Pas de bandeau cookies ni de mesure d'audience : le site ne dépose aucun cookie et n'appelle
aucun service tiers. Si tu ajoutes Google Analytics ou Meta Pixel, il faudra un bandeau avec
refus possible et une mise à jour de la CSP dans `vercel.json`. Pas de back-end, de paiement
ni de compte client. Les balises de page sont posées côté navigateur : les robots qui
n'exécutent pas le JavaScript voient les balises de l'accueil.
