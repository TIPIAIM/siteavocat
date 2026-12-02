import { lazy } from "react";
import { HeartHandshake } from "lucide-react";
import { images } from "../../assets/images";
import SEO from "./Seoglobale";
import ExpertiseDetailPage from "./ExpertiseDetailPage";

const Famille2 = lazy(() => import("./Famille2"));

const paragraphs = [
  "Nous avons accompagné de nombreux clients dans des affaires complexes telles que les divorces, la garde d’enfants, les pensions alimentaires et la gestion des biens familiaux. Cette expertise nous permet d’offrir des solutions personnalisées et adaptées à chaque situation.",
  "Nous comprenons que les affaires familiales touchent à des aspects émotionnels et personnels. C’est pourquoi nous mettons un point d’honneur à offrir un accompagnement humain, en faisant preuve d’écoute, d’empathie et de discrétion pour vous aider à traverser ces moments difficiles avec sérénité.",
  "Grâce à notre connaissance approfondie des lois et procédures, nous élaborons des stratégies juridiques solides pour protéger vos droits et obtenir les meilleurs résultats. Nous analysons chaque détail de votre dossier pour vous donner un avantage dans toutes les négociations ou audiences.",
  "Nous pensons que chaque client mérite une attention particulière. Notre équipe reste disponible pour répondre à toutes vos questions et vous tenir informé de l’évolution de votre dossier à chaque étape.",
  "Nos résultats parlent d’eux-mêmes : nous avons permis à de nombreux clients de trouver des solutions favorables et équitables à leurs conflits familiaux. Que ce soit pour préserver vos relations familiales ou défendre vos intérêts, nous faisons toujours preuve d’un engagement total.",
  "En choisissant notre cabinet, vous optez pour une équipe qui se consacre pleinement à défendre vos droits avec professionnalisme, humanité et détermination.",
];

export default function Famillee() {
  return (
    <>
      <SEO
        title="Droit de la famille — AOD Avocats"
        description="Le cabinet accompagne ses clients dans les affaires familiales et les démarches juridiques qui les concernent."
        keywords="droit de la famille, divorce, garde d’enfants, pension alimentaire, Guinée"
        url="https://www.aod-avocats.com/famillee"
      />
      <ExpertiseDetailPage
        title="Droit de la famille"
        category="Famille"
        image={images.familled}
        imageAlt="Échange attentif dans le cadre d’une situation familiale"
        Icon={HeartHandshake}
        description="Les situations familiales sont personnelles et peuvent avoir des conséquences importantes pour les personnes concernées."
        sections={[
          {
            title: "Un accompagnement humain et attentif",
            paragraphs: paragraphs.slice(0, 3),
          },
          {
            title: "Défendre vos intérêts avec engagement",
            paragraphs: paragraphs.slice(3),
          },
        ]}
      >
        <Famille2 />
      </ExpertiseDetailPage>
    </>
  );
}
