import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ClipboardCheck,
  LifeBuoy,
  MessageCircle,
  Scale,
} from "lucide-react";
import styled from "styled-components";
import SEO from "./Seoglobale";
import { images } from "../../assets/images";
import { useLanguage } from "../../LanguageContext";

const BardeNavigationpublic = lazy(() =>
  import("../Navigatpublic/BardeNavigationPublic")
);
const Footer = lazy(() => import("../Accueil/Footerr"));

const services = [
  {
    id: "assistance",
    title: "Assistance juridique",
    category: "Écoute et accompagnement",
    path: "/assistance-juridique",
    Icon: LifeBuoy,
    image: images.commercial,
    alt: "Échange autour d’une demande d’accompagnement juridique",
    description:
      "Aide ponctuelle pour comprendre une question juridique, préparer une démarche ou examiner un document.",
    focus: [
      "Consultations et questions ponctuelles",
      "Démarches administratives et réglementaires",
      "Préparation et examen de documents",
    ],
    en: {
      title: "Legal assistance", category: "Listening and support",
      alt: "Discussion about a request for legal assistance",
      description: "Practical help to understand a legal question, prepare a step or review a document.",
      focus: ["Consultations and one-off questions", "Administrative and regulatory procedures", "Preparing and reviewing documents"],
    },
  },
  {
    id: "audit",
    title: "Audit juridique",
    category: "Examen et prévention",
    path: "/audit",
    Icon: ClipboardCheck,
    image: images.jurid1,
    alt: "Examen de documents et pratiques juridiques",
    description:
      "Examen ciblé des contrats, documents et pratiques d’une organisation pour faire ressortir les points à vérifier.",
    focus: [
      "Contrats, documents et pratiques internes",
      "Points de vigilance à examiner",
      "Périmètre adapté aux besoins de l’organisation",
    ],
    en: {
      title: "Legal audit", category: "Review and prevention",
      alt: "Review of legal documents and practices",
      description: "A focused review of an organisation’s contracts, documents and practices to identify matters for further consideration.",
      focus: ["Contracts, documents and internal practices", "Issues requiring attention", "Scope tailored to the organisation’s needs"],
    },
  },
  {
    id: "contentieux",
    title: "Contentieux",
    category: "Analyse et défense",
    path: "/contentieux",
    Icon: Scale,
    image: images.maitre4,
    alt: "Préparation d’un dossier de contentieux",
    description:
      "Analyse des pièces et des démarches déjà engagées, puis accompagnement dans l’examen des voies possibles pour traiter le différend.",
    focus: [
      "Comprendre le contexte et la chronologie",
      "Examiner les pièces et démarches déjà engagées",
      "Identifier les options de traitement du litige",
    ],
    en: {
      title: "Disputes", category: "Assessment and defence",
      alt: "Preparing a dispute case file",
      description: "Reviewing the documents and steps already taken, followed by support in considering available ways to address the dispute.",
      focus: ["Understanding the context and chronology", "Reviewing documents and steps already taken", "Identifying options for dealing with the dispute"],
    },
  },
  {
    id: "conseil",
    title: "Conseil juridique",
    category: "Décision et stratégie",
    path: "/conseil",
    Icon: MessageCircle,
    image: images.moe0400,
    alt: "Discussion autour d’une question juridique",
    description:
      "Analyse des faits et documents utiles pour clarifier la situation et les options à examiner.",
    focus: [
      "Clarifier les objectifs et les contraintes",
      "Examiner le contexte et les documents utiles",
      "Présenter les pistes à considérer",
    ],
    en: {
      title: "Legal advice", category: "Decisions and strategy",
      alt: "Discussion of a legal question",
      description: "Reviewing relevant facts and documents to clarify the situation and the options to consider.",
      focus: ["Clarifying objectives and constraints", "Reviewing the context and relevant documents", "Setting out options to consider"],
    },
  },
];

const Page = styled.main`
  position: relative;
  isolation: isolate;
  overflow: clip;
  min-height: 100vh;
  padding: 0 max(1.25rem, calc((100% - 76rem) / 2)) 5rem;
  background:
    radial-gradient(circle at 94% 58%, rgba(52, 146, 208, 0.09), transparent 25rem),
    var(--aod-surface);

  &::before {
    position: absolute;
    z-index: -1;
    top: 46rem;
    right: -14rem;
    width: 31rem;
    height: 31rem;
    border: 1px solid rgba(52, 146, 208, 0.18);
    border-radius: 50%;
    content: "";
  }
`;

