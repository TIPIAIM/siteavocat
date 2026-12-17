import styled from "styled-components";
import { ArrowUpRight, Compass, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "../../LanguageContext";

const Section = styled.section`
  padding: clamp(4.5rem, 8vw, 7rem) 1.5rem;
  background: #fff;
`;

const Layout = styled.div`
  width: min(100%, var(--aod-content-width));
  display: grid;
  grid-template-columns: minmax(0, 1.08fr) minmax(18rem, 0.82fr);
  align-items: stretch;
  gap: clamp(2rem, 6vw, 5.5rem);
  margin: 0 auto;

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
  }
`;

const Copy = styled.div`
  min-width: 0;
  align-self: center;

  h2 {
    max-width: 22ch;
    margin: 1rem 0 1.35rem;
    font-size: clamp(1.9rem, 3.1vw, 2.7rem);
  }

  p {
    margin: 0 0 1.1rem;
    color: var(--aod-muted);
    line-height: 1.85;
  }
`;

const MissionPanel = styled.aside`
  position: relative;
  display: flex;
  min-height: 100%;
  flex-direction: column;
  justify-content: center;
  overflow: hidden;
  padding: clamp(1.75rem, 4vw, 3rem);
  background:
    radial-gradient(
      circle at 100% 0,
      rgba(52, 146, 208, 0.14),
      transparent 16rem
    ),
    var(--aod-navy);
  color: #fff;

  &::after {
    position: absolute;
    right: -3.5rem;
    bottom: -5rem;
    width: 12rem;
    height: 12rem;
    border: 1px solid rgba(52, 146, 208, 0.32);
    border-radius: 50%;
    content: "";
    pointer-events: none;
  }

  @media (max-width: 760px) {
    min-height: 0;
  }
`;

const MissionIcon = styled.div`
  display: grid;
  width: 3rem;
  height: 3rem;
  place-items: center;
  margin-bottom: 1.3rem;
  border: 1px solid rgba(52, 146, 208, 0.55);
  border-radius: 50%;
  color: var(--aod-accent);
`;

const MissionEyebrow = styled.span`
  color: var(--aod-accent);
  font-size: 0.72rem;
  font-weight: 750;
  letter-spacing: 0.14em;
  text-transform: uppercase;
`;

const MissionTitle = styled.h3`
  max-width: 16ch;
  margin: 0.8rem 0 0.9rem;
  color: #fff;
  font-size: clamp(1.55rem, 2.6vw, 2rem);
`;

const MissionText = styled.p`
  max-width: 42ch;
  margin: 0;
  color: rgba(255, 255, 255, 0.78);
  line-height: 1.8;
`;

const PracticeLink = styled(Link)`
  display: inline-flex;
  width: fit-content;
  align-items: center;
  gap: 0.55rem;
  margin-top: 1.6rem;
  color: #fff;
  font-size: 0.9rem;
  font-weight: 700;
  text-decoration: none;

  &:hover {
    color: var(--aod-accent);
  }

  &:focus-visible {
    outline: 3px solid var(--aod-accent);
    outline-offset: 4px;
  }
`;

const Facts = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
  margin-top: 2rem;

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

const Fact = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;
  padding-top: 1rem;
  border-top: 1px solid var(--aod-border);

  svg {
    flex: 0 0 auto;
    color: #3492D0;
  }

  span {
    display: grid;
    color: var(--aod-muted);
    font-size: 0.8rem;
    line-height: 1.45;
  }

  strong {
    color: var(--aod-navy);
    font-size: 0.95rem;
  }
`;

export default function Aproposdeux() {
  const { language } = useLanguage();
  const t = (fr, en) => (language === "en" ? en : fr);
  return (
    <Section id="histoire" aria-labelledby="about-story-title">
      <Layout>
        <Copy>
          <span className="aod-eyebrow">{t("Notre histoire", "Our history")}</span>
          <h2 id="about-story-title" className="aod-section-title">
            {t("Un cabinet indépendant, attentif à vos enjeux.", "An independent firm, attentive to your needs.")}
          </h2>
          <p>
            {t("Fondé en juillet 2022 et dirigé par Maître Amadou Oury Diallo, AOD AVOCATS accompagne particuliers et entreprises en s’appuyant sur l’expérience de son fondateur comme conseiller juridique dans le secteur minier et comme collaborateur au sein de la SCPA Kabele Law Group.", "Founded in July 2022 and led by Maître Amadou Oury Diallo, AOD AVOCATS supports individuals and businesses, drawing on its founder’s experience as a legal adviser in the mining sector and as an associate at SCPA Kabele Law Group.")}
          </p>
          <p>
            {t("Le cabinet intervient en droit des affaires, droit du travail et de la sécurité sociale, droit minier et environnemental, droit fiscal et droit du sport. Chaque mission est abordée avec indépendance, écoute et recherche de solutions adaptées.", "The firm practises business law, labour and social security law, mining and environmental law, tax law and sports law. Every engagement is approached with independence, attentive listening and a search for solutions tailored to the matter.")}
          </p>
          <Facts aria-label={t("Repères sur le cabinet", "Facts about the firm")}>
            <Fact>
              <Compass size={20} aria-hidden="true" />
              <span>
                <strong>Depuis 2022</strong>
                {t("Un cabinet fondé à Conakry", "A firm founded in Conakry")}
              </span>
            </Fact>
            <Fact>
              <MapPin size={20} aria-hidden="true" />
              <span>
                <strong>Conakry</strong>
                {t("République de Guinée", "Republic of Guinea")}
              </span>
            </Fact>
          </Facts>
        </Copy>
        <MissionPanel aria-labelledby="about-mission-title">
          <MissionIcon>
            <Compass size={22} aria-hidden="true" />
          </MissionIcon>
          <MissionEyebrow>{t("Notre mission", "Our mission")}</MissionEyebrow>
          <MissionTitle id="about-mission-title">
            {t("Vous apporter un conseil clair, fiable et engagé.", "Providing clear, reliable and committed legal advice.")}
          </MissionTitle>
          <MissionText>
            {t("Fournir des conseils juridiques adaptés, avec un engagement constant envers l’excellence et la qualité de l’accompagnement.", "To provide tailored legal advice, with a constant commitment to excellence and high-quality support.")}
          </MissionText>
          <PracticeLink to="/savoir-faire">
            {t("Explorer nos savoir-faire", "Explore our expertise")}
            <ArrowUpRight size={17} aria-hidden="true" />
          </PracticeLink>
        </MissionPanel>
      </Layout>
    </Section>
  );
}
