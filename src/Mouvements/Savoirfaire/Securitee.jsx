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

export default function Securitee() {
  return (
    <>
      <SEO
        title="Sécurité au travail et protection sociale — AOD Avocats"
        description="AOD Avocats accompagne employeurs et salariés sur les questions de sécurité au travail et de sécurité sociale."
        keywords="sécurité au travail, sécurité sociale, droit social, Guinée"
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
              aria-label="Retour aux expertises"
            >
              <FaArrowLeft aria-hidden="true" size={18} />
              Retour aux expertises
            </ExpertiseBackButton>
            <ExpertiseTitle>
              Sécurité au travail et protection sociale
            </ExpertiseTitle>
            <ExpertiseDivider />
            {paragraphs.map((paragraph) => (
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
