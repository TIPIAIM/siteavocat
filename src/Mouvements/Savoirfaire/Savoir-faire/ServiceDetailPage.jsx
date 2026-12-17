import { lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import PropTypes from "prop-types";
import styled from "styled-components";
import SEO from "../Seoglobale";
import {
  ExpertiseBackButton,
  ExpertiseBackground,
  ExpertiseContent,
  ExpertiseDivider,
  ExpertiseFallback,
  ExpertiseFallbackImage,
  ExpertiseOverlay,
  ExpertiseParagraph,
  ExpertiseTitle,
} from "../ExpertiseLayout";
import { images } from "../../../assets/images";
import {
  corePracticeFeatures,
  corePracticeFeaturesEnglish,
} from "./serviceDetailContent";
import { useLanguage } from "../../../LanguageContext";

const BardeNavigationpublic = lazy(() =>
  import("../../Navigatpublic/BardeNavigationPublic")
);
const Footer = lazy(() => import("../../Accueil/Footerr"));

const Introduction = styled(ExpertiseParagraph)`
  margin-bottom: 2rem;
  font-size: clamp(1.05rem, 1.4vw, 1.2rem);
`;

const FeatureGrid = styled.div`
  display: grid;
  width: 100%;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 19rem), 1fr));
  gap: 1.25rem;
  align-items: stretch;
`;

const FeatureCard = styled.section`
  overflow: hidden;
  border: 1px solid rgba(52, 146, 208, 0.28);
  border-radius: var(--aod-radius);
  background: rgba(255, 255, 255, 0.96);
  box-shadow: 0 1rem 2.5rem rgba(0, 0, 0, 0.18);
  color: #25384b;
`;

const FeatureImage = styled.img`
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
`;

const FeatureContent = styled.div`
  padding: 1.25rem;

  h2 {
    margin: 0 0 0.75rem;
    color: var(--aod-navy);
    font-size: 1.2rem;
    line-height: 1.35;
  }

  p,
  li {
    color: #33475b;
    font-size: 0.98rem;
    line-height: 1.7;
  }

  p {
    margin: 0;
  }

  ul {
    margin: 0.75rem 0 0;
    padding-left: 1.25rem;
  }

  li + li {
    margin-top: 0.4rem;
  }
`;

const ContactLink = styled(Link)`
  display: inline-flex;
  min-height: 2.9rem;
  align-items: center;
  justify-content: center;
  margin-top: 2rem;
  padding: 0.75rem 1.15rem;
  border: 1px solid var(--aod-accent);
  border-radius: var(--aod-radius);
  background: var(--aod-navy);
  color: #fff;
  font-weight: 700;
  text-decoration: none;
  transition: background-color 160ms ease, color 160ms ease;

  &:hover {
    background: var(--aod-accent);
    color: var(--aod-navy);
  }
`;

export default function ServiceDetailPage({
  title,
  description,
  keywords,
  url,
  introduction,
  features = corePracticeFeatures,
}) {
  const { language } = useLanguage();
  const english = language === "en";
  const displayedFeatures = english && features === corePracticeFeatures
    ? corePracticeFeaturesEnglish
    : features;
  return (
    <>
      <SEO
        title={`${english ? title.en || title : title} — AOD Avocats`}
        description={english ? description.en || description : description}
        keywords={english ? keywords.en || keywords : keywords}
        url={url}
        image="https://www.aod-avocats.com/img/logoAODnoir.avif"
      />
      <ExpertiseBackground $image={images.logoAODnoir}>
        <ExpertiseOverlay />
        <Suspense fallback={null}>
          <BardeNavigationpublic />
        </Suspense>
        <ExpertiseContent as="main">
          <ExpertiseBackButton
            to="/nosexpertises"
            aria-label={english ? "Back to areas of expertise" : "Retour aux expertises"}
          >
            <FaArrowLeft aria-hidden="true" size={18} />
          </ExpertiseBackButton>
          <ExpertiseTitle>{title}</ExpertiseTitle>
          <ExpertiseDivider />
          <Introduction>{english ? introduction.en || introduction : introduction}</Introduction>
          <FeatureGrid>
            {displayedFeatures.map((feature) => (
              <FeatureCard key={feature.title}>
                <FeatureImage
                  src={feature.image}
                  alt={feature.alt}
                  loading="lazy"
                  decoding="async"
                />
                <FeatureContent>
                  <h2>{feature.title}</h2>
                  <p>{feature.description}</p>
                  {feature.items && (
                    <ul>
                      {feature.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                </FeatureContent>
              </FeatureCard>
            ))}
          </FeatureGrid>
          <ContactLink to="/contact">{english ? "Speak to a solicitor" : "Parler à un avocat"}</ContactLink>
        </ExpertiseContent>
      </ExpertiseBackground>
      <Suspense
        fallback={
          <ExpertiseFallback role="status">
            <ExpertiseFallbackImage src={images.tiptamcode} alt="" />
            <span>{english ? "Loading…" : "Chargement…"}</span>
          </ExpertiseFallback>
        }
      >
        <Footer />
      </Suspense>
    </>
  );
}

ServiceDetailPage.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  keywords: PropTypes.string.isRequired,
  url: PropTypes.string.isRequired,
  introduction: PropTypes.string.isRequired,
  features: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.string.isRequired,
      description: PropTypes.string.isRequired,
      image: PropTypes.string.isRequired,
      alt: PropTypes.string.isRequired,
      items: PropTypes.arrayOf(PropTypes.string),
    })
  ),
};
