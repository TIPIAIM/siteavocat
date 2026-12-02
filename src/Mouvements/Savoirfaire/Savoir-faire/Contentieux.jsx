import ServiceDetailPage from "./ServiceDetailPage";
import { useLanguage } from "../../../LanguageContext";

export default function Contentieux() {
  const { language } = useLanguage();
  const english = language === "en";
  return (
    <ServiceDetailPage
      title={english ? "Disputes and dispute management" : "Contentieux et gestion des litiges"}
      description={english ? "An overview of the firm’s support in disputes and dispute management." : "Présentation de l’accompagnement du cabinet en matière contentieuse et de gestion des litiges."}
      keywords={english ? "disputes, dispute management, dispute resolution, solicitor, Guinea" : "contentieux, litiges, résolution des différends, avocat, Guinée"}
      url="https://www.aod-avocats.com/contentieux"
      introduction={english ? "When a dispute arises, it is important to understand the issues and consider the steps available. The firm reviews the matter and supports clients in protecting their interests." : "Lorsqu’un différend survient, il est important d’en comprendre les enjeux et d’examiner les démarches envisageables. Le cabinet analyse les éléments du dossier et accompagne ses clients dans la défense de leurs intérêts."}
    />
  );
}
