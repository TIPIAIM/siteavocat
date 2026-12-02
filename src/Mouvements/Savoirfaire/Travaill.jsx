import { lazy } from "react";
import { UsersRound } from "lucide-react";
import { images } from "../../assets/images";
import SEO from "./Seoglobale";
import ExpertiseDetailPage from "./ExpertiseDetailPage";
import { useLanguage } from "../../LanguageContext";

const TravSecuritee = lazy(() => import("./TravSecuritee"));

const paragraphs = [
  "Notre cabinet est composé de juristes et d’avocats hautement qualifiés, spécialisés en droit du travail. Nous comprenons les enjeux complexes des relations employeur-employé, et notre expertise couvre une large gamme de problématiques liées à l’emploi, y compris les contrats de travail, la gestion des conflits et les licenciements.",
  "Nous nous engageons à fournir des solutions juridiques sur mesure adaptées à votre situation spécifique. Que vous soyez employeur ou salarié, nous analysons vos besoins pour proposer des stratégies qui protègent vos droits tout en favorisant une résolution rapide et efficace des différends.",
  "Le droit du travail évolue constamment, et les litiges nécessitent souvent une réponse rapide. Notre équipe est disponible et réactive pour répondre à vos préoccupations, vous accompagner dans les négociations, et vous représenter devant les juridictions compétentes.",
  "Pour les entreprises, nous mettons un point d’honneur à prévenir les litiges en veillant à ce que vos politiques internes, contrats de travail et pratiques RH soient conformes aux dernières réglementations. Pour les salariés, nous veillons à ce que vos droits soient respectés et défendus avec diligence.",
  "En choisissant notre cabinet, vous bénéficiez d’un partenaire juridique qui place vos intérêts au cœur de son action. Nous vous apportons une expertise de pointe, un accompagnement humain et une défense acharnée pour atteindre des résultats concrets et satisfaisants.",
];
const paragraphsEnglish = [
  "Our firm includes highly qualified legal professionals and solicitors specialising in employment law. We understand the complex issues in employer–employee relationships, and our experience covers a wide range of employment matters, including employment contracts, workplace disputes and dismissals.",
  "We are committed to providing legal solutions tailored to your circumstances. Whether you are an employer or an employee, we assess your needs and propose strategies to protect your rights while seeking the prompt and effective resolution of disputes.",
  "Employment law is constantly evolving, and disputes often call for a prompt response. Our team is available and responsive to address your concerns, assist in negotiations and represent you before the competent courts.",
  "For businesses, we aim to prevent disputes by helping ensure that internal policies, employment contracts and HR practices comply with current regulations. For employees, we work to ensure your rights are respected and diligently defended.",
  "By choosing our firm, you gain a legal partner that puts your interests at the heart of its work. We offer leading expertise, humane support and robust representation to achieve practical, satisfactory outcomes.",
];

export default function Travail() {
  const { language } = useLanguage();
  const english = language === "en";
  const copy = english ? paragraphsEnglish : paragraphs;
  return (
    <>
      <SEO
        title={english ? "Employment and social security law — AOD Avocats" : "Droit du travail et sécurité sociale — AOD Avocats"}
        description={english ? "AOD Avocats supports employers and employees with procedures and disputes in employment and social security law." : "AOD Avocats accompagne employeurs et salariés dans leurs démarches et litiges en droit du travail et de la sécurité sociale."}
        keywords={english ? "employment law, social security, employment contracts, disputes, Guinea" : "droit du travail, sécurité sociale, contrats de travail, litiges, Guinée"}
        url="https://www.aod-avocats.com/travail"
      />
      <ExpertiseDetailPage
        title={english ? "Employment and social security law" : "Droit du travail et sécurité sociale"}
        category={english ? "Employment relationships" : "Relations professionnelles"}
        image={images.travail}
        imageAlt={english ? "Professional discussion about employment relationships" : "Échange professionnel au sujet des relations de travail"}
        Icon={UsersRound}
        description={english ? "Employment relationships and social protection matters require responses suited to each person’s circumstances." : "Les relations professionnelles et les questions de protection sociale requièrent des réponses adaptées au contexte de chaque personne."}
        sections={[
          {
            title: english ? "Advising employers and employees" : "Conseiller employeurs et salariés",
            paragraphs: copy.slice(0, 3),
          },
          {
            title: english ? "Preventing and resolving disputes" : "Prévenir et résoudre les différends",
            paragraphs: copy.slice(3),
          },
        ]}
      >
        <TravSecuritee />
      </ExpertiseDetailPage>
    </>
  );
}
