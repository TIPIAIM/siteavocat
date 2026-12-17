// src/pages/Contact/Headercontact.jsx
import { useEffect, useMemo, useState, useCallback } from "react";
import styled from "styled-components";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { MapPin, Mail, Phone, ArrowDown, Compass } from "lucide-react";
import { images } from "../../assets/images";
import { BUSINESS_INFO } from "../../seoConfig";
import { useLanguage } from "../../LanguageContext";

export default function Headercontact() {
  const reduceMotion = useReducedMotion();
  const { t } = useLanguage();

  const slides = useMemo(
    () => [

       images.envir,
      images.travaiil,
      images.jurid1,
      images.conf,
   
    ],
    []
  );

  const messages = useMemo(
    () => [
      t("Une question juridique ? Parlons-en.", "A legal question? Let us talk."),
      t("Besoin d’un conseil clair et rapide ?", "Need clear, prompt advice?"),
      t("Confidentialité, rigueur, accompagnement.", "Confidentiality, rigour and support."),
      t("Nous vous répondons dans les meilleurs délais.", "We will respond as soon as possible."),
    ],
    [t]
  );

  const [idx, setIdx] = useState(0);
  const [msgIdx, setMsgIdx] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    const t = setInterval(() => setIdx((p) => (p + 1) % slides.length), 5200);
    return () => clearInterval(t);
  }, [slides.length, reduceMotion]);

  useEffect(() => {
    const t = setInterval(() => setMsgIdx((p) => (p + 1) % messages.length), 3200);
    return () => clearInterval(t);
  }, [messages.length]);

  const scrollToId = useCallback((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  return (
    <Hero>
      <Shell>
        <HeroGrid>
          <HeroCopy>
            <TopPill
              as={motion.div}
              initial={reduceMotion ? false : { opacity: 0, y: -10 }}
              animate={reduceMotion ? false : { opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Compass size={16} />
              <span>{t("Contact & prise de rendez-vous", "Contact & appointments")}</span>
            </TopPill>

            <Title
              as={motion.h1}
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={reduceMotion ? false : { opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05 }}
            >
              {t("Contact", "Contact")}<Gradient>{t("ez-nous", " us")}</Gradient>
              <Dot aria-hidden="true" />
            </Title>

            <Sub
              as={motion.p}
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={reduceMotion ? false : { opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
            >
              {t("Nous privilégions une réponse claire, structurée et confidentielle. Décrivez brièvement votre besoin : nous vous orientons vers la meilleure démarche.", "We aim to provide a clear, structured and confidential response. Briefly describe your needs and we will guide you towards the most appropriate course of action.")}
            </Sub>

            <RotatingLine
              as={motion.div}
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={reduceMotion ? false : { opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.18 }}
            >
              <AccentBar aria-hidden="true" />
              <AnimatePresence mode="wait">
                <Line
                  key={msgIdx}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: reduceMotion ? 0.01 : 0.35 }}
                >
                  {messages[msgIdx]}
                </Line>
              </AnimatePresence>
            </RotatingLine>

            <Actions
              as={motion.div}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={reduceMotion ? false : { opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22 }}
            >
              <PrimaryBtn type="button" onClick={() => scrollToId("contact-form")}>
                {t("Aller au formulaire", "Go to the form")}
                <ArrowDown size={18} />
              </PrimaryBtn>

              <GhostBtn type="button" onClick={() => scrollToId("contact-map")}>
                {t("Voir la localisation", "View location")}
                <MapPin size={18} />
              </GhostBtn>
            </Actions>

            <MiniInfo
              as={motion.div}
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={reduceMotion ? false : { opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28 }}
            >
              <InfoChip as="a" href="mailto:contact@aod-avocats.com" title={t("Envoyer un email", "Send an email")}>
                <Mail size={16} />
                <span>contact@aod-avocats.com</span>
              </InfoChip>

              <InfoChip as="a" href={BUSINESS_INFO.phoneHref} title={t("Appeler le cabinet", "Call the firm")}>
                <Phone size={16} />
                <span>{BUSINESS_INFO.phone}</span>
              </InfoChip>

              <InfoChip as="button" type="button" onClick={() => scrollToId("contact-map")} title={t("Voir l’adresse", "View the address")}>
                <MapPin size={16} />
                <span>{BUSINESS_INFO.name} — {t("Conakry", "Conakry")}</span>
              </InfoChip>
            </MiniInfo>
          </HeroCopy>

          <HeroFigure>
            <AnimatePresence mode="wait">
              <HeroImage
                key={idx}
                src={slides[idx]}
                alt={t("Le cabinet AOD AVOCATS à Conakry", "AOD AVOCATS in Conakry")}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduceMotion ? 0.01 : 0.8, ease: "easeOut" }}
              />
            </AnimatePresence>
            <HeroImageOverlay aria-hidden="true" />
            <HeroImageCaption>
              <HeroImageIcon>
                <Compass size={20} />
              </HeroImageIcon>
              <span>
                <small>AOD AVOCATS SCPA · CONAKRY</small>
                <strong>{t("Un premier échange en toute confidentialité", "A confidential first conversation")}</strong>
              </span>
            </HeroImageCaption>
            <HeroFigureAccent aria-hidden="true" />
          </HeroFigure>
        </HeroGrid>
      </Shell>
    </Hero>
  );
}

/* =========================
   STYLES
========================= */

const Hero = styled.section`
  background: var(--aod-surface);
  margin-bottom: clamp(3.75rem, 8vw, 6.5rem);
`;

const Shell = styled.div`
  width: min(var(--aod-content-width), calc(100% - 3rem));
  margin: 0 auto;
  padding: clamp(7rem, 12vh, 8rem) 0 0;
`;

const HeroGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.08fr) minmax(18rem, 0.92fr);
  align-items: center;
  gap: clamp(2.5rem, 7vw, 6rem);

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const HeroCopy = styled.div`
  min-width: 0;
`;

