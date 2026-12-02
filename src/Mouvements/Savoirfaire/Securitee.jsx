import { lazy, Suspense } from "react";
import { FaArrowLeft } from "react-icons/fa";
import { images } from "../../assets/images";
import SEO from "./Seoglobale";
import {
  ExpertiseBackButton,
  ExpertiseBackground,
  ExpertiseContent,
  ExpertiseDivider,
  ExpertiseFallback,
  ExpertiseFallbackImage,
  ExpertiseOverlay,
  ExpertiseParagraph,
  ExpertiseTitle,
} from "./ExpertiseLayout";
import { useLanguage } from "../../LanguageContext";

const Securite = lazy(() => import("./Securite"));
const Footer = lazy(() => import("../Accueil/Footerr"));
const BardeNavigationpublic = lazy(() =>
  import("../Navigatpublic/BardeNavigationPublic")
);

const paragraphs = [
  "Notre cabinet se distingue par une expertise approfondie dans le domaine du droit de la sécurité et de la sécurité sociale. Nous comprenons les défis complexes auxquels vous êtes confrontés, qu’il s’agisse de la protection de vos droits en tant qu’employé ou de la gestion des obligations légales en tant qu’employeur.",
  "Nous restons constamment à jour sur les évolutions des lois relatives à la sécurité au travail et à la sécurité sociale. Cela nous permet de vous offrir des solutions juridiques adaptées et efficaces, répondant aux normes en vigueur.",
  "Que ce soit pour des litiges liés aux accidents de travail, la négociation de prestations sociales, ou la défense de vos droits face à des institutions, nous vous accompagnons à chaque étape. Nous élaborons des stratégies personnalisées pour garantir vos intérêts et résoudre vos problématiques juridiques.",
  "Notre cabinet aide les employeurs à se conformer aux réglementations en matière de sécurité et de protection sociale tout en minimisant les risques juridiques. Pour les salariés, nous nous assurons que vos droits soient respectés, qu’il s’agisse de congés maladie, d’indemnités ou de pensions.",
  "Nous savons que les questions de sécurité sociale touchent directement à la vie quotidienne. C’est pourquoi notre équipe s’engage à vous écouter attentivement et à réagir rapidement à vos besoins, avec un suivi rigoureux de chaque dossier.",
  "En nous choisissant, vous optez pour un cabinet engagé, compétent et soucieux de protéger vos droits. Contactez-nous pour une consultation personnalisée.",
];
const paragraphsEnglish = [
  "Our firm has in-depth expertise in employment health and safety and social security law. We understand the complex challenges you face, whether protecting your rights as an employee or managing legal obligations as an employer.",
  "We keep abreast of changes in laws relating to workplace safety and social security. This enables us to offer effective legal solutions suited to your circumstances and current requirements.",
  "Whether dealing with workplace accident disputes, negotiating social security benefits or defending your rights in dealings with institutions, we support you at every stage. We develop tailored strategies to protect your interests and address your legal concerns.",
  "Our firm helps employers comply with health and safety and social protection regulations while minimising legal risks. For employees, we work to ensure your rights are respected, whether concerning sick leave, benefits or pensions.",
  "We understand that social security matters directly affect everyday life. Our team is committed to listening carefully and responding promptly, with diligent management of every matter.",
  "By choosing us, you engage a committed, capable firm focused on protecting your rights. Contact us for a consultation tailored to your circumstances.",
];

export default function Securitee() {
  const { language } = useLanguage();
  const english = language === "en";
  const copy = english ? paragraphsEnglish : paragraphs;
  return (
    <>
      <SEO
        title={english ? "Workplace health and safety and social protection — AOD Avocats" : "Sécurité au travail et protection sociale — AOD Avocats"}
        description={english ? "AOD Avocats supports employers and employees with workplace health and safety and social security matters." : "AOD Avocats accompagne employeurs et salariés sur les questions de sécurité au travail et de sécurité sociale."}
        keywords={english ? "workplace health and safety, social security, employment law, Guinea" : "sécurité au travail, sécurité sociale, droit social, Guinée"}
        url="https://www.aod-avocats.com/securitee"
      />
      <Suspense
        fallback={
          <ExpertiseFallback role="status">
            <ExpertiseFallbackImage src={images.tiptamcode} alt="" />
            <span>Chargement…</span>
          </ExpertiseFallback>
        }
      >
        <ExpertiseBackground $image={images.securitesocial}>
          <ExpertiseOverlay />
          <BardeNavigationpublic />
          <ExpertiseContent>
            <ExpertiseBackButton
              to="/nosexpertises"
              aria-label={english ? "Back to areas of expertise" : "Retour aux expertises"}
            >
              <FaArrowLeft aria-hidden="true" size={18} />
              {english ? "Back to areas of expertise" : "Retour aux expertises"}
            </ExpertiseBackButton>
            <ExpertiseTitle>
              {english ? "Workplace health and safety and social protection" : "Sécurité au travail et protection sociale"}
            </ExpertiseTitle>
            <ExpertiseDivider />
            {copy.map((paragraph) => (
              <ExpertiseParagraph key={paragraph}>
                {paragraph}
              </ExpertiseParagraph>
            ))}
            <Securite />
          </ExpertiseContent>
        </ExpertiseBackground>
        <Footer />
      </Suspense>
    </>
  );
}
