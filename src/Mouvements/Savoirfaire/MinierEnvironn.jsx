import { lazy } from "react";
import { Mountain } from "lucide-react";
import { images } from "../../assets/images";
import SEO from "./Seoglobale";
import ExpertiseDetailPage from "./ExpertiseDetailPage";
import { useLanguage } from "../../LanguageContext";

const Minier2 = lazy(() => import("./MinierEnviron2"));

const paragraphs = [
  "Notre cabinet se distingue par son expertise approfondie en droit minier et environnemental, offrant des solutions juridiques adaptées aux défis complexes de ces secteurs. Nous comprenons l’importance de concilier développement économique et préservation de l’environnement.",
  "Nous accompagnons nos clients dans toutes les étapes de leurs projets miniers, depuis les autorisations légales jusqu’à la gestion des litiges. Grâce à une maîtrise des réglementations environnementales, nous vous aidons à respecter vos obligations tout en maximisant vos opportunités d’investissement.",
  "Face aux enjeux écologiques croissants, notre équipe s’engage à proposer des stratégies juridiques innovantes et responsables. Nous travaillons en étroite collaboration avec vous pour assurer la conformité de vos activités tout en minimisant les risques environnementaux.",
  "En choisissant notre cabinet, vous bénéficiez d’un partenaire engagé, compétent et à l’écoute de vos besoins. Faites confiance à notre savoir-faire pour défendre vos intérêts dans le respect des normes légales et environnementales. Contactez-nous pour un accompagnement personnalisé et efficace.",
];
const paragraphsEnglish = [
  "Our firm has in-depth expertise in mining and environmental law, providing legal solutions tailored to the complex challenges of these sectors. We understand the importance of balancing economic development with environmental protection.",
  "We support clients at every stage of mining projects, from obtaining legal authorisations to managing disputes. Our understanding of environmental regulations helps you meet your obligations while making the most of investment opportunities.",
  "In response to growing environmental challenges, our team is committed to developing innovative and responsible legal strategies. We work closely with you to ensure that your activities comply with applicable requirements while minimising environmental risks.",
  "By choosing our firm, you gain a committed, capable partner who listens to your needs. Trust our expertise to protect your interests in accordance with legal and environmental standards. Contact us for effective support tailored to your circumstances.",
];

export default function MinierEnvironn() {
  const { language } = useLanguage();
  const english = language === "en";
  const copy = english ? paragraphsEnglish : paragraphs;
  return (
    <>
      <SEO
        title={english ? "Mining and environmental law — AOD Avocats" : "Droit minier et environnemental — AOD Avocats"}
        description={english ? "The firm supports clients with legal issues relating to mining activities and environmental regulation." : "Le cabinet accompagne ses clients sur les enjeux juridiques liés aux activités minières et à la réglementation environnementale."}
        keywords={english ? "mining law, environmental law, mining regulation, Guinea" : "droit minier, droit environnemental, réglementation minière, Guinée"}
        url="https://www.aod-avocats.com/minierr"
        image="https://www.aod-avocats.com/img/logoAODnoir.avif"
      />
      <ExpertiseDetailPage
        title={english ? "Mining and environmental law" : "Droit minier et environnemental"}
        category={english ? "Resources and the environment" : "Ressources et environnement"}
        image={images.envir}
        imageAlt={english ? "Landscape associated with mining activities and the environment" : "Paysage lié aux activités minières et à l’environnement"}
        Icon={Mountain}
        description={english ? "Mining projects involve legal, economic and environmental issues that vary with the context and applicable rules." : "Les projets miniers réunissent des enjeux juridiques, économiques et environnementaux qui évoluent selon le contexte et les règles applicables."}
        sections={[
          {
            title: english ? "Supporting mining projects" : "Accompagner les projets miniers",
            paragraphs: copy.slice(0, 2),
          },
          {
            title: english ? "Balancing development and the environment" : "Concilier développement et environnement",
            paragraphs: copy.slice(2),
          },
        ]}
      >
        <Minier2 />
      </ExpertiseDetailPage>
    </>
  );
}