const TopPill = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.7rem;
  margin-bottom: 1.3rem;
  color: #3492D0;
  font-size: 0.76rem;
  font-weight: 800;
  letter-spacing: 0.11em;
  line-height: 1.45;
  text-transform: uppercase;

  svg {
    flex: 0 0 auto;
    color: var(--aod-accent);
  }
`;

const Title = styled(motion.h1)`
  max-width: 15ch;
  margin: 0;
  color: var(--aod-navy);
  font-family: var(--aod-display);
  font-size: clamp(2.65rem, 5.2vw, 4.65rem);
  font-weight: 650;
  letter-spacing: -0.045em;
  line-height: 1.03;
  text-wrap: balance;
`;

const Gradient = styled.span`
  color: #3492D0;
`;

const Dot = styled.span`
  display: inline-block;
  width: 0.55rem;
  height: 0.55rem;
  margin-left: 0.5rem;
  border-radius: 50%;
  background: var(--aod-accent);
  vertical-align: 0.15em;
`;

const Sub = styled(motion.p)`
  max-width: 56ch;
  margin: 1.35rem 0 0;
  color: var(--aod-muted);
  font-size: clamp(1rem, 1.45vw, 1.1rem);
  line-height: 1.85;
`;

const RotatingLine = styled(motion.div)`
  display: flex;
  align-items: center;
  gap: 0.65rem;
  margin-top: 1.5rem;
  color: var(--aod-muted);
  font-size: 0.84rem;
  font-weight: 650;
`;

const AccentBar = styled.span`
  width: 1.8rem;
  height: 2px;
  flex: 0 0 auto;
  background: var(--aod-accent);
`;

const Line = styled(motion.div)`
  line-height: 1.5;
`;

const Actions = styled(motion.div)`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.85rem 1.25rem;
  margin-top: 1.75rem;
