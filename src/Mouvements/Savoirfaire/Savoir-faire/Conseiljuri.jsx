import ServiceDetailPage from "./ServiceDetailPage";
import { useLanguage } from "../../../LanguageContext";

export default function ConseilJuridique() {
  const { language } = useLanguage();
  const english = language === "en";
  return (
    <ServiceDetailPage
      title={english ? "Legal advice" : "Conseil juridique"}
      description={english ? "An overview of the firm’s legal advice for individuals and organisations." : "Présentation du conseil juridique du cabinet pour les enjeux des particuliers et des organisations."}
      keywords={english ? "legal advice, legal support, contracts, business law, Guinea" : "conseil juridique, accompagnement juridique, contrats, droit des affaires, Guinée"}
      url="https://www.aod-avocats.com/conseil"
      introduction={english ? "Every legal matter calls for an assessment of its context, documents and objectives. The firm helps clients consider the legal issues and options available." : "Chaque situation juridique appelle une analyse de son contexte, de ses documents et des objectifs poursuivis. Le cabinet accompagne ses clients dans l’examen des questions juridiques et des options à considérer."}
    />
  );
}
