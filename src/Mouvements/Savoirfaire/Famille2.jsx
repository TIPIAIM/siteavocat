import styled from "styled-components";
import { useLanguage } from "../../LanguageContext";

const ResourceSection = styled.section`
  width: 100%;
  padding-top: 2rem;
`;

const ResourceTitle = styled.h2`
  margin: 0 0 0.75rem;
  color: var(--aod-accent);
  font-size: clamp(1.5rem, 3vw, 2.25rem);
`;

const ResourceNote = styled.p`
  max-width: 70ch;
  margin: 0 0 1.5rem;
  color: rgba(255, 255, 255, 0.82);
  font-size: 0.95rem;
  line-height: 1.65;
`;

const ResourceGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr));
  gap: 1rem;
`;

const ResourceCard = styled.article`
  display: flex;
  min-width: 0;
  flex-direction: column;
  padding: 1.25rem;
  border: 1px solid rgba(52, 146, 208, 0.3);
  border-radius: var(--aod-radius);
  background: rgba(255, 255, 255, 0.96);
  color: #25384b;

  h3 {
    margin: 0 0 0.75rem;
    color: var(--aod-navy);
    font-size: 1.1rem;
    line-height: 1.4;
  }

  p {
    margin: 0 0 1rem;
    color: #33475b;
    font-size: 0.97rem;
    line-height: 1.7;
  }
`;

const ResourceLink = styled.a`
  display: inline-flex;
  min-height: 2.7rem;
  align-items: center;
  align-self: flex-start;
  margin-top: auto;
  padding: 0.65rem 0.85rem;
  border: 1px solid var(--aod-accent);
  border-radius: var(--aod-radius);
  background: var(--aod-navy);
  color: #fff;
  font-weight: 700;
  text-decoration: none;

  &:hover {
    background: var(--aod-accent);
    color: var(--aod-navy);
  }

  &:focus-visible {
    outline: 3px solid var(--aod-accent);
    outline-offset: 3px;
  }
`;

const resources = [
  {
    title: "La médiation familiale : un outil pour résoudre les conflits",
    description:
      "La médiation familiale permet aux membres d’une famille de discuter de leurs différends dans un cadre de dialogue. Elle peut être envisagée pour des questions telles que la séparation, la garde des enfants ou le patrimoine.",
    url: "https://aurore-avocats.fr/actualites-droit-personne-famille-patrimoine/qu-est-ce-que-la-mediation-familiale/",
  },
  {
    title: "Les droits des enfants en cas de divorce",
    description:
      "Lors d’une séparation, les questions concernant les enfants doivent être examinées en tenant compte de leur situation et des règles applicables. Une médiation peut offrir un cadre de discussion lorsque les parties souhaitent rechercher un accord.",
    url: "https://www.justifit.fr/b/guides/droit-famille/",
  },
  {
    title: "Faire appel à un médiateur familial",
    description:
      "Cette ressource présente des informations générales sur la médiation familiale et les démarches décrites par son éditeur.",
    url: "https://demarchesadministratives.fr/demarches/faire-appel-a-un-mediateur-familial",
  },
];
const resourcesEnglish = [
  {
    title: "Family mediation: a tool for resolving disputes",
    description: "Family mediation enables family members to discuss disagreements in a supportive dialogue. It may be considered for matters such as separation, child arrangements or property.",
    url: resources[0].url,
  },
  {
    title: "Children’s rights when parents divorce",
    description: "When parents separate, matters concerning children should be considered in light of their circumstances and applicable rules. Mediation can provide a forum for discussion when the parties wish to seek an agreement.",
    url: resources[1].url,
  },
  {
    title: "Instructing a family mediator",
    description: "This resource provides general information about family mediation and the procedures described by its publisher.",
    url: resources[2].url,
  },
];

export default function Famille2() {
  const { language } = useLanguage();
  const english = language === "en";
  const displayedResources = english ? resourcesEnglish : resources;
  return (
    <ResourceSection aria-labelledby="family-resources-title">
      <ResourceTitle id="family-resources-title">
        {english ? "Further reading" : "Ressources pour approfondir"}
      </ResourceTitle>
      <ResourceNote>
        {english ? "These links lead to external sources and may relate to other jurisdictions. They are not a substitute for legal advice tailored to your circumstances." : <>Ces liens mènent vers des sources externes et peuvent concerner d’autres
        juridictions. Ils ne remplacent pas un conseil juridique adapté à votre
        situation.</>}
      </ResourceNote>
      <ResourceGrid>
        {displayedResources.map(({ title, description, url }) => (
          <ResourceCard key={title}>
            <h3>{title}</h3>
            <p>{description}</p>
            <ResourceLink
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${english ? "View external resource:" : "Consulter la ressource externe :"} ${title}`}
            >
              {english ? "Read resource" : "Lire la ressource"}
            </ResourceLink>
          </ResourceCard>
        ))}
      </ResourceGrid>
    </ResourceSection>
  );
}