`;

const PrimaryBtn = styled.button`
  display: inline-flex;
  min-height: 3.2rem;
  align-items: center;
  justify-content: center;
  gap: 0.65rem;
  padding: 0.8rem 1.1rem;
  border: 1px solid var(--aod-navy);
  border-radius: var(--aod-radius);
  background: var(--aod-navy);
  color: #fff;
  cursor: pointer;
  font-size: 0.92rem;
  font-weight: 750;
  transition:
    background-color 180ms ease,
    color 180ms ease,
    transform 180ms ease;

  &:hover {
    transform: translateY(-2px);
    border-color: var(--aod-accent);
    background: var(--aod-accent);
    color: var(--aod-navy);
  }

  &:focus-visible {
    outline: 3px solid var(--aod-accent);
    outline-offset: 3px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

const GhostBtn = styled.button`
  border-radius: var(--aod-radius);
  display: inline-flex;
  min-height: 3rem;
  align-items: center;
  gap: 0.5rem;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--aod-navy);
  cursor: pointer;
  font-size: 0.92rem;
  font-weight: 750;

  &:hover {
    color: #3492D0;
  }

  &:focus-visible {
    outline: 3px solid var(--aod-accent);
    outline-offset: 3px;
  }
`;

const MiniInfo = styled(motion.div)`
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-start;
  gap: 0.5rem 1.1rem;
  margin-top: 1.5rem;
`;

const InfoChip = styled.div`
  display: inline-flex;
  min-height: 2rem;
  align-items: center;
  gap: 0.5rem;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--aod-muted);
  cursor: pointer;
  font-size: 0.78rem;
  text-decoration: none;
  transition: color 160ms ease;

  svg {
    flex: 0 0 auto;
    color: #3492D0;
  }

  &:hover {
    color: var(--aod-navy);
  }

  &:focus-visible {
    outline: 3px solid var(--aod-accent);
    outline-offset: 3px;
  }
`;

const HeroFigure = styled.figure`
  position: relative;
  width: 100%;
  max-width: 30rem;
  aspect-ratio: 0.92;
  justify-self: end;
  margin: 0;
  isolation: isolate;

  @media (max-width: 760px) {
    width: min(100%, 34rem);
    max-width: none;
    aspect-ratio: 1.25;
    justify-self: center;
  }
`;

const HeroImage = styled(motion.img)`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  background: var(--aod-surface-alt);
`;

const HeroImageOverlay = styled.div`
  position: absolute;
  inset: 40% 0 0;
  background: linear-gradient(180deg, transparent, rgba(16, 42, 67, 0.5));
`;

const HeroImageCaption = styled.figcaption`
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  display: flex;
  min-height: 5rem;
  align-items: center;
  gap: 0.8rem;
  padding: 0.8rem 1rem;
  background: linear-gradient(
    90deg,
    rgba(16, 42, 67, 0.96),
    rgba(16, 42, 67, 0.72)
  );
  color: #fff;

  span {
    display: grid;
    gap: 0.15rem;
  }

  small {
    color: var(--aod-accent);
    font-size: 0.68rem;
    font-weight: 800;
    letter-spacing: 0.12em;
  }

  strong {
    font-family: var(--aod-display);
    font-size: 1.08rem;
    font-weight: 600;
  }
`;

const HeroImageIcon = styled.span`
  display: grid;
  width: 2.8rem;
  height: 2.8rem;
  flex: 0 0 auto;
  place-items: center;
  border: 1px solid rgba(52, 146, 208, 0.55);
  border-radius: 50%;
  color: var(--aod-accent);
`;

const HeroFigureAccent = styled.div`
  position: absolute;
  z-index: -1;
  inset: 1rem -1rem -1rem 1rem;
  border: 1px solid rgba(16, 42, 67, 0.2);
  pointer-events: none;

  @media (max-width: 760px) {
    inset: 0.65rem -0.45rem -0.55rem 0.45rem;
  }
`;
