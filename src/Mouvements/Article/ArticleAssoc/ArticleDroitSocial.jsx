import styled from "styled-components";

const PublicationMeta = styled.p`
  color: var(--aod-muted) !important;
  font-size: 0.82rem !important;
`;

const ResourceCard = styled.div`
  padding: 1.2rem;
  border: 1px solid var(--aod-border);
  border-left: 3px solid var(--aod-gold);
  border-radius: 0.45rem;
  background: var(--aod-surface);

  h3 {
    margin-top: 0;
  }

  p:last-child {
    margin-bottom: 0;
  }
`;

export default function ArticleDroitSocial() {
  return (
    <>
      <section id="reglement-interieur">
        <h2>Commentaire de l’article 211.10 du Code du Travail</h2>
        <PublicationMeta>
          9 avril 2025 : Paul Lamah, juriste chez AOD-AVOCATS
        </PublicationMeta>
        <p>
          <strong>L’article dispose que :</strong>
        </p>
        <blockquote>
          « L’élaboration d’un règlement intérieur est obligatoire dans toutes
          les entreprises et tous les établissements employant habituellement au
          moins vingt-cinq salariés. »
        </blockquote>
        <p>
          Ce texte engage une réflexion sur la nécessité, les enjeux et les
          modalités de la mise en place d’un règlement intérieur dans les
          entreprises guinéennes, en particulier en ce qui concerne les droits
          des travailleurs et les obligations des employeurs.
        </p>
        <p>
          <strong>
            L’obligation de l’élaboration d’un règlement intérieur
          </strong>{" "}
          vise à encadrer la relation de travail au sein des entreprises, en
          garantissant un cadre juridique précis pour la gestion des rapports
          entre l’employeur et les salariés.
        </p>
        <p>
          Le règlement intérieur, étant un document contractuel interne, joue un
          rôle fondamental en fixant :
        </p>
        <ul>
          <li>Les règles de discipline</li>
          <li>Les normes de sécurité</li>
          <li>Les conditions d’hygiène</li>
          <li>La discipline au sein de l’entreprise</li>
        </ul>
        <p>
          Ce dispositif met aussi en place un seuil d’obligation : il concerne
          uniquement les entreprises qui emploient au moins 25 salariés de
          manière habituelle.
        </p>
        <p>
          Cela est justifié par le fait que dans les grandes entreprises, la
          gestion des relations de travail devient plus complexe et nécessite
          un cadre formel pour :
        </p>
        <ul>
          <li>Prévenir les conflits</li>
          <li>Organiser la discipline</li>
          <li>Garantir une harmonisation des pratiques</li>
        </ul>
        <p>
          L’objectif est ainsi de <strong>protéger les droits des salariés</strong>{" "}
          tout en assurant la bonne marche de l’entreprise.
        </p>
      </section>

      <section id="complementary-articles">
        <h2>Pour aller plus loin</h2>
        <ResourceCard>
          <h3>Les dernières réformes du droit des contrats</h3>
          <p>
            Un aperçu des modifications récentes dans le droit des contrats et
            leurs implications pour les entreprises.
          </p>
          <PublicationMeta>15 mars 2024</PublicationMeta>
        </ResourceCard>
      </section>
    </>
  );
}
