import ArticleReadingLayout from "./ArticleReadingLayout";
import { getArticleShareMetadata } from "./articleShareMetadata";
import { useLanguage } from "../../LanguageContext";

export default function Minier() {
  const { language } = useLanguage();
  const en = language === "en";
  const metadata = getArticleShareMetadata("minier", language);
  const contents = [
    { id: "droit-minier", label: en ? "Mining and environmental law" : "Droit minier et environnement" },
    { id: "litiges", label: en ? "Mining and environmental disputes" : "Les litiges miniers et environnementaux" },
    { id: "types-litiges", label: en ? "Types of mining disputes" : "Les différents types de litiges" },
    { id: "risques", label: en ? "Associated legal risks" : "Les risques juridiques associés" },
    { id: "strategies", label: en ? "Defence and resolution strategies" : "Les stratégies de défense et de résolution" },
  ];

  return (
    <ArticleReadingLayout
      category={en ? "Mining and environmental law" : "Droit minier et environnemental"}
      title={en ? "Mining and environmental disputes" : "Les litiges miniers et environnementaux"}
      summary={en
        ? "An overview of the legal and environmental issues associated with mining activities."
        : "Un aperçu des enjeux juridiques et environnementaux liés aux activités minières."}
      image={metadata.image}
      imageAlt={metadata.imageAlt}
      seoTitle={metadata.title}
      seoDescription={metadata.description}
      seoKeywords={metadata.keywords}
      url={metadata.url}
      contents={contents}
    >
      <section id="droit-minier">
        <h2>{en ? "Mining and environmental law" : "Droit minier et environnement"}</h2>
        <p>
          {en
            ? "Mining law and environmental law are closely linked because mining activities often have a significant impact on the environment. Reform of the Mining Code aims to better integrate environmental considerations into the procedures for granting mining titles and to strengthen the assessment of mining projects’ ecological impacts."
            : <>Le droit minier et le droit de l’environnement sont étroitement liés,
          car les activités minières ont souvent des impacts significatifs sur
          l’environnement. Une réforme du code minier vise à mieux intégrer les
          considérations environnementales dans les procédures d’octroi de
          titres miniers et à renforcer l’évaluation des impacts écologiques des
          projets miniers.</>}
        </p>
        <p>
          {en ? "For further information, see:" : "Pour approfondir ce sujet, consultez ces articles :"}{" "}
          <a
            href="https://www.vie-publique.fr/rapport/32093-droit-minier-et-droit-de-lenvironnement"
            target="_blank"
            rel="noopener noreferrer"
          >
            Vie Publique
          </a>{" "}
          et{" "}
          <a
            href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000046554631/2023-07-01"
            target="_blank"
            rel="noopener noreferrer"
          >
            Légifrance
          </a>
          .
        </p>
      </section>

      <section id="litiges">
        <h2>{en ? "Mining and environmental disputes" : "Les litiges miniers et environnementaux"}</h2>
        <p>
          {en
            ? "Mining and environmental disputes are often complex and require particular care to minimise legal risks and protect the environment. In this context, it is essential to consider several legal and environmental factors that may affect businesses operating in the mining sector."
            : <>Les litiges miniers et environnementaux sont souvent complexes et
          nécessitent une attention particulière pour minimiser les risques
          juridiques et protéger l’environnement. Dans ce contexte, il est
          essentiel de prendre en compte plusieurs aspects légaux et
          environnementaux qui peuvent affecter les entreprises opérant dans le
          secteur minier.</>}
        </p>
        <p>
          {en
            ? "Our objectives are to provide strategic legal advice to help businesses:"
            : <>Nos objectifs sont de fournir des conseils juridiques stratégiques
          afin d’aider les entreprises à :
            </>}
        </p>
        <ul>
          <li>
            {en
              ? "Manage conflicts relating to mining extraction and its environmental impact."
              : <>Gérer les conflits liés à l’extraction minière et à l’impact
            environnemental.
              </>}
          </li>
          <li>
            {en
              ? "Comply with local and international regulations governing the exploitation of natural resources."
              : <>Conformité avec les régulations locales et internationales
            concernant l’exploitation des ressources naturelles.
              </>}
          </li>
          <li>
            {en
              ? "Minimise the risk of fines and penalties for non-compliance with environmental standards."
              : <>Minimiser les risques d’amendes et de sanctions pour non-respect des
            normes environnementales.
              </>}
          </li>
          <li>
            {en
              ? "Seek amicable solutions before commencing court proceedings."
              : <>Trouver des solutions amiables avant de se lancer dans des
            procédures judiciaires.
              </>}
          </li>
          <li>
            {en
              ? "Protect their reputation while complying with environmental standards."
              : <>Préserver leur réputation tout en respectant les normes
            environnementales.
              </>}
          </li>
        </ul>
      </section>

      <section id="types-litiges">
        <h2>{en ? "Types of mining disputes" : "Les différents types de litiges miniers"}</h2>
        <p>{en ? "Mining businesses may face disputes concerning:" : "Les entreprises minières peuvent être confrontées à des litiges concernant :"}</p>
        <ul>
          <li>{en ? "Illegal extraction of resources" : "Extraction illégale de ressources"}</li>
          <li>{en ? "Breach of mining contracts" : "Violation des contrats d’exploitation"}</li>
          <li>{en ? "Breach of mining permits" : "Non-respect des permis d’exploitation minière"}</li>
          <li>{en ? "Environmental damage caused by mining activities" : "Dommages environnementaux causés par les activités minières"}</li>
        </ul>
      </section>

      <section id="risques">
        <h2>{en ? "Associated legal risks" : "Les risques juridiques associés"}</h2>
        <p>
          {en
            ? "These disputes can have serious legal consequences, including fines, suspension of operations or court proceedings."
            : "Ces litiges peuvent entraîner des conséquences juridiques graves, notamment des amendes, des arrêts d’activités, ou des poursuites judiciaires."}
        </p>
      </section>

      <section id="strategies">
        <h2>{en ? "Defence and resolution strategies" : "Les stratégies de défense et de résolution"}</h2>
        <p>
          {en
            ? "It is essential to assess legal risks and seek to resolve disputes strategically, prioritising mediation or amicable solutions."
            : <>Il est essentiel d’évaluer les risques juridiques et de chercher à
          résoudre les conflits de manière stratégique, en privilégiant la
          médiation ou les solutions amiables.</>}
        </p>
      </section>
    </ArticleReadingLayout>
  );
}
