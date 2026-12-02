import { lazy } from "react";
import { Scale } from "lucide-react";
import { images } from "../../assets/images";
import SEO from "./Seoglobale";
import ExpertiseDetailPage from "./ExpertiseDetailPage";
import { useLanguage } from "../../LanguageContext";

const Penal2 = lazy(() => import("./Penal2"));

const paragraphs = [
  "Notre cabinet possède une expertise approfondie en droit pénal, avec une équipe d’avocats expérimentés qui maîtrisent toutes les facettes de cette discipline. Que vous soyez victime ou accusé, nous vous proposons une défense rigoureuse, fondée sur l’analyse de votre dossier et des stratégies juridiques adaptées.",
  "Nous comprenons que les affaires pénales sont souvent complexes et éprouvantes. C’est pourquoi nous adoptons une approche humaine, en vous écoutant et en vous accompagnant tout au long du processus judiciaire.",
  "Notre objectif est de protéger vos droits à chaque étape de la procédure pénale. Nous mobilisons notre connaissance des lois, des procédures et des juridictions pour vous conseiller et vous représenter.",
  "Dans les affaires pénales, certaines démarches peuvent être urgentes. Contactez le cabinet pour exposer votre situation et connaître les possibilités d’accompagnement.",
  "En choisissant le cabinet, vous bénéficiez d’un accompagnement professionnel et attentif. Contactez-nous pour une consultation confidentielle.",
];
const paragraphsEnglish = [
  "Our firm has in-depth criminal law expertise, with an experienced team familiar with all aspects of this area. Whether you are a victim or accused, we offer a robust defence based on careful review of your case and appropriate legal strategies.",
  "We understand that criminal matters are often complex and distressing. We take a humane approach, listening to you and supporting you throughout the judicial process.",
  "Our aim is to protect your rights at every stage of criminal proceedings. We draw on our knowledge of the law, procedures and courts to advise and represent you.",
  "Some steps in criminal matters may be urgent. Contact the firm to explain your situation and discuss the support available.",
  "By choosing the firm, you receive professional and attentive support. Contact us for a confidential consultation.",
];

export default function Penall() {
  const { language } = useLanguage();
  const english = language === "en";
  const copy = english ? paragraphsEnglish : paragraphs;
  return (
    <>
      <SEO
        title={english ? "Criminal law — AOD Avocats" : "Droit pénal — AOD Avocats"}
        description={english ? "AOD Avocats advises and represents clients in criminal matters, in light of their circumstances and the stage of proceedings." : "Le cabinet AOD Avocats accompagne et représente ses clients en matière pénale, selon leur situation et les étapes de la procédure."}
        keywords={english ? "criminal law, criminal defence, criminal procedure, law firm" : "droit pénal, défense pénale, procédure pénale, cabinet d’avocats"}
        url="https://www.aod-avocats.com/penall"
      />
      <ExpertiseDetailPage
        title={english ? "Criminal law" : "Droit pénal"}
        category={english ? "Procedure and defence" : "Procédure et défense"}
        image={images.image}
        imageAlt={english ? "Documents reviewed as part of a legal matter" : "Documents consultés dans le cadre d’un dossier juridique"}
        Icon={Scale}
        description={english ? "A criminal matter requires a precise understanding of the facts, procedural stages and available documents." : "Une situation pénale nécessite une compréhension précise des faits, des étapes de procédure et des documents disponibles."}
        sections={[
          {
            title: english ? "Understanding and defending your rights" : "Comprendre et défendre vos droits",
            paragraphs: copy.slice(0, 3),
          },
          {
            title: english ? "Attentive support at every stage" : "Un accompagnement attentif à chaque étape",
            paragraphs: copy.slice(3),
          },
        ]}
      >
        <Penal2 />
      </ExpertiseDetailPage>
    </>
  );
}
