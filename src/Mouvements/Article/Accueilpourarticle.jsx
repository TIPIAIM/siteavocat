import styled from "styled-components";
import { Link } from "react-router-dom";
import { images } from "../../assets/images";
import { useLanguage } from "../../LanguageContext";

const Hero = styled.section`
  display: grid;
  min-height: clamp(24rem, 58vh, 40rem);
  place-items: center;
  padding: 7rem 1.25rem 4rem;
  background:
    linear-gradient(90deg, rgba(16, 42, 67, 0.94), rgba(16, 42, 67, 0.58)),
    url(${images.jurid1}) center 45% / cover;
  text-align: center;
`;

const Content = styled.div`
  width: min(100%, 54rem);

  h1 {
    margin: 1.25rem 0 1rem;
    color: #fff;
    font-size: clamp(2.5rem, 6vw, 4.5rem);
  }

  p {
    max-width: 62ch;
    margin: 0 auto 2rem;
    color: rgba(255, 255, 255, 0.86);
    font-size: clamp(1rem, 1.5vw, 1.15rem);
    line-height: 1.8;
  }
`;

const ContactLink = styled(Link)`
  display: inline-flex;
  min-height: 3rem;
  align-items: center;
  justify-content: center;
  padding: 0.8rem 1.25rem;
  border: 1px solid rgba(52, 146, 208, 0.7);
  border-radius: var(--aod-radius);
  background: rgba(52, 146, 208, 0.12);
  color: #fff;
  font-weight: 700;
  text-decoration: none;
  transition: background-color 160ms ease, transform 160ms ease;

  &:hover {
    transform: translateY(-2px);
    background: rgba(52, 146, 208, 0.22);
  }
`;

export default function Accueilpourarticle() {
  const { language } = useLanguage();
  return (
    <Hero>
      <Content>
        <span className="aod-eyebrow" style={{ color: "var(--aod-accent)" }}>
          {language === "en" ? "Legal resources" : "Ressources juridiques"}
        </span>
        <h1>{language === "en" ? "Understanding your legal issues" : "Comprendre vos enjeux juridiques"}</h1>
        <p>
          {language === "en"
            ? "Guidance to help you better understand the areas of law in which the firm advises its clients."
            : "Des repères pour mieux appréhender les domaines du droit dans lesquels le cabinet accompagne ses clients."}
        </p>
        <ContactLink to="/contact">
          {language === "en" ? "Speak to the firm" : "Échanger avec le cabinet"}
        </ContactLink>
      </Content>
    </Hero>
  );
}