const Hero = styled(motion.section)`
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(14rem, 0.8fr);
  min-height: 28rem;
  gap: clamp(1.5rem, 5vw, 4rem);
  align-items: center;
  width: 100vw;
  margin-left: calc(50% - 50vw);
  margin-bottom: clamp(2rem, 5vw, 3.5rem);
  padding: clamp(8.5rem, 16vh, 10.5rem)
    max(1.25rem, calc((100vw - var(--aod-content-width)) / 2)) 3.5rem;
  background:
    radial-gradient(
      circle at 84% 16%,
      rgba(52, 146, 208, 0.13),
      transparent 22rem
    ),
    linear-gradient(125deg, #102a43 0%, #0c2237 58%, #081a2b 100%);
  color: #fff;

  &::before {
    position: absolute;
    z-index: 0;
    top: -13rem;
    right: -8rem;
    width: 36rem;
    height: 36rem;
    border: 1px solid rgba(255, 255, 255, 0.16);
    border-radius: 50%;
    content: "";
  }

  &::after {
    position: absolute;
    z-index: 0;
    right: 0;
    bottom: 28%;
    width: 8rem;
    border-top: 1px dashed rgba(52, 146, 208, 0.7);
    content: "";
  }

  > * {
    position: relative;
    z-index: 1;
  }

  h1 {
    max-width: 18ch;
    margin: 1rem 0 0;
    color: #fff;
    font-family: var(--aod-display);
    font-size: clamp(2.5rem, 5.2vw, 4.4rem);
    font-weight: 600;
    letter-spacing: -0.04em;
    line-height: 1.04;
    text-wrap: balance;
  }

  p {
    max-width: 62ch;
    margin: 1.1rem 0 0;
    color: rgba(255, 255, 255, 0.78);
    font-size: 1.05rem;
    line-height: 1.8;
  }

  .aod-eyebrow {
    color: var(--aod-accent);
  }

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
    min-height: 0;
    padding: 8.5rem 1.25rem 2.5rem;

    &::before {
      top: -15rem;
      right: -18rem;
      width: 30rem;
      height: 30rem;
    }

    &::after {
      bottom: 1.5rem;
      width: 3rem;
    }
  }
`;

const HeroNote = styled.aside`
  position: relative;
  overflow: hidden;
  padding: clamp(1.25rem, 3vw, 2rem);
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-left: 3px solid var(--aod-accent);
  background: rgba(255, 255, 255, 0.055);
  backdrop-filter: blur(8px);

  &::after {
    position: absolute;
    right: 0;
    bottom: 1.5rem;
    width: 2rem;
    border-top: 1px dashed rgba(52, 146, 208, 0.7);
    content: "";
  }

  strong {
    display: block;
    margin-bottom: 0.4rem;
    color: #fff;
    font-family: var(--aod-display);
    font-size: 1.08rem;
  }

  span {
    color: rgba(255, 255, 255, 0.76);
    font-size: 0.92rem;
    line-height: 1.65;
  }
`;

const ServiceSection = styled.section`
  margin: 0 auto;
`;

const SectionHeading = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1rem;

  h2 {
    display: inline-flex;
    align-items: center;
    gap: 0.7rem;
    margin: 0;
    color: var(--aod-navy);
    font-family: var(--aod-display);
    font-size: clamp(1.25rem, 2vw, 1.6rem);

    &::before {
      width: 1.5rem;
      height: 1px;
      background: var(--aod-accent);
      content: "";
    }

    &::after {
      width: 0.38rem;
      height: 0.38rem;
      margin-left: -0.62rem;
      border: 1px solid var(--aod-accent);
      border-radius: 50%;
      background: var(--aod-surface);
      content: "";
    }
  }

  span {
    color: var(--aod-muted);
    font-size: 0.85rem;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    letter-spacing: 0.06em;
    white-space: nowrap;
  }
`;

const ServiceTabs = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.75rem;
  margin-bottom: 1.25rem;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 480px) {
    gap: 0.55rem;
  }
`;

