import { Link } from 'react-router-dom'
import LegalPage from '../components/LegalPage.jsx'

export default function Privacy() {
  return (
    <LegalPage
      eyebrow="Données personnelles"
      title="Politique de confidentialité"
      intro="Comment les données transmises via le site sont utilisées, conservées et protégées."
      updated="à renseigner"
      sections={[
        {
          title: 'Responsable du traitement',
          body: (
            <p>
              Le responsable du traitement est <strong>Veli Multi Service</strong>. Coordonnées et
              représentant légal : <span className="todo">à compléter</span>.
            </p>
          ),
        },
        {
          title: 'Données collectées',
          body: (
            <p>
              Le formulaire de contact peut collecter le nom, l'adresse e-mail, le sujet et le
              contenu du message. Aucun champ de paiement n'est présent sur le site.
            </p>
          ),
        },
        {
          title: 'Finalités et base légale',
          body: (
            <p>
              Les données sont utilisées uniquement pour répondre aux demandes envoyées via le
              formulaire. La base légale, les finalités exactes et les éventuels prestataires
              restent <span className="todo">à préciser</span>.
            </p>
          ),
        },
        {
          title: 'Durée de conservation',
          body: (
            <p>
              Durée de conservation des messages et des données de contact :{' '}
              <span className="todo">à définir</span>.
            </p>
          ),
        },
        {
          title: 'Destinataires et sous-traitants',
          body: (
            <p>
              Les destinataires internes et les prestataires techniques (hébergement, e-mail,
              mesure d'audience) doivent être listés ici : <span className="todo">à compléter</span>.
            </p>
          ),
        },
        {
          title: 'Vos droits',
          body: (
            <p>
              Tu peux demander l'accès, la rectification ou la suppression de tes données. Le canal
              exact d'exercice de ces droits reste <span className="todo">à renseigner</span>.
            </p>
          ),
        },
        {
          title: "Cookies et mesure d'audience",
          body: (
            <p>
              Aucun outil de mesure d'audience n'est configuré dans cette maquette. La présence de
              cookies, leur finalité et le bandeau de consentement restent{' '}
              <span className="todo">à définir</span>.
            </p>
          ),
        },
        {
          title: 'Contact',
          body: (
            <p>
              Pour toute question relative à tes données :{' '}
              <Link to="/contact">utiliser la page contact</Link>.
            </p>
          ),
        },
      ]}
    />
  )
}
