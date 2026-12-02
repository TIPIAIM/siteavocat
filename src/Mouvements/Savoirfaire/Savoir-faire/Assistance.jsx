import ServiceDetailPage from "./ServiceDetailPage";
import { images } from "../../../assets/images";
import { useLanguage } from "../../../LanguageContext";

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
  const { language } = useLanguage();
  const english = language === "en";
  const features = english ? [
    { title: "Expertise and support", description: "The firm helps clients analyse their legal issues and consider steps suited to their circumstances.", image: images.commercial, alt: "Reviewing documents as part of legal support" },
    { title: "Administrative and regulatory procedures", description: "We assist you in reviewing administrative and regulatory procedures and preparing the documents required.", image: images.evol, alt: "Documents relating to administrative procedures" },
    { title: "Tailored consultations", description: "A discussion helps clarify your needs and consider the legal questions raised by your circumstances.", image: images.moe0400, alt: "Legal consultation and review of a case file" },
    { title: "Specialist training", description: "Training can be tailored to the needs identified, including on contracts and dispute prevention.", image: images.jurid, alt: "Materials used for legal training" },
    { title: "Protecting your interests", description: "Legal assistance may include reviewing risks and steps to consider in order to protect your interests.", image: images.prev, alt: "Preparing steps to protect legal interests" },
  ] : assistanceFeatures;
  return (
    <ServiceDetailPage
      title={english ? "Legal assistance" : "Assistance juridique"}
      description={english ? "An overview of the legal assistance and support services provided by the firm." : "Présentation des services d’assistance juridique et d’accompagnement proposés par le cabinet."}
      keywords={english ? "legal assistance, legal support, consultation, Guinea" : "assistance juridique, accompagnement juridique, consultation, Guinée"}
      url="https://www.aod-avocats.com/assistance-juridique"
      introduction={english ? "The firm helps clients analyse their legal questions and procedures, and consider options suited to their circumstances." : "Le cabinet accompagne ses clients dans l’analyse de leurs questions juridiques, leurs démarches et l’examen des options adaptées à leur situation."}
      features={features}
    />
  );
}