const ServiceTab = styled.button`
  display: grid;
  min-height: 6rem;
  grid-template-columns: auto 1fr;
  align-items: center;
  gap: 0.75rem;
  padding: clamp(0.8rem, 2vw, 1.1rem);
  border: 1px solid
    ${({ $active }) => ($active ? "var(--aod-navy)" : "var(--aod-border)")};
  border-top: 3px solid
    ${({ $active }) => ($active ? "var(--aod-accent)" : "transparent")};
  border-radius: var(--aod-radius);
  background: ${({ $active }) =>
    $active ? "var(--aod-navy)" : "rgba(255, 255, 255, 0.88)"};
  color: ${({ $active }) => ($active ? "#fff" : "var(--aod-navy)")};
  cursor: pointer;
  text-align: left;
  transition:
    background-color 180ms ease,
    border-color 180ms ease,
    transform 180ms ease;

  &:hover {
    transform: translateY(-2px);
    border-color: var(--aod-accent);
  }

  &:hover > span:first-child {
    transform: scale(1.06);
  }

  &:focus-visible {
    outline: 3px solid var(--aod-accent);
    outline-offset: 3px;
  }

  span:last-child {
    font-size: 0.95rem;
    font-weight: 750;
    line-height: 1.35;
  }

  @media (max-width: 480px) {
    min-height: 5.3rem;
    padding: 0.8rem;

    span:last-child {
      font-size: 0.88rem;
    }
  }
`;

const TabIcon = styled.span`
  display: grid;
  width: 2rem;
  height: 2rem;
  place-items: center;
  border-radius: 50%;
  background: ${({ $active }) =>
    $active ? "rgba(255, 255, 255, 0.1)" : "rgba(16, 42, 67, 0.06)"};
  color: ${({ $active }) => ($active ? "var(--aod-accent)" : "var(--aod-blue)")};
  transition:
    background-color 180ms ease,
    color 180ms ease,
    transform 180ms ease;
`;

const ServicePanel = styled(motion.section)`
  display: grid;
  min-height: 26rem;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  overflow: hidden;
  border: 1px solid var(--aod-border);
  border-radius: var(--aod-radius);
  background: #fff;
  box-shadow: 0 1rem 2.5rem rgba(16, 42, 67, 0.08);

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
  }
`;

const ServiceVisual = styled.div`
  border-radius: var(--aod-radius);
  position: relative;
  min-height: 24rem;
  overflow: hidden;
  background: var(--aod-navy);

  img {
    position: absolute;
    z-index: 0;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 450ms ease;
  }

  &::before {
    position: absolute;
    z-index: 2;
    top: -6rem;
    right: -5rem;
    width: 25rem;
    height: 25rem;
    border: 1px solid rgba(52, 146, 208, 0.4);
    border-radius: 50%;
    content: "";
    pointer-events: none;
  }

  &::after {
    position: absolute;
    z-index: 1;
    inset: 0;
    background: linear-gradient(
      180deg,
      rgba(16, 42, 67, 0.04) 20%,
      rgba(16, 42, 67, 0.82) 100%
    );
    content: "";
  }

  ${ServicePanel}:hover & img {
    transform: scale(1.035);
  }

  @media (max-width: 760px) {
    min-height: 16rem;
  }
`;

const VisualCaption = styled.div`
  position: absolute;
  z-index: 3;
  right: 1.25rem;
  bottom: 1.25rem;
  left: 1.25rem;
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 1rem;
  color: #fff;

  span {
    color: var(--aod-accent);
    font-size: 0.75rem;
    font-weight: 800;
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }
`;

const LargeIcon = styled.span`
  display: grid;
  width: 3rem;
  height: 3rem;
  flex: 0 0 auto;
  place-items: center;
  border: 1px solid rgba(52, 146, 208, 0.7);
  border-radius: 50%;
  background: rgba(16, 42, 67, 0.78);
  color: var(--aod-accent);
`;

const DetailContent = styled.div`
  display: flex;
  min-width: 0;
  flex-direction: column;
  padding: clamp(1.35rem, 3vw, 2.5rem);

  h2 {
    margin: 0 0 0.9rem;
    color: var(--aod-navy);
    font-family: var(--aod-display);
    font-size: clamp(1.7rem, 3vw, 2.4rem);
    line-height: 1.15;
  }

  > p {
    margin: 0;
    color: var(--aod-muted);
    font-size: 1rem;
    line-height: 1.8;
  }
`;

const FocusBlock = styled.div`
  margin-top: 1.5rem;

  h3 {
    margin: 0 0 0.7rem;
    color: var(--aod-navy);
    font-size: 0.95rem;
  }
`;

