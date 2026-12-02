import { lazy } from "react";
import { UsersRound } from "lucide-react";
import { images } from "../../assets/images";
import SEO from "./Seoglobale";
import ExpertiseDetailPage from "./ExpertiseDetailPage";

const TravSecuritee = lazy(() => import("./TravSecuritee"));

const paragraphs = [
  "Notre cabinet est composé de juristes et d’avocats hautement qualifiés, spécialisés en droit du travail. Nous comprenons les enjeux complexes des relations employeur-employé, et notre expertise couvre une large gamme de problématiques liées à l’emploi, y compris les contrats de travail, la gestion des conflits et les licenciements.",
  "Nous nous engageons à fournir des solutions juridiques sur mesure adaptées à votre situation spécifique. Que vous soyez employeur ou salarié, nous analysons vos besoins pour proposer des stratégies qui protègent vos droits tout en favorisant une résolution rapide et efficace des différends.",
  "Le droit du travail évolue constamment, et les litiges nécessitent souvent une réponse rapide. Notre équipe est disponible et réactive pour répondre à vos préoccupations, vous accompagner dans les négociations, et vous représenter devant les juridictions compétentes.",
  "Pour les entreprises, nous mettons un point d’honneur à prévenir les litiges en veillant à ce que vos politiques internes, contrats de travail et pratiques RH soient conformes aux dernières réglementations. Pour les salariés, nous veillons à ce que vos droits soient respectés et défendus avec diligence.",
  "En choisissant notre cabinet, vous bénéficiez d’un partenaire juridique qui place vos intérêts au cœur de son action. Nous vous apportons une expertise de pointe, un accompagnement humain et une défense acharnée pour atteindre des résultats concrets et satisfaisants.",
];

export default function Travail() {
  return (
    <>
      <SEO
        title="Droit du travail et sécurité sociale — AOD Avocats"
        description="AOD Avocats accompagne employeurs et salariés dans leurs démarches et litiges en droit du travail et de la sécurité sociale."
        keywords="droit du travail, sécurité sociale, contrats de travail, litiges, Guinée"
        url="https://www.aod-avocats.com/travail"
      />
      <ExpertiseDetailPage
        title="Droit du travail et sécurité sociale"
        category="Relations professionnelles"
        image={images.travail}
        imageAlt="Échange professionnel au sujet des relations de travail"
        Icon={UsersRound}
        description="Les relations professionnelles et les questions de protection sociale requièrent des réponses adaptées au contexte de chaque personne."
        sections={[
          {
            title: "Conseiller employeurs et salariés",
            paragraphs: paragraphs.slice(0, 3),
          },
          {
            title: "Prévenir et résoudre les différends",
            paragraphs: paragraphs.slice(3),
          },
        ]}
      >
        <TravSecuritee />
      </ExpertiseDetailPage>
    </>
  );
}
