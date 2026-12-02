import { lazy } from "react";
import { HeartHandshake } from "lucide-react";
import { images } from "../../assets/images";
import SEO from "./Seoglobale";
import ExpertiseDetailPage from "./ExpertiseDetailPage";
import { useLanguage } from "../../LanguageContext";

const Famille2 = lazy(() => import("./Famille2"));

const paragraphs = [
  "Nous avons accompagné de nombreux clients dans des affaires complexes telles que les divorces, la garde d’enfants, les pensions alimentaires et la gestion des biens familiaux. Cette expertise nous permet d’offrir des solutions personnalisées et adaptées à chaque situation.",
  "Nous comprenons que les affaires familiales touchent à des aspects émotionnels et personnels. C’est pourquoi nous mettons un point d’honneur à offrir un accompagnement humain, en faisant preuve d’écoute, d’empathie et de discrétion pour vous aider à traverser ces moments difficiles avec sérénité.",
  "Grâce à notre connaissance approfondie des lois et procédures, nous élaborons des stratégies juridiques solides pour protéger vos droits et obtenir les meilleurs résultats. Nous analysons chaque détail de votre dossier pour vous donner un avantage dans toutes les négociations ou audiences.",
  "Nous pensons que chaque client mérite une attention particulière. Notre équipe reste disponible pour répondre à toutes vos questions et vous tenir informé de l’évolution de votre dossier à chaque étape.",
  "Nos résultats parlent d’eux-mêmes : nous avons permis à de nombreux clients de trouver des solutions favorables et équitables à leurs conflits familiaux. Que ce soit pour préserver vos relations familiales ou défendre vos intérêts, nous faisons toujours preuve d’un engagement total.",
  "En choisissant notre cabinet, vous optez pour une équipe qui se consacre pleinement à défendre vos droits avec professionnalisme, humanité et détermination.",
];
const paragraphsEnglish = [
  "We have assisted many clients with complex matters such as divorce, child arrangements, maintenance and the management of family assets. This experience enables us to offer solutions tailored to each set of circumstances.",
  "We understand that family matters affect people emotionally and personally. That is why we are committed to providing humane support, listening with empathy and discretion to help you navigate difficult times with greater peace of mind.",
  "Our detailed knowledge of laws and procedures allows us to develop sound legal strategies to protect your rights and pursue the best possible outcomes. We review every detail of your matter to support you in negotiations and hearings.",
  "We believe every client deserves individual attention. Our team remains available to answer your questions and keep you informed about the progress of your matter at every stage.",
  "Our track record speaks for itself: we have helped many clients find fair and favourable solutions to family disputes. Whether preserving family relationships or protecting your interests, we remain fully committed.",
  "By choosing our firm, you engage a team dedicated to defending your rights with professionalism, humanity and determination.",
];

export default function Famillee() {
  const { language } = useLanguage();
  const english = language === "en";
  const copy = english ? paragraphsEnglish : paragraphs;
  return (
    <>
      <SEO
        title={english ? "Family law — AOD Avocats" : "Droit de la famille — AOD Avocats"}
        description={english ? "The firm supports clients with family matters and the legal procedures relevant to them." : "Le cabinet accompagne ses clients dans les affaires familiales et les démarches juridiques qui les concernent."}
        keywords={english ? "family law, divorce, child arrangements, maintenance, Guinea" : "droit de la famille, divorce, garde d’enfants, pension alimentaire, Guinée"}
        url="https://www.aod-avocats.com/famillee"
      />
      <ExpertiseDetailPage
        title={english ? "Family law" : "Droit de la famille"}
        category={english ? "Family" : "Famille"}
        image={images.familled}
        imageAlt={english ? "A considered discussion about a family matter" : "Échange attentif dans le cadre d’une situation familiale"}
        Icon={HeartHandshake}
        description={english ? "Family matters are personal and may have significant consequences for those involved." : "Les situations familiales sont personnelles et peuvent avoir des conséquences importantes pour les personnes concernées."}
        sections={[
          {
            title: english ? "Compassionate, attentive support" : "Un accompagnement humain et attentif",
            paragraphs: copy.slice(0, 3),
          },
          {
            title: english ? "Committed to protecting your interests" : "Défendre vos intérêts avec engagement",
            paragraphs: copy.slice(3),
          },
        ]}
      >
        <Famille2 />
      </ExpertiseDetailPage>
    </>
  );
}
