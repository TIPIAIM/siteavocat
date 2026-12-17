import styled from "styled-components";
import { ArrowUpRight } from "lucide-react";
import ArticleReadingLayout from "./ArticleReadingLayout";
import { getArticleShareMetadata } from "./articleShareMetadata";
import { useLanguage } from "../../LanguageContext";

const resources = [
  {
    title: "La médiation familiale",
    description:
      "La médiation familiale propose un cadre de dialogue pour les membres d’une famille qui souhaitent discuter de leurs différends. Elle peut être envisagée lors de séparations ou de désaccords patrimoniaux.",
    url: "https://aurore-avocats.fr/actualites-droit-personne-famille-patrimoine/qu-est-ce-que-la-mediation-familiale/",
  },
  {
    title: "Les droits des enfants en cas de divorce",
    description:
      "Lors d’une séparation, les questions concernant les enfants doivent être examinées en tenant compte de leur situation et des règles applicables. Une médiation peut offrir un cadre de discussion lorsque les parties souhaitent rechercher un accord.",
    url: "https://www.justifit.fr/b/guides/droit-famille/",
  },
  {
    title: "Médiation familiale : informations pratiques",
    description:
      "Cette ressource présente des informations générales sur la médiation familiale et les démarches décrites par son éditeur.",
    url: "https://demarchesadministratives.fr/demarches/faire-appel-a-un-mediateur-familial",
  },
];

const englishResources = [
  {
    title: "Family mediation",
    description:
      "Family mediation provides a framework for dialogue for family members wishing to discuss their disagreements. It may be considered in cases of separation or property disputes.",
  },
  {
    title: "Children’s rights in the event of divorce",
    description:
      "When parents separate, questions concerning children should be considered in light of their circumstances and the applicable rules. Mediation can provide a forum for discussion when the parties wish to seek an agreement.",
  },
  {
    title: "Family mediation: practical information",
    description:
      "This resource provides general information about family mediation and the procedures described by its publisher.",
  },
];

const ResourceGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr));
  gap: 1rem;
  margin-top: 1.5rem;
`;

const ResourceCard = styled.article`
  display: flex;
  min-width: 0;
  flex-direction: column;
  padding: 1.2rem;
  border: 1px solid var(--aod-border);
  border-radius: var(--aod-radius);
  background: var(--aod-surface);

  h3 {
    margin: 0 0 0.7rem;
    color: var(--aod-navy);
    font-size: 1.08rem;
  }

  p {
    margin-bottom: 1rem;
    font-size: 0.92rem;
    line-height: 1.7;
  }
`;

const ResourceLink = styled.a`
  display: inline-flex;
  min-height: 2.7rem;
  align-items: center;
  align-self: flex-start;
  gap: 0.4rem;
  margin-top: auto;
  padding: 0.65rem 0.85rem;
  border: 1px solid var(--aod-accent);
  border-radius: var(--aod-radius);
  background: var(--aod-navy);
  color: #fff !important;
  font-size: 0.85rem;
  text-decoration: none;

  &:hover {
    background: var(--aod-accent);
    color: var(--aod-navy) !important;
  }

  &:focus-visible {
    outline: 3px solid var(--aod-blue);
    outline-offset: 3px;
  }
`;

export default function Famille() {
  const { language } = useLanguage();
  const en = language === "en";
  const metadata = getArticleShareMetadata("famille", language);

  return (
    <ArticleReadingLayout
      category={en ? "Family law" : "Droit de la famille"}
      title={en ? "Family law and mediation" : "Droit de la famille et médiation"}
      summary={en
        ? "Information resources to help explain mediation and certain family-law issues."
        : "Des ressources d’information pour mieux comprendre la médiation et certains enjeux familiaux."}
      image={metadata.image}
      imageAlt={metadata.imageAlt}
      seoTitle={metadata.title}
      seoDescription={metadata.description}
      seoKeywords={metadata.keywords}
      url={metadata.url}
      contents={[
        { id: "informations", label: en ? "About these resources" : "À propos de ces ressources" },
        { id: "ressources", label: en ? "Resources to consult" : "Ressources à consulter" },
      ]}
    >
      <section id="informations">
        <h2>{en ? "About these resources" : "À propos de ces ressources"}</h2>
        <p>
          {en
            ? "The resources below are published by third-party websites and may relate to other jurisdictions. They are not a substitute for legal advice tailored to your circumstances."
            : "Les ressources ci-dessous sont publiées par des sites tiers et peuvent concerner d’autres juridictions. Elles ne remplacent pas un conseil juridique adapté à votre situation."}
        </p>
      </section>

      <section id="ressources">
        <h2>{en ? "Resources to consult" : "Ressources à consulter"}</h2>
        <ResourceGrid>
          {resources.map(({ title, description, url }, index) => {
            const resource = en ? englishResources[index] : { title, description };
            return (
            <ResourceCard key={title}>
              <h3>{resource.title}</h3>
              <p>{resource.description}</p>
              <ResourceLink
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={
                  en
                    ? `View external resource: ${resource.title}`
                    : `Consulter la ressource externe : ${title}`
                }
              >
                {en ? "Read resource" : "Lire la ressource"}
                <ArrowUpRight size={15} aria-hidden="true" />
              </ResourceLink>
            </ResourceCard>
          );})}
        </ResourceGrid>
      </section>
    </ArticleReadingLayout>
  );
}
