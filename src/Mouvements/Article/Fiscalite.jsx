import ArticleReadingLayout from "./ArticleReadingLayout";
import { getArticleShareMetadata } from "./articleShareMetadata";
import { useLanguage } from "../../LanguageContext";

export default function Fiscalite() {
  const { language } = useLanguage();
  const en = language === "en";
  const metadata = getArticleShareMetadata("fiscalite", language);
  const contents = [
    { id: "enjeux-fiscaux", label: en ? "Tax issues" : "Les enjeux de la fiscalité" },
    { id: "types-impots", label: en ? "Types of tax" : "Les types d’impôts" },
    { id: "defis-fiscalite", label: en ? "Tax challenges" : "Les défis de la fiscalité" },
    { id: "innovation", label: en ? "Impact on innovation" : "Impact sur l’innovation" },
  ];

  return (
    <ArticleReadingLayout
      category={en ? "Taxation" : "Fiscalité"}
      title={en ? "The impact of taxation" : "L’impact de la fiscalité"}
      summary={en
        ? "Understand how tax decisions affect the management, compliance and growth of businesses."
        : "Comprendre les effets des choix fiscaux sur la gestion, la conformité et le développement des entreprises."}
      image={metadata.image}
      imageAlt={metadata.imageAlt}
      seoTitle={metadata.title}
      seoDescription={metadata.description}
      seoKeywords={metadata.keywords}
      url={metadata.url}
      contents={contents}
    >
      <section id="enjeux-fiscaux">
        <h2>{en ? "Tax issues" : "Les enjeux de la fiscalité"}</h2>
        <p>
          {en
            ? "Taxation plays a central role in business management, largely determining profitability and the capacity to grow. It is a financial lever that can encourage or hinder investment, innovation and economic growth. A well-designed tax incentive can benefit businesses by stimulating research and development or facilitating access to new markets. Conversely, an excessive or poorly tailored tax burden can undermine business competitiveness, particularly in sectors exposed to international competition. Beyond its economic role, taxation also serves a social function by contributing to public policy and the redistribution of wealth. Businesses must therefore reconcile their tax responsibilities with their financial performance objectives. Business leaders need to understand the tax implications of their activities, particularly in relation to cost management, compliance with current legislation and lawful tax planning. To explore these dynamics and possible strategies, consult these articles "
            : <>La fiscalité occupe une place centrale dans la gestion des
          entreprises, déterminant en grande partie leur rentabilité et leur
          capacité à se développer. Elle agit comme un levier financier capable
          d’encourager ou de freiner l’investissement, l’innovation et la
          croissance économique.</>} Une incitation fiscale bien conçue peut offrir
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
            {en ? "here" : "ici"}
          </a>{" "}
          et{" "}
          <a
            href="https://www.govserv.org/GN/Conakry/1074407922579444/Direction-G%C3%A9n%C3%A9rale-des-Imp%C3%B4ts-de-la-R%C3%A9publique-de-Guin%C3%A9e"
            target="_blank"
            rel="noopener noreferrer"
          >
            {en ? "there" : "là"}
          </a>
          {en
            ? ". These resources provide detailed insight into the issues and opportunities associated with taxation in business."
            : <>. Ces ressources offrent un éclairage détaillé sur les enjeux et
          opportunités liés à la fiscalité dans le monde des affaires.
            </>}
        </p>
        <p>
          {en
            ? "Our objectives are to provide precise and effective tax-law advice to help businesses:"
            : <>Nos objectifs sont de fournir des conseils juridiques précis et
          efficaces dans le cadre fiscal afin d’aider les entreprises à :
            </>}
        </p>
        <ul>
          <li>{en ? "Optimise their tax position while remaining compliant with the law." : "Optimiser leur fiscalité tout en restant conformes à la loi."}</li>
          <li>{en ? "Manage tax audits and disputes effectively." : "Gérer efficacement les audits fiscaux et les litiges."}</li>
          <li>
            {en
              ? "Avoid penalties through proactive management of tax obligations."
              : <>Éviter les pénalités grâce à une gestion proactive des obligations
            fiscales.
              </>}
          </li>
          <li>
            {en
              ? "Make use of tax benefits such as research and innovation tax credits."
              : <>Profiter des avantages fiscaux tels que les crédits d’impôt pour la
            recherche et l’innovation.
              </>}
          </li>
          <li>
            {en
              ? "Develop tax strategies aligned with their business objectives."
              : <>Élaborer des stratégies fiscales alignées avec leurs objectifs
            commerciaux.
              </>}
          </li>
        </ul>
      </section>

      <section id="types-impots">
        <h2>{en ? "Types of tax" : "Les types d’impôts"}</h2>
        <p>
          {en
            ? "Businesses may be liable for various types of tax, including:"
            : "Les entreprises doivent s’acquitter de divers types d’impôts, notamment :"}
        </p>
        <ul>
          <li>{en ? "Corporation tax" : "Impôt sur les sociétés"}</li>
          <li>{en ? "Value added tax (VAT)" : "Taxe sur la valeur ajoutée (TVA)"}</li>
          <li>{en ? "Property tax" : "Taxe foncière"}</li>
          <li>{en ? "Social security contributions" : "Contributions sociales"}</li>
        </ul>
      </section>

      <section id="defis-fiscalite">
        <h2>{en ? "Tax challenges" : "Les défis de la fiscalité"}</h2>
        <p>
          {en
            ? "A complex tax system can result in high compliance costs for businesses and limit their competitiveness."
            : "Une fiscalité complexe peut entraîner des coûts de conformité élevés pour les entreprises et limiter leur compétitivité."}
        </p>
      </section>

      <section id="innovation">
        <h2>{en ? "Impact on innovation" : "Impact sur l’innovation"}</h2>
        <p>
          {en
            ? "Tax incentives, such as research tax credits, can encourage innovation and stimulate economic growth."
            : "Une fiscalité incitative, comme les crédits d’impôt pour la recherche, peut encourager l’innovation et stimuler la croissance économique."}
        </p>
      </section>
    </ArticleReadingLayout>
  );
}
