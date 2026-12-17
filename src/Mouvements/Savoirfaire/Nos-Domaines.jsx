import { lazy } from "react";
import { motion, useReducedMotion } from "framer-motion";
import styled from "styled-components";
import ExpertiseReader from "./ExpertiseReader";
import { useLanguage } from "../../LanguageContext";

const BardeNavigationpublic = lazy(() =>
  import("../Navigatpublic/BardeNavigationPublic")
);
const Footer = lazy(() => import("../Accueil/Footerr"));

const Page = styled.main`
  position: relative;
  isolation: isolate;
  overflow: clip;
  min-height: 100vh;
  padding: 0 max(1.25rem, calc((100% - 76rem) / 2)) 5rem;
  background:
    radial-gradient(
      circle at 94% 58%,
      rgba(52, 146, 208, 0.09),
      transparent 25rem
    ),
    var(--aod-surface);

  &::before {
    position: absolute;
    z-index: -1;
    top: 48rem;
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
  min-height: 27rem;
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
    margin-bottom: 0.55rem;
    color: #fff;
    font-family: var(--aod-display);
    font-size: 1.08rem;
  }

  span {
    display: block;
    color: rgba(255, 255, 255, 0.72);
    font-size: 0.9rem;
    line-height: 1.7;
  }
`;

export default function Nosexpertise() {
  const { language } = useLanguage();
  const english = language === "en";
  const shouldReduceMotion = useReducedMotion();

  return (
    <>
      <BardeNavigationpublic />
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
            <span className="aod-eyebrow">{english ? "Areas of practice" : "Domaines d’intervention"}</span>
            <h1>{english ? "Guidance to help you plan your next steps" : "Des repères pour mieux orienter vos démarches"}</h1>
            <p>
              {english ? "Explore the firm’s areas of practice, from business law to family law, and review key topics before opening the detailed pages." : <>Du droit des affaires au droit de la famille, parcourez les
              domaines du cabinet et consultez les principaux sujets avant
              d’accéder aux fiches détaillées.</>}
            </p>
          </div>
          <HeroNote>
            <strong>{english ? "Start with your area" : "Commencez par votre domaine"}</strong>
            <span>
              {english ? "Choose a topic to explore the key points, then visit the detailed page or contact the firm." : "Choisissez un sujet pour parcourir ses repères, puis consultez la page détaillée ou contactez le cabinet."}
            </span>
          </HeroNote>
        </Hero>
        <ExpertiseReader />
      </Page>
      <Footer />
    </>
  );
}
