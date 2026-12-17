import { motion, useReducedMotion } from "framer-motion";
import { Clock, HandCoins, Info, Scale } from "lucide-react";
import styled from "styled-components";
import { useLanguage } from "../../LanguageContext";

const Container = styled.section`
  position: relative;
  isolation: isolate;
  overflow: hidden;
  padding: clamp(4rem, 8vw, 6.5rem) 1.25rem;
  background:
    radial-gradient(
      circle at 84% 10%,
      rgba(52, 146, 208, 0.1),
      transparent 22rem
    ),
    linear-gradient(125deg, #102a43 0%, #0c2237 58%, #081a2b 100%);
  color: #fff;

  &::before {
    position: absolute;
    z-index: -1;
    right: -11rem;
    bottom: -16rem;
    width: 34rem;
    height: 34rem;
    border: 1px solid rgba(52, 146, 208, 0.2);
    border-radius: 50%;
    content: "";
  }

  &::after {
    position: absolute;
    z-index: -1;
    top: 28%;
    left: 0;
    width: 4.5rem;
    border-top: 1px dashed rgba(52, 146, 208, 0.6);
    content: "";
  }
`;

const Content = styled.div`
  width: min(100%, var(--aod-content-width));
  margin: 0 auto;
`;

const Header = styled.header`
  max-width: 52rem;
  margin: 0 auto 2.5rem;
  text-align: center;
`;

const Kicker = styled.p`
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  margin: 0 0 1rem;
  color: var(--aod-accent);
  font-size: 0.76rem;
  font-weight: 750;
  letter-spacing: 0.14em;
  line-height: 1.4;
  text-transform: uppercase;

  &::before {
    width: 1.75rem;
    height: 1px;
    background: var(--aod-accent);
    content: "";
  }
`;

const Title = styled.h2`
  margin: 0;
  color: #fff;
  font-family: var(--aod-display);
  font-size: clamp(2rem, 3.8vw, 3.25rem);
  font-weight: 600;
  letter-spacing: -0.035em;
  line-height: 1.1;
  text-wrap: balance;
`;

const Description = styled.p`
  max-width: 62ch;
  margin: 1rem auto 0;
  color: rgba(255, 255, 255, 0.76);
  font-size: clamp(1rem, 1.25vw, 1.1rem);
  line-height: 1.8;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.article`
  height: 100%;
  padding: clamp(1.15rem, 3vw, 1.6rem);
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: var(--aod-radius);
  background: rgba(255, 255, 255, 0.055);
  transition:
    border-color 180ms ease,
    background-color 180ms ease,
    transform 180ms ease;

  &:hover {
    transform: translateY(-2px);
    border-color: rgba(52, 146, 208, 0.55);
    background: rgba(255, 255, 255, 0.085);
  }
`;

const CardTitle = styled.h3`
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  margin: 0 0 0.65rem;
  color: #fff;
  font-family: var(--aod-body);
  font-size: 1rem;
  font-weight: 750;
  line-height: 1.5;

  svg {
    flex: 0 0 auto;
    margin-top: 0.15rem;
    color: var(--aod-accent);
  }
`;

const CardDescription = styled.p`
  margin: 0;
  padding-left: 2rem;
  color: rgba(255, 255, 255, 0.76);
  font-size: 0.92rem;
  line-height: 1.75;
`;

const feeOptions = [
  {
    title: "Au temps passé",
    titleEn: "Hourly rate",
    description:
      "Un taux horaire est convenu au début de la mission. Le montant final dépend du temps consacré au dossier.",
    descriptionEn: "An hourly rate is agreed at the outset of the engagement. The final amount depends on the time spent on the matter.",
    icon: Clock,
  },
  {
    title: "Au forfait",
    titleEn: "Fixed fee",
    description:
      "Pour une prestation définie, un montant global peut être fixé à l’avance. Toute intervention supplémentaire est discutée avec le client.",
    descriptionEn: "A fixed fee may be agreed for a defined service. Any additional work is discussed with the client.",
    icon: Scale,
  },
  {
    title: "Une part liée au résultat",
    titleEn: "A results-based element",
    description:
      "Elle peut compléter un honoraire de base si les règles applicables le permettent et si une convention préalable le prévoit.",
    descriptionEn: "This may supplement a base fee where permitted by applicable rules and provided for in a prior fee agreement.",
    icon: HandCoins,
  },
  {
    title: "Frais de procédure",
    titleEn: "Legal costs",
    description:
      "Les dépens et les frais liés à l’intervention d’autres professionnels peuvent s’ajouter aux honoraires.",
    descriptionEn: "Court costs and fees for other professionals may be additional to the legal fees.",
    icon: Info,
  },
];

export default function Horaire() {
  const reduceMotion = useReducedMotion();
  const { language } = useLanguage();
  const t = (fr, en) => (language === "en" ? en : fr);

  return (
    <Container aria-labelledby="fees-title">
      <Content>
        <Header>
          <Kicker>{t("Transparence des honoraires", "Transparent fees")}</Kicker>
          <Title id="fees-title">{t("Des honoraires définis avec vous", "Fees agreed with you")}</Title>
          <Description>
            {t("Le montant et le mode de rémunération sont discutés avec vous avant le début de la mission. Les frais liés à la procédure peuvent être distincts des honoraires.", "The amount and basis of remuneration are discussed with you before the engagement begins. Costs associated with proceedings may be separate from legal fees.")}
          </Description>
        </Header>

        <Grid>
          {feeOptions.map(({ title, titleEn, description, descriptionEn, icon: Icon }, index) => (
            <Card
              as={motion.article}
              key={title}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: reduceMotion ? 0 : 0.35,
                delay: reduceMotion ? 0 : index * 0.05,
              }}
            >
              <CardTitle>
                <Icon size={20} aria-hidden="true" />
                <span>{language === "en" ? titleEn : title}</span>
              </CardTitle>
              <CardDescription>{language === "en" ? descriptionEn : description}</CardDescription>
            </Card>
          ))}
        </Grid>
      </Content>
    </Container>
  );
}
