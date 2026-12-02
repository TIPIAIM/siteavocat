import { Trophy } from "lucide-react";
import { images } from "../../assets/images";
import SEO from "./Seoglobale";
import ExpertiseDetailPage from "./ExpertiseDetailPage";


const paragraphs = [
  "Notre cabinet est la solution idéale pour tous vos besoins juridiques dans le domaine du droit du sport. Nous comprenons que le monde sportif est complexe et nécessite une expertise pointue pour protéger les intérêts des athlètes, clubs, fédérations, et autres acteurs du secteur.",
  "Notre équipe d’avocats est hautement qualifiée dans le domaine du droit du sport. Nous avons une connaissance approfondie des réglementations nationales et internationales, ainsi qu’une expérience pratique dans la résolution des litiges sportifs.",
  "Nous offrons un service sur mesure pour répondre à vos besoins spécifiques, que ce soit pour la négociation de contrats, la gestion de transferts, ou encore la représentation en cas de contentieux.",
  "Nous veillons à ce que vos droits soient protégés à chaque étape, en vous apportant des solutions juridiques adaptées et en anticipant les éventuels problèmes pouvant survenir.",
  "Notre priorité est votre satisfaction. Nous sommes disponibles à tout moment pour répondre à vos questions et agir rapidement afin de protéger vos intérêts, qu’il s’agisse de questions contractuelles, disciplinaires, ou liées au dopage.",
  "En choisissant notre cabinet, vous optez pour un partenaire fiable et dévoué, prêt à défendre vos droits avec passion et professionnalisme. Nous mettons notre expertise au service de votre réussite dans le respect des normes juridiques et éthiques. Contactez-nous dès aujourd’hui pour bénéficier d’un accompagnement personnalisé.",
];

export default function Sport() {
  return (
    <>
      <SEO
        title="Droit du sport — AOD Avocats"
        description="AOD Avocats accompagne les acteurs du sport sur leurs contrats, transferts et litiges."
        keywords="droit du sport, contrats sportifs, transferts, litiges sportifs, Guinée"
        url="https://www.aod-avocats.com/sport"
        image="https://www.aod-avocats.com/img/logoAODnoir.avif"
      />
      <ExpertiseDetailPage
        title="Droit du sport"
        category="Sport et organisations"
        image={images.afff}
        imageAlt="Équipement sportif illustrant le droit du sport"
        Icon={Trophy}
        description="Le sport rassemble des acteurs aux intérêts variés, liés par des engagements contractuels, des règlements et des exigences propres à chaque discipline."
        sections={[
          {
            title: "Conseiller les acteurs du sport",
            paragraphs: paragraphs.slice(0, 3),
          },
          {
            title: "Protéger les droits et les intérêts",
            paragraphs: paragraphs.slice(3),
          },
        ]}
      />
    </>
  );
}
