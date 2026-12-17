import { lazy } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Scale } from "lucide-react";
import { Link } from "react-router-dom";
import styled from "styled-components";
import { images } from "../../assets/images";
import { ABOUT_PAGE_IMAGE_ALT } from "./aboutData";
import { useLanguage } from "../../LanguageContext";

const BardeNavigationPublic = lazy(() =>
  import("../Navigatpublic/BardeNavigationPublic")
);

const Hero = styled.section`
  position: relative;
  isolation: isolate;
  overflow: hidden;
  min-height: clamp(42rem, 78vh, 52rem);
  padding: 8.5rem 1.5rem 5rem;
  background:
    radial-gradient(
      circle at 84% 18%,
      rgba(52, 146, 208, 0.11),
      transparent 24rem
    ),
    linear-gradient(125deg, #102a43 0%, #0c2237 58%, #081a2b 100%);
  color: #fff;

  &::before {
    position: absolute;
    z-index: -1;
    right: -9rem;
    bottom: -17rem;
    width: 35rem;
    height: 35rem;
    border: 1px solid rgba(52, 146, 208, 0.18);
    border-radius: 50%;
    content: "";
  }

  @media (max-width: 760px) {
    min-height: 0;
    padding: 7.5rem 1.25rem 3.75rem;
  }
`;

const HeroLayout = styled.div`
  display: grid;
  width: min(100%, var(--aod-content-width));
  grid-template-columns: minmax(0, 1.08fr) minmax(18rem, 0.82fr);
  align-items: center;
  gap: clamp(2.5rem, 7vw, 6.5rem);
  margin: 0 auto;

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
    gap: 2.5rem;
  }
`;

const HeroContent = styled.div`
  min-width: 0;
`;

const Kicker = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.7rem;
  margin-bottom: 1.35rem;
  color: var(--aod-accent);
  font-size: 0.76rem;
  font-weight: 750;
  letter-spacing: 0.15em;
  line-height: 1.5;
  text-transform: uppercase;

  svg {
    flex: 0 0 auto;
  }
`;

const Title = styled.h1`
  max-width: 12ch;
  margin: 0;
  color: #fff;
  font-family: var(--aod-display);
  font-size: clamp(2.8rem, 5.8vw, 5rem);
  font-weight: 600;
  letter-spacing: -0.045em;
  line-height: 1.02;
  text-wrap: balance;

  em {
    color: var(--aod-accent);
    font-style: normal;
  }
`;

const Intro = styled.p`
  max-width: 55ch;
  margin: 1.4rem 0 0;
  color: rgba(255, 255, 255, 0.78);
  font-size: clamp(1rem, 1.35vw, 1.12rem);
  line-height: 1.85;
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.8rem 1.25rem;
  margin-top: 1.9rem;
