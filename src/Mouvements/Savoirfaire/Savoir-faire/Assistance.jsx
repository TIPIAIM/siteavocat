import ServiceDetailPage from "./ServiceDetailPage";
import { images } from "../../../assets/images";

const assistanceFeatures = [
  {
    title: "Expertise et accompagnement",
    description:
      "Le cabinet accompagne ses clients dans l’analyse de leurs problématiques juridiques et l’étude des démarches adaptées à leur situation.",
    image: images.commercial,
    alt: "Analyse de documents dans le cadre d’un accompagnement juridique",
  },
  {
    title: "Démarches administratives et réglementaires",
    description:
      "Nous vous assistons dans l’examen de vos démarches administratives et réglementaires et dans la préparation des documents nécessaires.",
    image: images.evol,
    alt: "Documents liés à des démarches administratives",
  },
  {
    title: "Consultations personnalisées",
    description:
      "Un échange permet de préciser vos besoins et d’examiner les questions juridiques soulevées par votre situation.",
    image: images.moe0400,
    alt: "Consultation juridique et analyse d’un dossier",
  },
  {
    title: "Formations spécialisées",
    description:
      "Des formations peuvent être adaptées aux besoins exprimés, notamment autour des contrats et de la prévention des litiges.",
    image: images.jurid,
    alt: "Supports utilisés pour une formation juridique",
  },
  {
    title: "Protection des intérêts",
    description:
      "L’assistance juridique peut inclure l’examen des risques et des démarches à envisager pour défendre vos intérêts.",
    image: images.prev,
    alt: "Préparation des démarches de protection juridique",
  },
];

export default function Assistance() {
  return (
    <ServiceDetailPage
      title="Assistance juridique"
      description="Présentation des services d’assistance juridique et d’accompagnement proposés par le cabinet."
      keywords="assistance juridique, accompagnement juridique, consultation, Guinée"
      url="https://www.aod-avocats.net/assistance-juridique"
      introduction="Le cabinet accompagne ses clients dans l’analyse de leurs questions juridiques, leurs démarches et l’examen des options adaptées à leur situation."
      features={assistanceFeatures}
    />
  );
}
