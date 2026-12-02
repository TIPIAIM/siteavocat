import { lazy } from "react";
import { Landmark } from "lucide-react";
import { images } from "../../assets/images";
import SEO from "./Seoglobale";
import ExpertiseDetailPage from "./ExpertiseDetailPage";

const Fiscalitee2 = lazy(() => import("./Fiscalitee2"));

const paragraphs = [
  "Notre cabinet est composé d’experts en droit fiscal ayant une solide expérience dans la gestion des problématiques fiscales complexes. Que vous soyez une entreprise ou un particulier, nous comprenons les enjeux fiscaux auxquels vous êtes confrontés et nous sommes là pour vous offrir des solutions adaptées.",
  "Nous offrons un accompagnement personnalisé pour optimiser votre fiscalité tout en respectant strictement les lois en vigueur. Notre expertise inclut la planification fiscale, la gestion des audits, les contentieux fiscaux et la conformité réglementaire.",
  "Grâce à une veille juridique constante, nous restons informés des évolutions fiscales et proposons des stratégies innovantes pour maximiser vos avantages tout en minimisant les risques.",
  "En choisissant notre cabinet, vous bénéficiez d’une équipe engagée à défendre vos intérêts fiscaux avec professionnalisme et intégrité.",
];

export default function Fiscalitee() {
  return (
    <>
      <SEO
        title="Droit fiscal — AOD Avocats"
        description="Le cabinet accompagne entreprises et particuliers sur leurs problématiques fiscales, leur conformité et leurs contentieux."
        keywords="droit fiscal, fiscalité entreprise, contentieux fiscal, audit fiscal, Guinée"
        url="https://www.aod-avocats.com/fiscalitee"
        image="https://www.aod-avocats.com/img/logoAODnoir.avif"
      />
      <ExpertiseDetailPage
        title="Droit fiscal"
        category="Fiscalité"
        image={images.fisc}
        imageAlt="Documents liés à la gestion fiscale d’une organisation"
        Icon={Landmark}
        description="Les enjeux fiscaux des entreprises et des particuliers appellent une analyse précise, adaptée à leur situation et au droit applicable."
        sections={[
          {
            title: "Anticiper les enjeux fiscaux",
            paragraphs: paragraphs.slice(0, 2),
          },
          {
            title: "Un accompagnement fondé sur la veille juridique",
            paragraphs: paragraphs.slice(2),
          },
        ]}
      >
        <Fiscalitee2 />
      </ExpertiseDetailPage>
    </>
  );
}
