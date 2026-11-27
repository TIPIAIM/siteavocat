import styled from "styled-components";
import { ArrowUpRight } from "lucide-react";
import ArticleReadingLayout from "./ArticleReadingLayout";
import { articleShareMetadata } from "./articleShareMetadata";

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
  border-radius: 0.55rem;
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
  border: 1px solid var(--aod-gold);
  border-radius: 0.35rem;
  background: var(--aod-navy);
  color: #fff !important;
  font-size: 0.85rem;
  text-decoration: none;

  &:hover {
    background: var(--aod-gold);
    color: var(--aod-navy) !important;
  }

  &:focus-visible {
    outline: 3px solid var(--aod-blue);
    outline-offset: 3px;
  }
`;

export default function Famille() {
  const metadata = articleShareMetadata.famille;

  return (
    <ArticleReadingLayout
      category="Droit de la famille"
      title="Droit de la famille et médiation"
      summary="Des ressources d’information pour mieux comprendre la médiation et certains enjeux familiaux."
      image={metadata.image}
      imageAlt={metadata.imageAlt}
      seoTitle={metadata.title}
      seoDescription={metadata.description}
      seoKeywords={metadata.keywords}
      url={metadata.url}
      contents={[
        { id: "informations", label: "À propos de ces ressources" },
        { id: "ressources", label: "Ressources à consulter" },
      ]}
    >
      <section id="informations">
        <h2>À propos de ces ressources</h2>
        <p>
          Les ressources ci-dessous sont publiées par des sites tiers et peuvent
          concerner d’autres juridictions. Elles ne remplacent pas un conseil
          juridique adapté à votre situation.
        </p>
      </section>

      <section id="ressources">
        <h2>Ressources à consulter</h2>
        <ResourceGrid>
          {resources.map(({ title, description, url }) => (
            <ResourceCard key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
              <ResourceLink
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Consulter la ressource externe : ${title}`}
              >
                Lire la ressource
                <ArrowUpRight size={15} aria-hidden="true" />
              </ResourceLink>
            </ResourceCard>
          ))}
        </ResourceGrid>
      </section>
    </ArticleReadingLayout>
  );
}
