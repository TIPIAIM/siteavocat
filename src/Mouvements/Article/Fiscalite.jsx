import ArticleReadingLayout from "./ArticleReadingLayout";
import { articleShareMetadata } from "./articleShareMetadata";

const contents = [
  { id: "enjeux-fiscaux", label: "Les enjeux de la fiscalité" },
  { id: "types-impots", label: "Les types d’impôts" },
  { id: "defis-fiscalite", label: "Les défis de la fiscalité" },
  { id: "innovation", label: "Impact sur l’innovation" },
];

export default function Fiscalite() {
  const metadata = articleShareMetadata.fiscalite;

  return (
    <ArticleReadingLayout
      category="Fiscalité"
      title="L’impact de la fiscalité"
      summary="Comprendre les effets des choix fiscaux sur la gestion, la conformité et le développement des entreprises."
      image={metadata.image}
      imageAlt={metadata.imageAlt}
      seoTitle={metadata.title}
      seoDescription={metadata.description}
      seoKeywords={metadata.keywords}
      url={metadata.url}
      contents={contents}
    >
      <section id="enjeux-fiscaux">
        <h2>Les enjeux de la fiscalité</h2>
        <p>
          La fiscalité occupe une place centrale dans la gestion des
          entreprises, déterminant en grande partie leur rentabilité et leur
          capacité à se développer. Elle agit comme un levier financier capable
          d’encourager ou de freiner l’investissement, l’innovation et la
          croissance économique. Une incitation fiscale bien conçue peut offrir
          des incitations favorables aux entreprises, stimulant la recherche et
          le développement ou facilitant l’accès à de nouveaux marchés. En
          revanche, une charge fiscale excessive ou mal adaptée peut nuire à la
          compétitivité des entreprises, particulièrement dans les secteurs
          sensibles à la concurrence internationale. Au-delà de son rôle
          économique, la fiscalité joue également une fonction sociale en
          contribuant aux politiques publiques et à la redistribution des
          richesses. Les entreprises doivent donc concilier leur responsabilité
          fiscale avec leurs objectifs de performance financière. Il est
          essentiel pour les dirigeants d’entreprises de comprendre les
          implications fiscales sur leurs activités, notamment en matière de
          gestion des coûts, de conformité aux lois en vigueur, et
          d’optimisation fiscale légale. Pour mieux appréhender ces dynamiques
          et explorer les stratégies possibles, consultez ces articles{" "}
          <a
            href="https://dgi.gov.gn/"
            target="_blank"
            rel="noopener noreferrer"
          >
            ici
          </a>{" "}
          et{" "}
          <a
            href="https://www.govserv.org/GN/Conakry/1074407922579444/Direction-G%C3%A9n%C3%A9rale-des-Imp%C3%B4ts-de-la-R%C3%A9publique-de-Guin%C3%A9e"
            target="_blank"
            rel="noopener noreferrer"
          >
            là
          </a>
          . Ces ressources offrent un éclairage détaillé sur les enjeux et
          opportunités liés à la fiscalité dans le monde des affaires.
        </p>
        <p>
          Nos objectifs sont de fournir des conseils juridiques précis et
          efficaces dans le cadre fiscal afin d’aider les entreprises à :
        </p>
        <ul>
          <li>Optimiser leur fiscalité tout en restant conformes à la loi.</li>
          <li>Gérer efficacement les audits fiscaux et les litiges.</li>
          <li>
            Éviter les pénalités grâce à une gestion proactive des obligations
            fiscales.
          </li>
          <li>
            Profiter des avantages fiscaux tels que les crédits d’impôt pour la
            recherche et l’innovation.
          </li>
          <li>
            Élaborer des stratégies fiscales alignées avec leurs objectifs
            commerciaux.
          </li>
        </ul>
      </section>

      <section id="types-impots">
        <h2>Les types d’impôts</h2>
        <p>
          Les entreprises doivent s’acquitter de divers types d’impôts,
          notamment :
        </p>
        <ul>
          <li>Impôt sur les sociétés</li>
          <li>Taxe sur la valeur ajoutée (TVA)</li>
          <li>Taxe foncière</li>
          <li>Contributions sociales</li>
        </ul>
      </section>

      <section id="defis-fiscalite">
        <h2>Les défis de la fiscalité</h2>
        <p>
          Une fiscalité complexe peut entraîner des coûts de conformité élevés
          pour les entreprises et limiter leur compétitivité.
        </p>
      </section>

      <section id="innovation">
        <h2>Impact sur l’innovation</h2>
        <p>
          Une fiscalité incitative, comme les crédits d’impôt pour la recherche,
          peut encourager l’innovation et stimuler la croissance économique.
        </p>
      </section>
    </ArticleReadingLayout>
  );
}
