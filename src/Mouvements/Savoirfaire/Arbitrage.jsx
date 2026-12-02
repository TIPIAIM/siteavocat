import { Handshake } from "lucide-react";
import { images } from "../../assets/images";
import SEO from "./Seoglobale";
import ExpertiseDetailPage from "./ExpertiseDetailPage";
import { useLanguage } from "../../LanguageContext";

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
const sectionsEnglish = [
  { title: "Recognised arbitration expertise", description: "Our firm includes experienced arbitration practitioners. We have a thorough understanding of domestic and international procedures, enabling us to manage disputes outside the conventional courts effectively." },
  { title: "A swift and effective resolution", description: "Arbitration is often chosen for its speed and confidentiality. We work to reduce delays and ensure a smooth process through strategies tailored to your specific needs." },
  { title: "A tailored, collaborative approach", description: "Every dispute is different, and our team takes a tailored approach to protect your interests. We work closely with you at every stage to give your case the best prospects of success." },
  { title: "Experience across a range of industries", description: "Whether in the commercial, technology or industrial sectors, our varied experience helps us understand the specific features of your industry and respond precisely to your concerns." },
  { title: "Committed to your success", description: "By choosing our firm, you engage a passionate, thorough team committed to defending your rights. We turn complex disputes into opportunities for a clear and favourable resolution." },
];

export default function Arbitrage() {
  const { language } = useLanguage();
  const english = language === "en";
  const pageSections = english ? sectionsEnglish : sections;
  return (
    <>
      <SEO
        title={english ? "Arbitration and dispute resolution — AOD Avocats" : "Arbitrage et résolution des litiges — AOD Avocats"}
        description={english ? "AOD Avocats supports clients in resolving disputes through arbitration." : "Le cabinet AOD Avocats accompagne ses clients dans la résolution de litiges par l’arbitrage."}
        keywords={english ? "arbitration, dispute resolution, international arbitration, Guinea" : "arbitrage, résolution de litiges, arbitrage international, Guinée"}
        url="https://www.aod-avocats.com/arbitrage"
        image="https://www.aod-avocats.com/img/logoAODnoir.avif"
      />
      <ExpertiseDetailPage
        title={english ? "Arbitration and mediation" : "Arbitrage et médiation"}
        category={english ? "Dispute resolution" : "Résolution des différends"}
        image={images.arbitra}
        imageAlt={english ? "People discussing an amicable dispute resolution" : "Échange entre plusieurs personnes autour d’une résolution amiable"}
        Icon={Handshake}
        description={english ? "Arbitration and mediation are forms of dispute resolution governed by different rules." : "L’arbitrage et la médiation sont des voies de résolution des différends qui ne répondent pas aux mêmes règles."}
        sections={pageSections.map(({ title, description }) => ({
          title,
          paragraphs: [description],
        }))}
      />
    </>
  );
}
