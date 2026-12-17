import { lazy, Suspense } from "react";
import styled from "styled-components";
import { ArrowUpRight } from "lucide-react";
import { images } from "../../assets/images";
import ArticleReadingLayout from "./ArticleReadingLayout";
import { getArticleShareMetadata } from "./articleShareMetadata";
import { useLanguage } from "../../LanguageContext";

const ArticleDroitPenl = lazy(() =>
  import("./ArticleAssoc/ArticleDroitPenl")
);

const ResourceGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr));
  gap: 1rem;
  margin-top: 1.25rem;
`;

const ResourceCard = styled.article`
  display: flex;
  min-width: 0;
  flex-direction: column;
  padding: 1.1rem;
  border: 1px solid var(--aod-border);
  border-radius: var(--aod-radius);
  background: var(--aod-surface);

  h3 {
    margin: 0 0 0.65rem;
    color: var(--aod-navy);
    font-size: 1.05rem;
  }

  p {
    margin: 0 0 1rem;
    font-size: 0.9rem;
  }
`;

const ResourceLink = styled.a`
  display: inline-flex;
  min-height: 2.6rem;
  align-items: center;
  align-self: flex-start;
  gap: 0.4rem;
  margin-top: auto;
  color: var(--aod-blue) !important;
  font-size: 0.86rem;

  &:focus-visible {
    outline: 3px solid var(--aod-accent);
    outline-offset: 3px;
  }
`;

const resources = [
  {
    title: "Introduction",
    description:
      "Découvrez les bases du droit pénal et ses objectifs pour maintenir l'ordre public.",
    image: images.image,
    link: "https://derechos.org/intlaw/doc/gin1.html",
  },
  {
    title: "Objectifs",
    description:
      "Le droit pénal vise la prévention des actes nuisibles à la société, leur répression, et la réinsertion des condamnés.",
    image: images.assistance,
    link: "https://interfacelonny.com/documents/do-1600922216",
  },
  {
    title: "Catégories d'infractions",
    description:
      "Les infractions sont classées selon leur gravité : contraventions, délits, et crimes, chacune avec des peines adaptées.",
    image: images.categor,
    link: "https://derechos.org/intlaw/doc/gin1.html",
  },
  {
    title: "Les acteurs clés",
    description:
      "Les acteurs principaux incluent le ministère public, le juge d'instruction, les avocats, la police, et les victimes.",
    link: "https://www.cnhj-guinee.org/publication/code-penal-guinee/",
  },
];

const englishResources = [
  {
    title: "Introduction",
    description:
      "Learn the fundamentals of criminal law and its aims in maintaining public order.",
  },
  {
    title: "Aims",
    description:
      "Criminal law seeks to prevent conduct harmful to society, punish offenders and reintegrate those convicted.",
  },
  {
    title: "Categories of offences",
    description:
      "Offences are classified by seriousness as contraventions, délits and crimes, each carrying appropriate penalties.",
  },
  {
    title: "Key participants",
    description:
      "Key participants include the public prosecutor, investigating judge, lawyers, police and victims.",
  },
];

export default function Penal() {
  const { language } = useLanguage();
  const en = language === "en";
  const metadata = getArticleShareMetadata("penal", language);

  return (
    <ArticleReadingLayout
      category={en ? "Criminal law" : "Droit pénal"}
      title={en
        ? "Analysis of the recent pardon granted under the presidential prerogative"
        : "Analyse sur le récent privilège accordé, par l’effet de la Grâce"}
      summary={en
        ? "Examination of the legal implications of the presidential pardon granted to Moussa Dadis Camara."
        : "Examen des implications juridiques de la grâce présidentielle accordée à Moussa Dadis Camara."}
      image={metadata.image}
      imageAlt={metadata.imageAlt}
      seoTitle={metadata.title}
      seoDescription={metadata.description}
      seoKeywords={metadata.keywords}
      url={metadata.url}
      contents={[
        { id: "analyse-grace", label: en ? "Analysis of the pardon" : "Analyse de la grâce" },
        { id: "effet-condamnation", label: en ? "Effect on the conviction" : "Effet sur la condamnation" },
        { id: "proces-appel", label: en ? "Effect on the appeal" : "Conséquence sur le procès en appel" },
        {
          id: "controverse-judiciaire",
          label: en ? "Judicial controversy" : "Controverse judiciaire",
        },
        { id: "ressources-penales", label: en ? "Further resources" : "Autres ressources" },
      ]}
    >
      <Suspense fallback={<p>{en ? "Loading article…" : "Chargement de l’article…"}</p>}>
        <ArticleDroitPenl />
      </Suspense>
      <section id="ressources-penales">
        <h2>{en ? "Further criminal law resources" : "Autres ressources en droit pénal"}</h2>
        <ResourceGrid>
          {resources.map(({ title, description, link }, index) => {
            const resource = en ? englishResources[index] : { title, description };
            return (
            <ResourceCard key={title}>
              <h3>{resource.title}</h3>
              <p>{resource.description}</p>
              <ResourceLink
                href={link}
                target="_blank"
                rel="noopener noreferrer"
              >
                {en ? "View resource" : "Consulter la ressource"}
                <ArrowUpRight size={15} aria-hidden="true" />
              </ResourceLink>
            </ResourceCard>
          );})}
        </ResourceGrid>
      </section>
    </ArticleReadingLayout>
  );
}
