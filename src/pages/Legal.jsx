import { Link } from 'react-router-dom'
import LegalPage from '../components/LegalPage.jsx'

export default function Legal() {
  return (
    <LegalPage
      eyebrow="Informations légales"
      title="Mentions légales"
      intro="Les informations relatives à l'éditeur, à l'hébergement et à la propriété intellectuelle du site."
      updated="à renseigner"
      sections={[
        {
          title: 'Éditeur du site',
          body: (
            <>
              <p>
                Le site est édité par <strong>Veli Multi Service</strong>.
              </p>
              <p>
                Forme juridique, adresse du siège, numéro d'immatriculation, capital et numéro de
                TVA : <span className="todo">à compléter</span>.
              </p>
            </>
          ),
        },
        {
          title: 'Hébergement',
          body: (
            <p>
              Nom de l'hébergeur, adresse et téléphone :{' '}
              <span className="todo">à compléter</span>.
            </p>
          ),
        },
        {
          title: 'Propriété intellectuelle',
          body: (
            <>
              <p>
                Les textes, visuels, logos et éléments graphiques présents sur ce site sont la
                propriété de VMS ou de leurs auteurs respectifs. Toute reproduction sans
                autorisation est interdite.
              </p>
              <p>
                Les photos produits sont fournies par la boutique et restent non contractuelles :
                les détails exacts de chaque pièce sont à confirmer avant commande.
              </p>
            </>
          ),
        },
        {
          title: 'Responsabilité',
          body: (
            <p>
              VMS s'efforce de maintenir les informations du site à jour. Les prix, stocks et
              disponibilités doivent toutefois être confirmés avec la boutique avant toute commande.
            </p>
          ),
        },
        {
          title: 'Données personnelles et cookies',
          body: (
            <p>
              Le traitement des données est détaillé dans la{' '}
              <Link to="/confidentialite">politique de confidentialité</Link>. La configuration des
              cookies et outils de mesure d'audience reste <span className="todo">à définir</span>.
            </p>
          ),
        },
        {
          title: 'Contact',
          body: (
            <p>
              Pour toute question relative au site :{' '}
              <Link to="/contact">utiliser la page contact</Link>. Les coordonnées officielles
              seront ajoutées avant la mise en ligne.
            </p>
          ),
        },
      ]}
    />
  )
}
