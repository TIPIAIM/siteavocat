import { lazy, Suspense } from "react";
import ArticleReadingLayout from "./ArticleReadingLayout";
import { getArticleShareMetadata } from "./articleShareMetadata";
import { useLanguage } from "../../LanguageContext";

const AffairOverview = lazy(() => import("./Affairpart1"));
const BusinessLawScope = lazy(() => import("./Affairpart2"));

export default function Affaires() {
  const { language } = useLanguage();
  const en = language === "en";
  const metadata = getArticleShareMetadata("affaires", language);
  const contents = [
    { id: "accompagnement", label: en ? "How the firm can help" : "L’accompagnement du cabinet" },
    { id: "domaines", label: en ? "Areas of business law" : "Les domaines du droit des affaires" },
    { id: "contrats", label: en ? "The role of contracts" : "Le rôle des contrats" },
  ];

  return (
    <ArticleReadingLayout
      category={en ? "Business law" : "Droit des affaires"}
      title={en ? "The importance of contracts in business law" : "Importance des contrats en droit des affaires"}
      summary={en
        ? "Discover how a well-drafted contract can protect your legal and commercial interests."
        : "Découvrez comment un contrat bien rédigé peut protéger vos intérêts juridiques et économiques."}
      image={metadata.image}
      imageAlt={metadata.imageAlt}
      seoTitle={metadata.title}
      seoDescription={metadata.description}
      seoKeywords={metadata.keywords}
      url={metadata.url}
      contents={contents}
    >
      <Suspense fallback={<p>{en ? "Loading article…" : "Chargement de l’article…"}</p>}>
        <AffairOverview />
        <BusinessLawScope />
      </Suspense>
      <section id="contrats">
        <h2>{en ? "Contracts: a foundation for business" : "Les contrats : une fondation pour les affaires"}</h2>
        <p>
          {en
            ? "Contracts play a central role in the operation and development of the business world. Their importance cannot be overstated:"
            : <>Les contrats occupent une place centrale dans le fonctionnement et le
          développement du monde des affaires. Voici pourquoi leur importance
          ne peut être sous-estimée :</>}
        </p>
        <h3>{en ? "An essential legal instrument" : "Un outil juridique indispensable"}</h3>
        <ul>
          <li>
            {en
              ? "Defining rights and obligations: contracts clearly set out the parties’ commitments."
              : <>Définition des droits et obligations : Les contrats définissent
            clairement les engagements des parties.
              </>}
          </li>
          <li>
            {en
              ? "A legal basis for resolving disputes: contracts provide evidence in the event of a dispute."
              : <>Base légale pour résoudre les différends : Ils servent de preuve en
            cas de conflits.
              </>}
          </li>
          <li>
            {en
              ? "Compliance with legal requirements: contracts help ensure compliance with the law."
              : "Respect des normes légales : Garantit la conformité avec les lois."}
          </li>
        </ul>
        <h3>{en ? "A strategic tool for businesses" : "Un outil stratégique pour les entreprises"}</h3>
        <ul>
          <li>
            {en
              ? "Securing commercial relationships: contracts strengthen trust between the parties."
              : <>Sécurisation des relations commerciales : Renforce la confiance
            entre les parties.
              </>}
          </li>
          <li>
            {en
              ? "Risk management: contracts help anticipate and limit potential problems."
              : <>Gestion des risques : Permet d’anticiper et limiter les problèmes
            potentiels.
              </>}
          </li>
          <li>
            {en
              ? "Flexibility and adaptability: contracts can include adjustable clauses to address change."
              : <>Flexibilité et adaptabilité : Inclut des clauses ajustables pour
            faire face aux changements.
              </>}
          </li>
        </ul>
        <h3>{en ? "A range of applications" : "Des applications variées"}</h3>
        <ul>
          <li>
            {en
              ? "Company law: joint venture and partnership agreements."
              : "Droit des sociétés : Contrats d’association, partenariats."}
          </li>
          <li>{en ? "Commercial law: sale, distribution and franchising." : "Droit commercial : Vente, distribution, franchise."}</li>
          <li>
            {en
              ? "Intellectual property: licensing, assignment and exploitation."
              : "Propriété intellectuelle : Licence, cession, exploitation."}
          </li>
        </ul>
        <p>
          <a
            href="https://aurelienbamde.com/2020/10/15/les-conditions-de-la-gestion-daffaires/"
            target="_blank"
            rel="noopener noreferrer"
          >
            {en ? "Read more" : "Lire plus"}
          </a>
        </p>
      </section>
    </ArticleReadingLayout>
  );
}
