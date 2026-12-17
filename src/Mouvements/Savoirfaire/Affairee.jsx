import { Link } from "react-router-dom";
import { BriefcaseBusiness } from "lucide-react";
import { images } from "../../assets/images";
import SEO from "./Seoglobale";
import ExpertiseDetailPage from "./ExpertiseDetailPage";
import styled from "styled-components";
import { useLanguage } from "../../LanguageContext";

const ContractCard = styled.article`
  display: grid;
  width: min(100%, 66rem);
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  margin: 2rem auto 0;
  overflow: hidden;
  border: 1px solid rgba(52, 146, 208, 0.3);
  border-radius: var(--aod-radius);
  background: rgba(255, 255, 255, 0.97);
  box-shadow: 0 1.25rem 3rem rgba(0, 0, 0, 0.22);
  color: var(--aod-navy);

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
  }
`;

const ContractImage = styled.img`
  width: 100%;
  height: 100%;
  min-height: 20rem;
  object-fit: cover;

  @media (max-width: 700px) {
    min-height: 0;
    aspect-ratio: 16 / 9;
  }
`;

const ContractContent = styled.div`
  padding: clamp(1.25rem, 3vw, 2.25rem);

  h2 {
    margin: 0 0 1rem;
    color: var(--aod-navy);
    font-size: clamp(1.45rem, 2.5vw, 2rem);
  }

  h3 {
    margin: 1.5rem 0 0.5rem;
    color: var(--aod-navy);
    font-size: 1.1rem;
  }

  p,
  li {
    color: #33475b;
    font-size: 1rem;
    line-height: 1.75;
  }

  p {
    margin: 0;
  }

  ul {
    margin: 0;
    padding-left: 1.25rem;
  }

  li + li {
    margin-top: 0.5rem;
  }
`;

const ContactLink = styled(Link)`
  display: inline-flex;
  min-height: 2.9rem;
  align-items: center;
  justify-content: center;
  margin-top: 1.5rem;
  padding: 0.75rem 1.15rem;
  border: 1px solid var(--aod-accent);
  border-radius: var(--aod-radius);
  background: var(--aod-navy);
  color: #fff;
  font-weight: 700;
  text-decoration: none;
  transition: background-color 160ms ease, color 160ms ease;

  &:hover {
    background: var(--aod-accent);
    color: var(--aod-navy);
  }
`;

const paragraphs = [
  "Notre cabinet est composé d’avocats spécialisés en droit des affaires, dotés de plusieurs années d’expérience dans le domaine. Nous maîtrisons les complexités juridiques des entreprises et sommes à jour sur les évolutions légales et réglementaires. Que ce soit pour la rédaction de contrats, la gestion de litiges ou des conseils stratégiques, nous avons les compétences pour défendre vos intérêts.",
  "Nous comprenons que chaque entreprise a des besoins uniques. C’est pourquoi nous proposons des solutions juridiques sur mesure, adaptées à vos objectifs commerciaux. Notre approche centrée sur le client garantit une attention particulière à vos attentes et un suivi rigoureux de votre dossier.",
  "Parmi les composantes du droit des affaires figurent le droit commercial, qui encadre les actes de commerce et le statut des commerçants, ainsi que le droit des sociétés, relatif à la création, à la gestion et à la dissolution des entreprises.",
  "Le droit des affaires comprend également les contrats commerciaux, le droit fiscal, la propriété intellectuelle et la concurrence. Anticiper les risques juridiques et prendre en compte les obligations applicables contribue à sécuriser les relations et les projets de l’entreprise.",
];
const paragraphsEnglish = [
  "Our firm comprises solicitors specialising in business law, with many years of experience in the field. We understand the legal complexities faced by businesses and keep abreast of legislative and regulatory developments. Whether drafting contracts, managing disputes or providing strategic advice, we have the skills to protect your interests.",
  "We understand that every business has distinct needs. That is why we offer tailored legal solutions aligned with your commercial objectives. Our client-focused approach gives close attention to your expectations and ensures that your matter is handled diligently.",
  "Business law includes commercial law, which governs commercial transactions and the status of traders, as well as company law, concerning the formation, management and dissolution of businesses.",
  "Business law also covers commercial contracts, tax, intellectual property and competition. Anticipating legal risks and taking applicable obligations into account helps safeguard business relationships and projects.",
];

export default function Affairee() {
  const { language } = useLanguage();
  const english = language === "en";
  const copy = english ? paragraphsEnglish : paragraphs;
  return (
    <>
      <SEO
        title={english ? "Business law — AOD Avocats" : "Droit des affaires — AOD Avocats"}
        description={english ? "Legal support for businesses in commercial law, company law, contracts and dispute management." : "Accompagnement juridique des entreprises en droit commercial, droit des sociétés, contrats et gestion des litiges."}
        keywords={english ? "business law, commercial law, company law, commercial contracts, Guinea" : "droit des affaires, droit commercial, droit des sociétés, contrats commerciaux, Guinée"}
        url="https://www.aod-avocats.com/affairee"
        image="https://www.aod-avocats.com/img/logoAODnoir.avif"
      />
      <ExpertiseDetailPage
        title={english ? "Business law" : "Droit des affaires"}
        category={english ? "Business" : "Entreprise"}
        image={images.affair}
        imageAlt={english ? "Business professionals discussing a company matter" : "Échange professionnel autour d’un dossier d’entreprise"}
        Icon={BriefcaseBusiness}
        description={english ? "Business activities involve contracts, governance decisions and relationships with partners." : "Les activités d’une entreprise impliquent des contrats, des choix de gouvernance et des relations avec des partenaires."}
        sections={[
          {
            title: english ? "Support tailored to businesses" : "Un accompagnement adapté aux entreprises",
            paragraphs: copy.slice(0, 2),
          },
          {
            title: english ? "Key areas of business law" : "Les principales composantes du droit des affaires",
            paragraphs: copy.slice(2),
          },
        ]}
      >
        <ContractCard>
          <ContractImage
            src={images.avoc3}
            alt={english ? "Legal documents illustrating business contracts" : "Documents juridiques illustrant les contrats d’affaires"}
            loading="lazy"
          />
          <ContractContent>
            <h2>{english ? "Contracts: a framework for business relationships" : "Les contrats, un cadre pour les relations d’affaires"}</h2>
            <p>
              {english ? "A contract records the parties’ commitments and sets out the terms of their relationship. It should be drafted with the context and applicable rules in mind." : <>Un contrat formalise les engagements des parties et précise les
              conditions de leur relation. Sa rédaction doit tenir compte du
              contexte et des règles applicables.</>}
            </p>
            <h3>{english ? "Key considerations" : "Les principaux enjeux"}</h3>
            <ul>
              <li>{english ? "Clarify each party’s rights and obligations." : "Clarifier les droits et obligations de chaque partie."}</li>
              <li>{english ? "Set out arrangements for performance and monitoring." : "Prévoir les modalités d’exécution et de suivi."}</li>
              <li>
                {english ? "Identify risks and arrangements for resolving disputes." : <>Identifier les risques et les conditions de résolution des différends.</>}
              </li>
            </ul>
            <ContactLink to="/contact">{english ? "Speak to a solicitor" : "Parler à un avocat"}</ContactLink>
          </ContractContent>
        </ContractCard>
      </ExpertiseDetailPage>
    </>
  );
}
