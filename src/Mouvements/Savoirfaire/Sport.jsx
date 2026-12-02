import { Trophy } from "lucide-react";
import { images } from "../../assets/images";
import SEO from "./Seoglobale";
import ExpertiseDetailPage from "./ExpertiseDetailPage";
import { useLanguage } from "../../LanguageContext";


const paragraphs = [
  "Notre cabinet est la solution idéale pour tous vos besoins juridiques dans le domaine du droit du sport. Nous comprenons que le monde sportif est complexe et nécessite une expertise pointue pour protéger les intérêts des athlètes, clubs, fédérations, et autres acteurs du secteur.",
  "Notre équipe d’avocats est hautement qualifiée dans le domaine du droit du sport. Nous avons une connaissance approfondie des réglementations nationales et internationales, ainsi qu’une expérience pratique dans la résolution des litiges sportifs.",
  "Nous offrons un service sur mesure pour répondre à vos besoins spécifiques, que ce soit pour la négociation de contrats, la gestion de transferts, ou encore la représentation en cas de contentieux.",
  "Nous veillons à ce que vos droits soient protégés à chaque étape, en vous apportant des solutions juridiques adaptées et en anticipant les éventuels problèmes pouvant survenir.",
  "Notre priorité est votre satisfaction. Nous sommes disponibles à tout moment pour répondre à vos questions et agir rapidement afin de protéger vos intérêts, qu’il s’agisse de questions contractuelles, disciplinaires, ou liées au dopage.",
  "En choisissant notre cabinet, vous optez pour un partenaire fiable et dévoué, prêt à défendre vos droits avec passion et professionnalisme. Nous mettons notre expertise au service de votre réussite dans le respect des normes juridiques et éthiques. Contactez-nous dès aujourd’hui pour bénéficier d’un accompagnement personnalisé.",
];
const paragraphsEnglish = [
  "Our firm is here to meet your legal needs in sports law. We understand that sport is complex and requires specialist expertise to protect the interests of athletes, clubs, federations and other participants in the sector.",
  "Our solicitors are highly qualified in sports law. We have detailed knowledge of national and international regulations, as well as practical experience resolving sports disputes.",
  "We provide a tailored service to meet your specific needs, whether negotiating contracts, managing transfers or representing you in contentious matters.",
  "We work to protect your rights at every stage, providing legal solutions suited to your circumstances and anticipating potential issues.",
  "Your satisfaction is our priority. We are available to answer your questions and act promptly to protect your interests, whether they relate to contracts, disciplinary matters or doping.",
  "By choosing our firm, you gain a reliable and dedicated partner, ready to defend your rights with passion and professionalism. We put our expertise at the service of your success in accordance with legal and ethical standards. Contact us today for tailored support.",
];

export default function Sport() {
  const { language } = useLanguage();
  const english = language === "en";
  const copy = english ? paragraphsEnglish : paragraphs;
  return (
    <>
      <SEO
        title={english ? "Sports law — AOD Avocats" : "Droit du sport — AOD Avocats"}
        description={english ? "AOD Avocats supports people and organisations in sport with contracts, transfers and disputes." : "AOD Avocats accompagne les acteurs du sport sur leurs contrats, transferts et litiges."}
        keywords={english ? "sports law, sports contracts, transfers, sports disputes, Guinea" : "droit du sport, contrats sportifs, transferts, litiges sportifs, Guinée"}
        url="https://www.aod-avocats.com/sport"
        image="https://www.aod-avocats.com/img/logoAODnoir.avif"
      />
      <ExpertiseDetailPage
        title={english ? "Sports law" : "Droit du sport"}
        category={english ? "Sport and organisations" : "Sport et organisations"}
        image={images.afff}
        imageAlt={english ? "Sports equipment illustrating sports law" : "Équipement sportif illustrant le droit du sport"}
        Icon={Trophy}
        description={english ? "Sport brings together participants with varied interests, linked by contractual commitments, regulations and requirements specific to each discipline." : "Le sport rassemble des acteurs aux intérêts variés, liés par des engagements contractuels, des règlements et des exigences propres à chaque discipline."}
        sections={[
          {
            title: english ? "Advising people and organisations in sport" : "Conseiller les acteurs du sport",
            paragraphs: copy.slice(0, 3),
          },
          {
            title: english ? "Protecting rights and interests" : "Protéger les droits et les intérêts",
            paragraphs: copy.slice(3),
          },
        ]}
      />
    </>
  );
}