const FocusList = styled.ul`
  display: grid;
  gap: 0.65rem;
  margin: 0;
  padding: 0;
  list-style: none;

  li {
    display: flex;
    align-items: flex-start;
    gap: 0.6rem;
    color: #45596d;
    font-size: 0.93rem;
    line-height: 1.55;
  }

  svg {
    flex: 0 0 auto;
    margin-top: 0.1rem;
    color: var(--aod-blue);
  }
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.7rem;
  margin-top: auto;
  padding-top: 1.5rem;
`;

const PrimaryLink = styled(Link)`
  display: inline-flex;
  min-height: 2.8rem;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.7rem 1rem;
  border: 1px solid var(--aod-navy);
  border-radius: var(--aod-radius);
  background: var(--aod-navy);
  color: #fff;
  font-size: 0.9rem;
  font-weight: 750;
  text-decoration: none;
  transition: background-color 180ms ease, color 180ms ease;

  &:hover {
    background: var(--aod-accent);
    color: var(--aod-navy);
  }

  &:focus-visible {
    outline: 3px solid var(--aod-accent);
    outline-offset: 2px;
  }
`;

const SecondaryLink = styled(Link)`
  display: inline-flex;
  min-height: 2.8rem;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.7rem 1rem;
  border: 1px solid var(--aod-border);
  border-radius: var(--aod-radius);
  color: var(--aod-navy);
  font-size: 0.9rem;
  font-weight: 700;
  text-decoration: none;

  &:hover {
    border-color: var(--aod-accent);
    background: rgba(52, 146, 208, 0.12);
  }

  &:focus-visible {
    outline: 3px solid var(--aod-accent);
    outline-offset: 2px;
  }
`;

const ServiceNav = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-top: 1.5rem;
  padding-top: 1rem;
  border-top: 1px solid var(--aod-border);

  span {
    color: var(--aod-muted);
    font-size: 0.8rem;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
  }
`;

const StepButton = styled.button`
  display: inline-flex;
  min-height: 2.5rem;
  align-items: center;
  gap: 0.4rem;
  padding: 0.45rem 0.2rem;
  border: 0;
  background: transparent;
  color: var(--aod-navy);
  cursor: pointer;
  font: inherit;
  font-size: 0.86rem;
  font-weight: 750;

  &:hover:not(:disabled) {
    color: var(--aod-blue);
  }

  &:focus-visible {
    outline: 3px solid var(--aod-accent);
    outline-offset: 2px;
  }

  &:disabled {
    color: #8c99a6;
    cursor: not-allowed;
  }
`;

const Method = styled.section`
  position: relative;
  margin-top: clamp(3rem, 7vw, 5rem);

  &::before {
    display: block;
    width: 3rem;
    height: 1px;
    margin-bottom: 1.25rem;
    background: var(--aod-accent);
    content: "";
  }

  > header {
    max-width: 44rem;
    margin-bottom: 1.5rem;
  }

  h2 {
    margin: 0;
    color: var(--aod-navy);
    font-family: var(--aod-display);
    font-size: clamp(1.7rem, 3vw, 2.3rem);
  }

  header p {
    margin: 0.75rem 0 0;
    color: var(--aod-muted);
    line-height: 1.7;
  }
`;

const MethodSteps = styled.ol`
  position: relative;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0;
  margin: 0;
  padding: 0;
  list-style: none;

  &::before {
    position: absolute;
    z-index: 0;
    top: 2rem;
    right: 3%;
    left: 3%;
    border-top: 1px dashed rgba(52, 146, 208, 0.6);
    content: "";
  }

  @media (max-width: 760px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.75rem;

    &::before {
      display: none;
    }
  }
`;

const MethodStep = styled(motion.li)`
  position: relative;
  z-index: 1;
  padding: 0.85rem 1.1rem 1.1rem;
  background: var(--aod-surface);

  & + & {
    border-left: 1px solid var(--aod-border);
  }

  span {
    display: grid;
    width: 2.4rem;
    height: 2.4rem;
    place-items: center;
    margin-bottom: 0.75rem;
    border: 1px solid rgba(52, 146, 208, 0.75);
    border-radius: 50%;
    background: var(--aod-surface);
    color: var(--aod-navy);
    font-size: 0.78rem;
    font-weight: 800;
  }

  h3 {
    margin: 0 0 0.45rem;
    color: var(--aod-navy);
    font-size: 1rem;
  }

  p {
    margin: 0;
    color: var(--aod-muted);
    font-size: 0.88rem;
    line-height: 1.6;
  }

  @media (max-width: 760px) {
    border-left: 0 !important;
    border: 1px solid var(--aod-border);
    border-top: 2px solid var(--aod-accent);
    border-radius: var(--aod-radius);
  }
