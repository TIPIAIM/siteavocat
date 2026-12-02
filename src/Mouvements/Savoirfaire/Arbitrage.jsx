import { Handshake } from "lucide-react";
import { images } from "../../assets/images";
import SEO from "./Seoglobale";
import ExpertiseDetailPage from "./ExpertiseDetailPage";

const sections = [
  {
    title: "Expertise reconnue dans l’arbitrage",
    description:
      "Notre cabinet est composé de spécialistes chevronnés dans le domaine de l’arbitrage. Nous avons une maîtrise approfondie des procédures nationales et internationales, garantissant une gestion optimale de vos litiges en dehors des tribunaux traditionnels.",
  },
  {
    title: "Résolution rapide et efficace",
    description:
      "L’arbitrage est souvent préféré pour sa rapidité et sa confidentialité. Nous nous engageons à réduire les délais et à assurer un processus fluide, grâce à des stratégies adaptées à vos besoins spécifiques.",
  },
  {
    title: "Approche personnalisée et collaborative",
    description:
      "Chaque conflit est unique, et notre équipe adopte une méthode personnalisée pour garantir des solutions qui protègent vos intérêts. Nous collaborons étroitement avec vous à chaque étape pour maximiser les chances de succès.",
  },
  {
    title: "Connaissance des industries variées",
    description:
      "Que ce soit dans les secteurs commerciaux, technologiques, ou industriels, notre expérience diversifiée nous permet de comprendre les spécificités de votre domaine et d’apporter des réponses précises à vos problématiques.",
  },
  {
    title: "Engagement pour votre succès",
    description:
      "En choisissant notre cabinet, vous optez pour une équipe passionnée, rigoureuse et déterminée à défendre vos droits. Nous transformons les litiges complexes en opportunités de résolution claire et favorable.",
  },
];

export default function Arbitrage() {
  return (
    <>
      <SEO
        title="Arbitrage et résolution des litiges — AOD Avocats"
        description="Le cabinet AOD Avocats accompagne ses clients dans la résolution de litiges par l’arbitrage."
        keywords="arbitrage, résolution de litiges, arbitrage international, Guinée"
        url="https://www.aod-avocats.com/arbitrage"
        image="https://www.aod-avocats.com/img/logoAODnoir.avif"
      />
      <ExpertiseDetailPage
        title="Arbitrage et médiation"
        category="Résolution des différends"
        image={images.arbitra}
        imageAlt="Échange entre plusieurs personnes autour d’une résolution amiable"
        Icon={Handshake}
        description="L’arbitrage et la médiation sont des voies de résolution des différends qui ne répondent pas aux mêmes règles."
        sections={sections.map(({ title, description }) => ({
          title,
          paragraphs: [description],
        }))}
      />
    </>
  );
}
