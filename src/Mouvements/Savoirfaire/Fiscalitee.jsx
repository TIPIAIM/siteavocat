import { lazy } from "react";
import { Landmark } from "lucide-react";
import { images } from "../../assets/images";
import SEO from "./Seoglobale";
import ExpertiseDetailPage from "./ExpertiseDetailPage";
import { useLanguage } from "../../LanguageContext";

const Fiscalitee2 = lazy(() => import("./Fiscalitee2"));

const paragraphs = [
  "Notre cabinet est composé d’experts en droit fiscal ayant une solide expérience dans la gestion des problématiques fiscales complexes. Que vous soyez une entreprise ou un particulier, nous comprenons les enjeux fiscaux auxquels vous êtes confrontés et nous sommes là pour vous offrir des solutions adaptées.",
  "Nous offrons un accompagnement personnalisé pour optimiser votre fiscalité tout en respectant strictement les lois en vigueur. Notre expertise inclut la planification fiscale, la gestion des audits, les contentieux fiscaux et la conformité réglementaire.",
  "Grâce à une veille juridique constante, nous restons informés des évolutions fiscales et proposons des stratégies innovantes pour maximiser vos avantages tout en minimisant les risques.",
  "En choisissant notre cabinet, vous bénéficiez d’une équipe engagée à défendre vos intérêts fiscaux avec professionnalisme et intégrité.",
];
const paragraphsEnglish = [
  "Our firm includes tax law practitioners with substantial experience in handling complex tax matters. Whether you are a business or an individual, we understand the tax issues you face and are here to offer solutions suited to your circumstances.",
  "We provide tailored support to help you plan your tax affairs while strictly complying with applicable law. Our work includes tax planning, audit matters, tax disputes and regulatory compliance.",
  "Through ongoing legal monitoring, we keep abreast of tax developments and offer considered strategies to make the most of available benefits while minimising risks.",
  "By choosing our firm, you benefit from a team committed to protecting your tax interests with professionalism and integrity.",
];

export default function Fiscalitee() {
  const { language } = useLanguage();
  const english = language === "en";
  const copy = english ? paragraphsEnglish : paragraphs;
  return (
    <>
      <SEO
        title={english ? "Tax law — AOD Avocats" : "Droit fiscal — AOD Avocats"}
        description={english ? "The firm supports businesses and individuals with tax matters, compliance and tax disputes." : "Le cabinet accompagne entreprises et particuliers sur leurs problématiques fiscales, leur conformité et leurs contentieux."}
        keywords={english ? "tax law, business tax, tax disputes, tax audit, Guinea" : "droit fiscal, fiscalité entreprise, contentieux fiscal, audit fiscal, Guinée"}
        url="https://www.aod-avocats.com/fiscalitee"
        image="https://www.aod-avocats.com/img/logoAODnoir.avif"
      />
      <ExpertiseDetailPage
        title={english ? "Tax law" : "Droit fiscal"}
        category={english ? "Tax" : "Fiscalité"}
        image={images.fisc}
        imageAlt={english ? "Documents relating to an organisation’s tax affairs" : "Documents liés à la gestion fiscale d’une organisation"}
        Icon={Landmark}
        description={english ? "Tax matters for businesses and individuals call for a precise assessment tailored to their circumstances and applicable law." : "Les enjeux fiscaux des entreprises et des particuliers appellent une analyse précise, adaptée à leur situation et au droit applicable."}
        sections={[
          {
            title: english ? "Anticipating tax issues" : "Anticiper les enjeux fiscaux",
            paragraphs: copy.slice(0, 2),
          },
          {
            title: english ? "Support informed by legal monitoring" : "Un accompagnement fondé sur la veille juridique",
            paragraphs: copy.slice(2),
          },
        ]}
      >
        <Fiscalitee2 />
      </ExpertiseDetailPage>
    </>
  );
}