`;

const PrimaryAction = styled.a`
  display: inline-flex;
  min-height: 3.2rem;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  padding: 0.8rem 1.15rem;
  border: 1px solid var(--aod-accent);
  border-radius: var(--aod-radius);
  background: var(--aod-accent);
  color: var(--aod-navy);
  font-size: 0.92rem;
  font-weight: 750;
  text-decoration: none;
  transition:
    transform 180ms ease,
    background-color 180ms ease;

  &:hover {
    transform: translateY(-2px);
    background: #3492D0;
  }

  &:focus-visible {
    outline: 3px solid #fff;
    outline-offset: 3px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

const SecondaryAction = styled(Link)`
  display: inline-flex;
  min-height: 3rem;
  align-items: center;
  gap: 0.55rem;
  color: #fff;
  font-size: 0.92rem;
  font-weight: 700;
  text-decoration: none;

  &:hover {
    color: var(--aod-accent);
  }

  &:focus-visible {
    outline: 3px solid var(--aod-accent);
    outline-offset: 3px;
  }
`;

const Meta = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.7rem 1.1rem;
  margin-top: 1.75rem;
  color: rgba(255, 255, 255, 0.72);
  font-size: 0.82rem;
  font-weight: 650;

  span {
    display: inline-flex;
    align-items: center;
    gap: 0.55rem;
  }

  span::before {
    width: 1.25rem;
    height: 1px;
    background: var(--aod-accent);
    content: "";
  }
`;

const PortraitFrame = styled.figure`
  border-radius: var(--aod-radius);
  position: relative;
  width: min(100%, 29rem);
  aspect-ratio: 0.82;
  justify-self: end;
  margin: 0;
  padding: 0.65rem;
  border: 1px solid rgba(255, 255, 255, 0.25);
  background: rgba(255, 255, 255, 0.06);

  &::before {
    position: absolute;
    z-index: -1;
    inset: 1.2rem -1.2rem -1.2rem 1.2rem;
    border: 1px solid rgba(52, 146, 208, 0.55);
    content: "";
  }

  @media (max-width: 760px) {
    width: min(100%, 31rem);
    aspect-ratio: 1.05;
    justify-self: center;
    padding: 0.45rem;

    &::before {
      inset: 0.75rem -0.45rem -0.65rem 0.45rem;
    }
  }
`;

const Portrait = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 28%;
`;

const PortraitCaption = styled.figcaption`
  position: absolute;
  right: 0.65rem;
  bottom: 0.65rem;
  left: 0.65rem;
  display: grid;
  gap: 0.15rem;
  padding: 1rem 1.15rem;
  background: linear-gradient(
    90deg,
    rgba(8, 26, 43, 0.96),
    rgba(8, 26, 43, 0.74)
  );
  color: #fff;

  small {
    color: var(--aod-accent);
    font-size: 0.67rem;
    font-weight: 750;
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }

  strong {
    font-family: var(--aod-display);
    font-size: 1.15rem;
    font-weight: 600;
  }
`;

export default function Hederdesutre() {
  const reduceMotion = useReducedMotion();
  const { language } = useLanguage();
  const t = (fr, en) => (language === "en" ? en : fr);

  return (
    <Hero>
      <BardeNavigationPublic />
      <HeroLayout>
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={reduceMotion ? false : { opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.55 }}
        >
          <HeroContent>
            <Kicker>
              <Scale size={16} aria-hidden="true" />
              {t("Cabinet d’avocats · Conakry", "Law firm · Conakry")}
            </Kicker>
            <Title>
              {t("La rigueur du droit.", "Rigour in the law.")}
              <br />
              <em>{t("La justesse du conseil.", "Soundness in our advice.")}</em>
            </Title>
            <Intro>
              {t("Depuis Conakry, AOD AVOCATS accompagne particuliers et entreprises avec écoute, exigence et une attention constante portée à leurs intérêts.", "From Conakry, AOD AVOCATS supports individuals and businesses with attentive listening, diligence and a constant focus on their interests.")}
            </Intro>
            <Actions>
              <PrimaryAction href="#histoire">
                {t("Découvrir notre approche", "Discover our approach")}
                <ArrowDown size={17} aria-hidden="true" />
              </PrimaryAction>
              <SecondaryAction to="/equipe-cabinet">
                {t("Rencontrer l’équipe", "Meet the team")}
                <ArrowUpRight size={17} aria-hidden="true" />
              </SecondaryAction>
            </Actions>
            <Meta>
              <span>{t("Fondé en 2022", "Founded in 2022")}</span>
              <span>{t("Conakry, République de Guinée", "Conakry, Republic of Guinea")}</span>
            </Meta>
          </HeroContent>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: 18 }}
          animate={reduceMotion ? false : { opacity: 1, x: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.6, delay: 0.08 }}
        >
          <PortraitFrame>
            <Portrait
              src={images.maitre13}
              alt={language === "en" ? "Maître Amadou Oury Diallo, founder of AOD AVOCATS" : ABOUT_PAGE_IMAGE_ALT}
              width="720"
              height="880"
            />
            <PortraitCaption>
              <small>{t("Fondateur · AOD AVOCATS", "Founder · AOD AVOCATS")}</small>
              <strong>Maître Amadou Oury Diallo</strong>
            </PortraitCaption>
          </PortraitFrame>
        </motion.div>
      </HeroLayout>
    </Hero>
  );
}
