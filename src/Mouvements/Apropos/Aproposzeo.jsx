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

const Container = styled.section`
  padding: clamp(4.5rem, 8vw, 7rem) 1.5rem;
  background:
    radial-gradient(
      circle at 100% 0,
      rgba(242, 201, 76, 0.1),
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
  border-radius: 0.4rem;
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
  background: rgba(242, 201, 76, 0.12);
  color: #80651a;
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
    icon: Handshake,
    description:
      "Nous travaillons avec transparence pour proposer à nos clients des solutions adaptées à leurs besoins et à leur situation.",
  },
  {
    title: "Conseil indépendant",
    icon: Compass,
    description:
      "Nous apportons une valeur ajoutée à chaque dossier en conseillant nos clients avec indépendance, objectivité et rigueur.",
  },
  {
    title: "Éthique et intégrité",
    icon: Scale,
    description:
      "Notre pratique s’inscrit dans le respect des règles déontologiques et des lois applicables.",
  },
  {
    title: "Exigence professionnelle",
    icon: BookOpenCheck,
    description:
      "Nous entretenons et développons nos compétences afin d’accompagner nos clients avec sérieux et professionnalisme.",
  },
  {
    title: "Accompagnement personnalisé",
    icon: HeartHandshake,
    description:
      "Nous privilégions une approche adaptée aux préoccupations et aux objectifs propres à chaque client.",
  },
  {
    title: "Confidentialité",
    icon: LockKeyhole,
    description:
      "Nous accordons une attention particulière à la discrétion et au respect du secret professionnel dans le traitement des dossiers.",
  },
];

export default function Aproposzeo() {
  const reduceMotion = useReducedMotion();

  return (
    <Container id="engagements" aria-labelledby="about-values-title">
      <Heading>
        <div>
          <span className="aod-eyebrow">Nos engagements</span>
          <h2 id="about-values-title" className="aod-section-title">
            Les principes qui guident chaque dossier.
          </h2>
        </div>
        <p>
          Ils structurent notre manière d’écouter, de conseiller et d’agir,
          avec dignité, indépendance et probité.
        </p>
      </Heading>
      <Grid>
        {values.map(({ title, description, icon: Icon }, index) => (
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
            <h3>{title}</h3>
            <p>{description}</p>
          </Card>
        ))}
      </Grid>
    </Container>
  );
}
