import styled from "styled-components";
import { motion, useReducedMotion } from "framer-motion";
import {
  BookOpenCheck,
  Compass,
  Handshake,
  HeartHandshake,
  LockKeyhole,
  Scale,
} from "lucide-react";
import { useLanguage } from "../../LanguageContext";

const Container = styled.section`
  padding: clamp(4.5rem, 8vw, 7rem) 1.5rem;
  background:
    radial-gradient(
      circle at 100% 0,
      rgba(52, 146, 208, 0.1),
      transparent 24rem
    ),
    var(--aod-surface);
`;

const Heading = styled.div`
  display: grid;
  width: min(100%, var(--aod-content-width));
  grid-template-columns: minmax(0, 1fr) minmax(16rem, 0.7fr);
  align-items: end;
  gap: 2rem 4rem;
  margin: 0 auto 2.75rem;

  h2 {
    max-width: 18ch;
    margin: 0.9rem 0 0;
  }

  p {
    margin: 0;
    color: var(--aod-muted);
    font-size: 1rem;
    line-height: 1.8;
  }

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
`;

const Grid = styled.div`
  width: min(100%, var(--aod-content-width));
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
  margin: 0 auto;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 580px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled(motion.article)`
  min-height: 15rem;
  padding: 1.6rem;
  border: 1px solid rgba(16, 42, 67, 0.1);
  border-radius: var(--aod-radius);
  background: #fff;
  box-shadow: 0 0.6rem 1.75rem rgba(16, 42, 67, 0.035);
  transition:
    transform 180ms ease,
    border-color 180ms ease,
    box-shadow 180ms ease;

  &:hover {
    transform: translateY(-4px);
    border-color: rgba(146, 116, 29, 0.42);
    box-shadow: 0 1rem 2.2rem rgba(16, 42, 67, 0.09);
  }

  h3 {
    margin: 1.15rem 0 0.6rem;
    color: var(--aod-navy);
    font-size: 1.3rem;
  }

  p {
    margin: 0;
    color: var(--aod-muted);
    font-size: 0.92rem;
    line-height: 1.75;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;

    &:hover {
      transform: none;
    }
  }
`;

const CardTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const ValueIcon = styled.div`
  display: grid;
  width: 2.8rem;
  height: 2.8rem;
  place-items: center;
  border: 1px solid rgba(146, 116, 29, 0.35);
  border-radius: 50%;
  background: rgba(52, 146, 208, 0.12);
  color: #3492D0;
`;

const ValueNumber = styled.span`
  color: rgba(16, 42, 67, 0.38);
  font-family: var(--aod-display);
  font-size: 1.1rem;
  font-weight: 700;
`;

const values = [
  {
    title: "Loyauté et franchise",
    titleEn: "Loyalty and candour",
    icon: Handshake,
    description:
      "Nous travaillons avec transparence pour proposer à nos clients des solutions adaptées à leurs besoins et à leur situation.",
    descriptionEn: "We work transparently to offer our clients solutions suited to their needs and circumstances.",
  },
  {
    title: "Conseil indépendant",
    titleEn: "Independent advice",
    icon: Compass,
    description:
      "Nous apportons une valeur ajoutée à chaque dossier en conseillant nos clients avec indépendance, objectivité et rigueur.",
    descriptionEn: "We add value to every matter by advising our clients independently, objectively and diligently.",
  },
  {
    title: "Éthique et intégrité",
    titleEn: "Ethics and integrity",
    icon: Scale,
    description:
      "Notre pratique s’inscrit dans le respect des règles déontologiques et des lois applicables.",
    descriptionEn: "Our practice is guided by professional conduct rules and applicable law.",
  },
  {
    title: "Exigence professionnelle",
    titleEn: "Professional excellence",
    icon: BookOpenCheck,
    description:
      "Nous entretenons et développons nos compétences afin d’accompagner nos clients avec sérieux et professionnalisme.",
    descriptionEn: "We maintain and develop our expertise to support our clients with care and professionalism.",
  },
  {
    title: "Accompagnement personnalisé",
    titleEn: "Personalised support",
    icon: HeartHandshake,
    description:
      "Nous privilégions une approche adaptée aux préoccupations et aux objectifs propres à chaque client.",
    descriptionEn: "We favour an approach tailored to each client’s particular concerns and objectives.",
  },
  {
    title: "Confidentialité",
    titleEn: "Confidentiality",
    icon: LockKeyhole,
    description:
      "Nous accordons une attention particulière à la discrétion et au respect du secret professionnel dans le traitement des dossiers.",
    descriptionEn: "We take particular care to maintain discretion and professional secrecy when handling matters.",
  },
];

export default function Aproposzeo() {
  const reduceMotion = useReducedMotion();
  const { language } = useLanguage();
  const t = (fr, en) => (language === "en" ? en : fr);

  return (
    <Container id="engagements" aria-labelledby="about-values-title">
      <Heading>
        <div>
          <span className="aod-eyebrow">{t("Nos engagements", "Our commitments")}</span>
          <h2 id="about-values-title" className="aod-section-title">
            {t("Les principes qui guident chaque dossier.", "The principles guiding every matter.")}
          </h2>
        </div>
        <p>
          {t("Ils structurent notre manière d’écouter, de conseiller et d’agir, avec dignité, indépendance et probité.", "They shape how we listen, advise and act, with dignity, independence and integrity.")}
        </p>
      </Heading>
      <Grid>
        {values.map(({ title, titleEn, description, descriptionEn, icon: Icon }, index) => (
          <Card
            key={title}
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: reduceMotion ? 0 : 0.35,
              delay: reduceMotion ? 0 : (index % 3) * 0.06,
            }}
          >
            <CardTop>
              <ValueIcon>
                <Icon size={20} aria-hidden="true" />
              </ValueIcon>
              <ValueNumber>{String(index + 1).padStart(2, "0")}</ValueNumber>
            </CardTop>
            <h3>{language === "en" ? titleEn : title}</h3>
            <p>{language === "en" ? descriptionEn : description}</p>
          </Card>
        ))}
      </Grid>
    </Container>
  );
}
