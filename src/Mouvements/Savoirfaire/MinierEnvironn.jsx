import { lazy } from "react";
import { Mountain } from "lucide-react";
import { images } from "../../assets/images";
import SEO from "./Seoglobale";
import ExpertiseDetailPage from "./ExpertiseDetailPage";

const Minier2 = lazy(() => import("./MinierEnviron2"));

const paragraphs = [
  "Notre cabinet se distingue par son expertise approfondie en droit minier et environnemental, offrant des solutions juridiques adaptées aux défis complexes de ces secteurs. Nous comprenons l’importance de concilier développement économique et préservation de l’environnement.",
  "Nous accompagnons nos clients dans toutes les étapes de leurs projets miniers, depuis les autorisations légales jusqu’à la gestion des litiges. Grâce à une maîtrise des réglementations environnementales, nous vous aidons à respecter vos obligations tout en maximisant vos opportunités d’investissement.",
  "Face aux enjeux écologiques croissants, notre équipe s’engage à proposer des stratégies juridiques innovantes et responsables. Nous travaillons en étroite collaboration avec vous pour assurer la conformité de vos activités tout en minimisant les risques environnementaux.",
  "En choisissant notre cabinet, vous bénéficiez d’un partenaire engagé, compétent et à l’écoute de vos besoins. Faites confiance à notre savoir-faire pour défendre vos intérêts dans le respect des normes légales et environnementales. Contactez-nous pour un accompagnement personnalisé et efficace.",
];

export default function MinierEnvironn() {
  return (
    <>
      <SEO
        title="Droit minier et environnemental — AOD Avocats"
        description="Le cabinet accompagne ses clients sur les enjeux juridiques liés aux activités minières et à la réglementation environnementale."
        keywords="droit minier, droit environnemental, réglementation minière, Guinée"
        url="https://www.aod-avocats.net/minierr"
        image="https://www.aod-avocats.net/img/logoAODnoir.avif"
      />
      <ExpertiseDetailPage
        title="Droit minier et environnemental"
        category="Ressources et environnement"
        image={images.envir}
        imageAlt="Paysage lié aux activités minières et à l’environnement"
        Icon={Mountain}
        description="Les projets miniers réunissent des enjeux juridiques, économiques et environnementaux qui évoluent selon le contexte et les règles applicables."
        sections={[
          {
            title: "Accompagner les projets miniers",
            paragraphs: paragraphs.slice(0, 2),
          },
          {
            title: "Concilier développement et environnement",
            paragraphs: paragraphs.slice(2),
          },
        ]}
      >
        <Minier2 />
      </ExpertiseDetailPage>
    </>
  );
}
