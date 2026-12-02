import ServiceDetailPage from "./ServiceDetailPage";
import { useLanguage } from "../../../LanguageContext";

export default function AuditJuridique() {
  const { language } = useLanguage();
  const english = language === "en";
  return (
    <ServiceDetailPage
      title={english ? "Legal audit" : "Audit juridique"}
      description={english ? "An overview of the firm’s support in reviewing an organisation’s legal documents and practices." : "Présentation de l’accompagnement du cabinet pour examiner les documents et pratiques juridiques d’une organisation."}
      keywords={english ? "legal audit, compliance, risk analysis, contracts, Guinea" : "audit juridique, conformité, analyse des risques, contrats, Guinée"}
      url="https://www.aod-avocats.com/audit"
      introduction={english ? "A legal audit reviews an organisation’s documents and practices in the context of its activities. Its scope and areas of focus are defined in light of the circumstances and the client’s needs." : "Un audit juridique permet d’examiner les documents et pratiques d’une organisation au regard de ses activités. Le périmètre et les points à analyser sont définis selon la situation et les besoins du client."}
    />
  );
}
