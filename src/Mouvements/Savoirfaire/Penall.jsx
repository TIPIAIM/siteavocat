import { lazy } from "react";
import { Scale } from "lucide-react";
import { images } from "../../assets/images";
import SEO from "./Seoglobale";
import ExpertiseDetailPage from "./ExpertiseDetailPage";

const Penal2 = lazy(() => import("./Penal2"));

const paragraphs = [
  "Notre cabinet possède une expertise approfondie en droit pénal, avec une équipe d’avocats expérimentés qui maîtrisent toutes les facettes de cette discipline. Que vous soyez victime ou accusé, nous vous proposons une défense rigoureuse, fondée sur l’analyse de votre dossier et des stratégies juridiques adaptées.",
  "Nous comprenons que les affaires pénales sont souvent complexes et éprouvantes. C’est pourquoi nous adoptons une approche humaine, en vous écoutant et en vous accompagnant tout au long du processus judiciaire.",
  "Notre objectif est de protéger vos droits à chaque étape de la procédure pénale. Nous mobilisons notre connaissance des lois, des procédures et des juridictions pour vous conseiller et vous représenter.",
  "Dans les affaires pénales, certaines démarches peuvent être urgentes. Contactez le cabinet pour exposer votre situation et connaître les possibilités d’accompagnement.",
  "En choisissant le cabinet, vous bénéficiez d’un accompagnement professionnel et attentif. Contactez-nous pour une consultation confidentielle.",
];

export default function Penall() {
  return (
    <>
      <SEO
        title="Droit pénal — AOD Avocats"
        description="Le cabinet AOD Avocats accompagne et représente ses clients en matière pénale, selon leur situation et les étapes de la procédure."
        keywords="droit pénal, défense pénale, procédure pénale, cabinet d’avocats"
        url="https://www.aod-avocats.com/penall"
      />
      <ExpertiseDetailPage
        title="Droit pénal"
        category="Procédure et défense"
        image={images.image}
        imageAlt="Documents consultés dans le cadre d’un dossier juridique"
        Icon={Scale}
        description="Une situation pénale nécessite une compréhension précise des faits, des étapes de procédure et des documents disponibles."
        sections={[
          {
            title: "Comprendre et défendre vos droits",
            paragraphs: paragraphs.slice(0, 3),
          },
          {
            title: "Un accompagnement attentif à chaque étape",
            paragraphs: paragraphs.slice(3),
          },
        ]}
      >
        <Penal2 />
      </ExpertiseDetailPage>
    </>
  );
}