`;

const methodSteps = [
  {
    title: "Écouter",
    description:
      "Faire le point sur le contexte, les objectifs et les questions à résoudre.",
  },
  {
    title: "Examiner",
    description: "Étudier les faits et les pièces utiles au dossier.",
  },
  {
    title: "Clarifier",
    description: "Expliquer les options et les étapes à envisager.",
  },
  {
    title: "Accompagner",
    description:
      "Convenir avec le client de la suite et du périmètre de la mission.",
  },
];
const methodStepsEnglish = [
  { title: "Listen", description: "Understand the context, objectives and questions to be resolved." },
  { title: "Review", description: "Examine the facts and documents relevant to the matter." },
  { title: "Clarify", description: "Explain the options and steps to consider." },
  { title: "Support", description: "Agree with the client on next steps and the scope of the engagement." },
];

export default function SavoirFaireHub() {
  const { language } = useLanguage();
  const english = language === "en";
  const localizedServices = english
    ? services.map(({ en, ...service }) => ({ ...service, ...en }))
    : services;
  const localizedSteps = english ? methodStepsEnglish : methodSteps;
  const [searchParams, setSearchParams] = useSearchParams();
  const shouldReduceMotion = useReducedMotion();
  const initialId = searchParams.get("service");
  const initialIndex = services.findIndex((service) => service.id === initialId);
  const [activeIndex, setActiveIndex] = useState(
    initialIndex >= 0 ? initialIndex : 0
  );
  const tabRefs = useRef([]);
  const activeService = localizedServices[activeIndex];
  const ActiveIcon = activeService.Icon;

  useEffect(() => {
    const requestedId = searchParams.get("service");

    if (!requestedId) {
      return;
    }

    const requestedIndex = services.findIndex(
      (service) => service.id === requestedId
    );

    if (requestedIndex === -1) {
      const nextParams = new URLSearchParams(searchParams);
      nextParams.delete("service");
      setSearchParams(nextParams, { replace: true });
    } else if (requestedIndex !== activeIndex) {
      setActiveIndex(requestedIndex);
    }
  }, [activeIndex, searchParams, setSearchParams]);

  const selectService = (index, replace = false) => {
    const service = services[index];

    if (!service || index === activeIndex) {
      return;
    }

    setActiveIndex(index);
    setSearchParams({ service: service.id }, { replace });
  };

  const handleTabKeyDown = (event, index) => {
    let nextIndex = index;

    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % services.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + services.length) % services.length;
    } else {
      return;
    }

    event.preventDefault();
    selectService(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <>
      <SEO
        title={english ? "Our services — AOD Avocats" : "Nos savoir-faire — AOD Avocats"}
        description={english ? "Explore the firm’s legal assistance, audit, dispute and legal advice services." : "Découvrez les services d’assistance, d’audit, de contentieux et de conseil juridique du cabinet."}
        keywords={english ? "legal services, legal assistance, legal audit, disputes, legal advice" : "savoir-faire, assistance juridique, audit juridique, contentieux, conseil juridique"}
        url="https://www.aod-avocats.com/savoir-faire"
        image="https://www.aod-avocats.com/img/logoAODnoir.avif"
      />
      <Suspense fallback={null}>
        <BardeNavigationpublic />
      </Suspense>
      <Page>
        <Hero
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.55,
            ease: "easeOut",
          }}
        >
          <div>
            <span className="aod-eyebrow">{english ? "Our services" : "Nos savoir-faire"}</span>
            <h1 className="aod-section-title">
              {english ? "Legal support focused on your priorities" : "Un accompagnement juridique au plus près de vos enjeux"}
            </h1>
            <p>
              {english ? "Explore how the firm can assist you with legal support, audits, disputes and advice, according to your circumstances." : "Assistance, audit, contentieux et conseil : découvrez comment le cabinet peut vous accompagner, selon votre situation."}
            </p>
          </div>
          <HeroNote>
            <strong>{english ? "Guidance for informed decisions" : "Des repères pour décider"}</strong>
            <span>
              {english ? "Every engagement is based on an assessment of your circumstances, the documents available and your objectives." : "Chaque intervention s’appuie sur l’analyse de votre situation, des pièces disponibles et de vos objectifs."}
            </span>
          </HeroNote>
        </Hero>

        <ServiceSection>
          <SectionHeading>
            <h2>{english ? "Services tailored to your situation" : "Des services adaptés à votre situation"}</h2>
            <span>
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(localizedServices.length).padStart(2, "0")}
            </span>
          </SectionHeading>
          <ServiceTabs
            role="tablist"
            aria-label={english ? "The firm’s legal services" : "Services juridiques du cabinet"}
          >
            {localizedServices.map((service, index) => {
              const isActive = index === activeIndex;
              const Icon = service.Icon;

              return (
                <ServiceTab
                  key={service.id}
                  ref={(element) => {
                    tabRefs.current[index] = element;
                  }}
                  id={`service-tab-${service.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="service-detail-panel"
                  tabIndex={isActive ? 0 : -1}
                  $active={isActive}
                  onClick={() => selectService(index)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                >
                  <TabIcon $active={isActive}>
                    <Icon aria-hidden="true" size={18} strokeWidth={1.8} />
                  </TabIcon>
                  <span>{service.title}</span>
                </ServiceTab>
              );
            })}
          </ServiceTabs>

          <ServicePanel
            key={activeService.id}
            id="service-detail-panel"
            role="tabpanel"
            aria-labelledby={`service-tab-${activeService.id}`}
            tabIndex={0}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.28,
              ease: "easeOut",
            }}
          >
            <ServiceVisual>
              <img src={activeService.image} alt={activeService.alt} />
              <VisualCaption>
                <span>{activeService.category}</span>
                <LargeIcon>
                  <ActiveIcon aria-hidden="true" size={23} strokeWidth={1.8} />
                </LargeIcon>
              </VisualCaption>
            </ServiceVisual>
            <DetailContent>
              <h2>{activeService.title}</h2>
              <p>{activeService.description}</p>
              <FocusBlock>
                <h3>{english ? "Points to consider" : "Points à examiner"}</h3>
                <FocusList>
                  {activeService.focus.map((point) => (
                    <li key={point}>
                      <Check aria-hidden="true" size={17} />
                      <span>{point}</span>
                    </li>
                  ))}
                </FocusList>
              </FocusBlock>
              <Actions>
                <PrimaryLink to={activeService.path}>
                  {english ? "View service" : "Voir le service"}
                  <ArrowUpRight aria-hidden="true" size={17} />
                </PrimaryLink>
                <SecondaryLink to="/contact">
                  {english ? "Speak to the firm" : "Parler au cabinet"}
                  <MessageCircle aria-hidden="true" size={17} />
                </SecondaryLink>
              </Actions>
              <ServiceNav>
                <StepButton
                  type="button"
                  disabled={activeIndex === 0}
                  onClick={() => selectService(activeIndex - 1)}
                  aria-label={english ? "Previous service" : "Service précédent"}
                >
                  <ArrowLeft aria-hidden="true" size={16} />
                  {english ? "Previous" : "Précédent"}
                </StepButton>
                <span>
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(localizedServices.length).padStart(2, "0")}
                </span>
                <StepButton
                  type="button"
                  disabled={activeIndex === localizedServices.length - 1}
                  onClick={() => selectService(activeIndex + 1)}
                  aria-label={english ? "Next service" : "Service suivant"}
                >
                  {english ? "Next" : "Suivant"}
                  <ArrowRight aria-hidden="true" size={16} />
                </StepButton>
              </ServiceNav>
            </DetailContent>
          </ServicePanel>
        </ServiceSection>

        <Method>
          <header>
            <span className="aod-eyebrow">{english ? "How we work" : "Notre cadre de travail"}</span>
            <h2>{english ? "Support agreed with you" : "Un accompagnement défini avec vous"}</h2>
            <p>
              {english ? "The work to be carried out is determined by your request, the information in the matter and the scope agreed together." : "Les diligences sont établies en fonction de votre demande, des éléments du dossier et du périmètre convenu ensemble."}
            </p>
          </header>
          <MethodSteps>
            {localizedSteps.map((step, index) => (
              <MethodStep
                key={step.title}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.35,
                  delay: shouldReduceMotion ? 0 : index * 0.07,
                }}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </MethodStep>
            ))}
          </MethodSteps>
        </Method>
      </Page>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </>
  );
}
