import { lazy, Suspense } from "react";
import ArticleReadingLayout from "./ArticleReadingLayout";
import { articleShareMetadata } from "./articleShareMetadata";

const AffairOverview = lazy(() => import("./Affairpart1"));
const BusinessLawScope = lazy(() => import("./Affairpart2"));

const contents = [
  { id: "accompagnement", label: "L’accompagnement du cabinet" },
  { id: "domaines", label: "Les domaines du droit des affaires" },
  { id: "contrats", label: "Le rôle des contrats" },
];

export default function Affaires() {
  const metadata = articleShareMetadata.affaires;

  return (
    <ArticleReadingLayout
      category="Droit des affaires"
      title="Importance des contrats en droit des affaires"
      summary="Découvrez comment un contrat bien rédigé peut protéger vos intérêts juridiques et économiques."
      image={metadata.image}
      imageAlt={metadata.imageAlt}
      seoTitle={metadata.title}
      seoDescription={metadata.description}
      seoKeywords={metadata.keywords}
      url={metadata.url}
      contents={contents}
    >
      <Suspense fallback={<p>Chargement de l’article…</p>}>
        <AffairOverview />
        <BusinessLawScope />
      </Suspense>
      <section id="contrats">
        <h2>Les contrats : une fondation pour les affaires</h2>
        <p>
          Les contrats occupent une place centrale dans le fonctionnement et le
          développement du monde des affaires. Voici pourquoi leur importance
          ne peut être sous-estimée :
        </p>
        <h3>Un outil juridique indispensable</h3>
        <ul>
          <li>
            Définition des droits et obligations : Les contrats définissent
            clairement les engagements des parties.
          </li>
          <li>
            Base légale pour résoudre les différends : Ils servent de preuve en
            cas de conflits.
          </li>
          <li>
            Respect des normes légales : Garantit la conformité avec les lois.
          </li>
        </ul>
        <h3>Un outil stratégique pour les entreprises</h3>
        <ul>
          <li>
            Sécurisation des relations commerciales : Renforce la confiance
            entre les parties.
          </li>
          <li>
            Gestion des risques : Permet d’anticiper et limiter les problèmes
            potentiels.
          </li>
          <li>
            Flexibilité et adaptabilité : Inclut des clauses ajustables pour
            faire face aux changements.
          </li>
        </ul>
        <h3>Des applications variées</h3>
        <ul>
          <li>
            Droit des sociétés : Contrats d’association, partenariats.
          </li>
          <li>Droit commercial : Vente, distribution, franchise.</li>
          <li>
            Propriété intellectuelle : Licence, cession, exploitation.
          </li>
        </ul>
        <p>
          <a
            href="https://aurelienbamde.com/2020/10/15/les-conditions-de-la-gestion-daffaires/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Lire plus
          </a>
        </p>
      </section>
    </ArticleReadingLayout>
  );
}
