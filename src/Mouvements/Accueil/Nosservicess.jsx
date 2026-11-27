import React from "react";
import styled from "styled-components";
import { images } from "../../assets/images";

const Container = styled.section`
  position: relative;
  isolation: isolate;
  overflow: hidden;
  width: 100%;
  padding: clamp(4rem, 8vw, 7rem) max(1.25rem, calc((100% - 76rem) / 2));
  box-sizing: border-box;
  background: var(--aod-surface);

  &::before {
    position: absolute;
    z-index: -1;
    top: 5rem;
    right: -12rem;
    width: 28rem;
    height: 28rem;
    border: 1px solid rgba(242, 201, 76, 0.22);
    border-radius: 50%;
    content: "";
  }

  &::after {
    position: absolute;
    z-index: -1;
    top: 50%;
    left: 0;
    width: 5rem;
    border-top: 1px dashed rgba(242, 201, 76, 0.65);
    content: "";
  }
`;

const SectionIntro = styled.div`
  position: relative;
  z-index: 1;
  max-width: 52rem;
  margin: 0 auto 2.5rem;
  text-align: center;
`;

const Title = styled.h2`
  margin: 0;
  color: var(--aod-navy);
  font-family: var(--aod-display);
  font-size: clamp(2rem, 3.8vw, 3.25rem);
  font-weight: 600;
  letter-spacing: -0.035em;
  line-height: 1.1;
`;

const Description = styled.p`
  max-width: 66ch;
  margin: 1rem auto 0;
  color: var(--aod-muted);
  font-size: 1.05rem;
  line-height: 1.8;
`;

const Grid = styled.div`
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 19rem), 1fr));
  gap: 1.25rem;
  width: 100%;
  box-sizing: border-box;
`;

const Card = styled.details`
  position: relative;
  min-width: 0;
  border: 1px solid var(--aod-border);
  border-radius: 0.5rem;
  background: #fff;
  overflow: hidden;
  box-shadow: 0 8px 24px rgba(16, 42, 67, 0.05);
  transition: box-shadow 180ms ease, transform 180ms ease;

  &:hover,
  &:focus-within {
    transform: translateY(-3px);
    box-shadow: 0 16px 34px rgba(16, 42, 67, 0.12);
  }

  &[open] {
    border-color: rgba(242, 201, 76, 0.75);
  }
`;

const CardImage = styled.img`
  width: 100%;
  height: 12rem;
  object-fit: cover;
  background: var(--aod-surface-alt);
`;

const CardTitle = styled.summary`
  display: flex;
  min-height: 4.5rem;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1rem 1.25rem;
  color: var(--aod-navy);
  cursor: pointer;
  font-family: var(--aod-display);
  font-size: 1.25rem;
  font-weight: 600;
  line-height: 1.3;
  list-style: none;
  text-transform: none;

  &::-webkit-details-marker {
    display: none;
  }

  &::after {
    flex: 0 0 auto;
    color: var(--aod-blue-soft);
    content: "+";
    font-family: var(--aod-body);
    font-size: 1.5rem;
  }

  ${Card}:not([open]) &:hover {
    color: var(--aod-blue);
  }

  ${Card}[open] &::after {
    content: "−";
  }
`;

const CardDescription = styled.p`
  margin: 0;
  padding: 0 1.25rem 1.5rem;
  color: var(--aod-muted);
  font-size: 0.95rem;
  line-height: 1.75;
`;

// Données complètes des services
const services = [
  {
    title: "Contrats",
    description:
      "Relecture, rédaction et négociation de contrats pour clarifier les engagements, répartir les risques et prévenir les différends.",
    image: images.maitre4,
  },
  {
    title: "Droit pénal",
    description:
      "Assistance et représentation dans les procédures pénales, avec une attention portée aux droits de la personne et au respect de la procédure.",
    image: images.affaire,
  },
  {
    title: "Droit des affaires",
    description:
      "Accompagnement des entreprises lors de leur création, dans la rédaction et la négociation des contrats et dans la gestion des litiges commerciaux.",
    image: images.moe0384,
  },
  {
    title: "Droit du travail et sécurité sociale",
    description:
      "Conseil aux employeurs et aux salariés sur leurs relations de travail, la conformité de leurs pratiques et la résolution de différends.",
    image: images.securitesocial,
  },
  {
    title: "Droit minier et environnement",
    description:
      "Accompagnement sur les autorisations, les contrats et les obligations réglementaires liés aux activités minières et aux enjeux environnementaux.",
    image: images.mine,
  },
  {
    title: "Droit fiscal",
    description:
      "Conseil sur les obligations fiscales, assistance lors d’un contrôle ou d’un redressement et accompagnement dans la contestation d’une imposition.",
    image: images.confience,
  },
];

const Nosservicess = () => (
  <Container>
    <SectionIntro>
      <span className="aod-eyebrow">Notre champ d’action</span>
      <Title style={{ marginTop: "1rem" }}>
        Six domaines d’intervention
      </Title>
      <Description>
        Du contrat au droit pénal, du travail à la fiscalité : ouvrez une
        rubrique pour découvrir les domaines dans lesquels le cabinet
        intervient.
      </Description>
    </SectionIntro>
    <Grid>
      {services.map((service) => (
        <Card key={service.title}>
          <CardImage
            src={service.image}
            alt=""
            loading="lazy"
            decoding="async"
            width="480"
            height="240"
          />
          <CardTitle>{service.title}</CardTitle>
          <CardDescription>{service.description.trim()}</CardDescription>
        </Card>
      ))}
    </Grid>
  </Container>
);

export default React.memo(Nosservicess);