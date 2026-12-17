import { lazy, Suspense, useEffect, useState } from "react";
import styled from "styled-components";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { FaFacebookF, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import PropTypes from "prop-types";
import SEO from "../Savoirfaire/Seoglobale";
import { createSocialImageUrl } from "./articleShareMetadata";
import { useLanguage } from "../../LanguageContext";

const Navigation = lazy(() =>
  import("../Navigatpublic/BardeNavigationPublic")
);
const Footer = lazy(() => import("../Accueil/Footerr"));

const Page = styled.div`
  min-height: 100vh;
  background: var(--aod-surface);
  color: var(--aod-ink);
`;

const ReadingProgress = styled.div`
  position: fixed;
  z-index: 1100;
  top: 0;
  right: 0;
  left: 0;
  height: 3px;
  background: rgba(52, 146, 208, 0.22);

  span {
    display: block;
    width: ${({ $progress }) => `${$progress}%`};
    height: 100%;
    background: var(--aod-accent);
    transition: width 100ms linear;
  }
`;

const Hero = styled.header`
  position: relative;
  display: flex;
  min-height: clamp(29rem, 62vh, 43rem);
  flex-direction: column;
  justify-content: flex-end;
  padding: 7rem 1.25rem 4rem;
  background-image:
    linear-gradient(
      90deg,
      rgba(16, 42, 67, 0.94) 0%,
      rgba(16, 42, 67, 0.78) 58%,
      rgba(16, 42, 67, 0.42) 100%
    ),
    url(${({ $image }) => $image});
  background-position: center;
  background-size: cover;
  color: #fff;

  @media (max-width: 600px) {
    min-height: 30rem;
    padding: 7rem 1rem 2.5rem;
    background-position: 58% center;
  }
`;

const HeroInner = styled.div`
  position: relative;
  z-index: 1;
  width: min(100%, 76rem);
  margin: 0 auto;
`;

const BackLink = styled(Link)`
  display: inline-flex;
  min-height: 2.75rem;
  align-items: center;
  gap: 0.55rem;
  margin-bottom: 2.5rem;
  color: rgba(255, 255, 255, 0.88);
  font-size: 0.9rem;
  font-weight: 700;
  text-decoration: none;

  &:hover {
    color: var(--aod-accent);
  }

  &:focus-visible {
    border-radius: var(--aod-radius);
    outline: 3px solid var(--aod-accent);
    outline-offset: 4px;
  }

  svg {
    color: var(--aod-accent);
  }
`;

const Category = styled.p`
  margin: 0 0 0.9rem;
  color: var(--aod-accent);
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.15em;
  text-transform: uppercase;
`;

const Title = styled.h1`
  max-width: 18ch;
  margin: 0;
  color: #fff;
  font-family: var(--aod-font-heading, inherit);
  font-size: clamp(2.4rem, 6vw, 4.5rem);
  font-weight: 700;
  letter-spacing: -0.035em;
  line-height: 1.08;
  text-wrap: balance;
`;

const Summary = styled.p`
  max-width: 64ch;
  margin: 1.1rem 0 0;
  color: rgba(255, 255, 255, 0.85);
  font-size: clamp(1rem, 1.5vw, 1.13rem);
  line-height: 1.8;
`;

const Main = styled.main`
  width: min(100%, 78rem);
  margin: 0 auto;
  padding: clamp(2rem, 5vw, 4rem) 1.25rem 5rem;
`;

const ShareBar = styled.section`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.8rem;
  margin: 0 0 2rem;

  h2 {
    margin: 0 0.35rem 0 0;
    color: var(--aod-navy);
    font-size: 0.9rem;
    font-weight: 800;
  }
`;

const ShareLink = styled.a`
  display: inline-flex;
  min-height: 2.75rem;
  align-items: center;
  gap: 0.55rem;
  padding: 0.55rem 0.85rem;
  border: 1px solid var(--aod-border);
  border-radius: var(--aod-radius);
  background: #fff;
  color: var(--aod-navy);
  font-size: 0.86rem;
  font-weight: 700;
  text-decoration: none;
  transition:
    transform 180ms ease,
    color 180ms ease,
    border-color 180ms ease,
    box-shadow 180ms ease;

  svg {
    flex: 0 0 auto;
    color: ${({ $network }) =>
      $network === "whatsapp"
        ? "#25d366"
        : $network === "facebook"
          ? "#1877f2"
          : "#0a66c2"};
    font-size: 1rem;
    transition: transform 180ms ease;
  }

  &:hover {
    transform: translateY(-2px);
    border-color: var(--aod-accent);
    box-shadow: 0 0.5rem 1.25rem rgba(16, 42, 67, 0.1);
  }

  &:hover svg,
  &:focus-visible svg {
    transform: scale(1.15);
  }

  &:focus-visible {
    outline: 3px solid var(--aod-blue);
    outline-offset: 3px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;

    svg {
      transition: none;
    }

    &:hover,
    &:hover svg,
    &:focus-visible svg {
      transform: none;
    }
  }
`;

const ReadingGrid = styled.div`
  display: grid;
  grid-template-columns: ${({ $hasContents }) =>
    $hasContents ? "minmax(12rem, 15rem) minmax(0, 1fr)" : "minmax(0, 70ch)"};
  justify-content: ${({ $hasContents }) =>
    $hasContents ? "space-between" : "center"};
  align-items: start;
  gap: clamp(1.5rem, 4vw, 4rem);

  @media (max-width: 820px) {
    grid-template-columns: 1fr;
  }
`;

const Contents = styled.nav`
  position: sticky;
  top: 6rem;
  padding: 1.2rem 1rem;
  border-left: 2px solid var(--aod-accent);
  background: rgba(255, 255, 255, 0.62);

  h2 {
    margin: 0 0 0.8rem;
    color: var(--aod-navy);
    font-size: 0.82rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  ul {
    display: grid;
    gap: 0.45rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  a {
    display: block;
    padding: 0.35rem 0;
    color: var(--aod-muted);
    font-size: 0.86rem;
    line-height: 1.45;
    text-decoration: none;
  }

  a:hover {
    color: var(--aod-blue);
  }

  a:focus-visible {
    outline: 2px solid var(--aod-accent);
    outline-offset: 2px;
  }

  @media (max-width: 820px) {
    position: static;
    padding: 1rem;

    ul {
      grid-template-columns: repeat(auto-fit, minmax(9rem, 1fr));
      gap: 0.2rem 1rem;
    }
  }
`;

const ArticleBody = styled.article`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  min-width: 0;
  padding: clamp(1.25rem, 4vw, 3.25rem);
  border: 1px solid var(--aod-border);
  border-radius: var(--aod-radius);
  background: #fff;
  box-shadow: 0 1rem 2.5rem rgba(16, 42, 67, 0.06);
  color: var(--aod-ink);

  section + section {
    padding-top: 0;
  }

  h2,
  h3 {
    color: var(--aod-navy);
    font-family: var(--aod-font-heading, inherit);
    font-weight: 700;
    line-height: 1.3;
    scroll-margin-top: 6rem;
  }

  h2 {
    margin: 0 0 0.7rem;
    font-size: clamp(1.4rem, 3vw, 1.9rem);
  }

  h3 {
    margin: 1.25rem 0 0.55rem;
    font-size: 1.2rem;
  }

  p {
    max-width: 72ch;
    margin: 0 0 0.7rem;
    color: #344b60;
    font-size: 1rem;
    line-height: 1.68;
    text-align: left;
  }

  p:last-child {
    margin-bottom: 0;
  }

  ul,
  ol {
    display: grid;
    gap: 0.4rem;
    margin: 0.65rem 0 1rem;
    padding-left: 1.4rem;
    color: #344b60;
    line-height: 1.68;
  }

  li::marker {
    color: var(--aod-blue);
  }

  a {
    color: var(--aod-blue);
    font-weight: 700;
    text-decoration-thickness: 1px;
    text-underline-offset: 3px;
  }

  a:hover {
    color: var(--aod-navy);
  }

  blockquote {
    margin: 1.25rem 0;
    padding: 1rem 1.25rem;
    border-left: 3px solid var(--aod-accent);
    background: var(--aod-surface);
    color: var(--aod-navy);
    font-size: 1.05rem;
    line-height: 1.8;
  }

  @media (max-width: 600px) {
    padding: 1.25rem;

    p {
      font-size: 0.96rem;
      line-height: 1.65;
    }
  }
`;

const Closing = styled.section`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  margin: 2rem auto 0;
  padding: 1.5rem;
  border-radius: var(--aod-radius);
  background: var(--aod-navy);
  color: #fff;

  h2 {
    margin: 0 0 0.4rem;
    color: #fff;
    font-size: 1.2rem;
  }

  p {
    margin: 0;
    color: rgba(255, 255, 255, 0.78);
    font-size: 0.9rem;
    line-height: 1.6;
  }

  @media (max-width: 620px) {
    align-items: flex-start;
    flex-direction: column;
  }
`;

const ContactLink = styled(Link)`
  display: inline-flex;
  min-height: 2.8rem;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  padding: 0.65rem 0.9rem;
  border: 1px solid var(--aod-accent);
  border-radius: var(--aod-radius);
  color: #fff;
  font-size: 0.86rem;
  font-weight: 800;
  text-decoration: none;

  &:hover {
    background: var(--aod-accent);
    color: var(--aod-navy);
  }

  &:focus-visible {
    outline: 3px solid #fff;
    outline-offset: 3px;
  }
`;

export default function ArticleReadingLayout({
  category,
  title,
  summary,
  image,
  seoTitle,
  seoDescription,
  seoKeywords,
  url,
  imageAlt,
  contents = [],
  children,
}) {
  const [progress, setProgress] = useState(0);
  const { pathname } = useLocation();
  const { language } = useLanguage();
  const en = language === "en";

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  useEffect(() => {
    let frame = 0;
    const updateProgress = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const scrollableHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const currentProgress =
          scrollableHeight > 0
            ? Math.round((window.scrollY / scrollableHeight) * 100)
            : 0;
        setProgress(Math.min(100, Math.max(0, currentProgress)));
      });
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  const shareUrl = encodeURIComponent(url);
  const shareSummary = encodeURIComponent(summary);
  const shareText = encodeURIComponent(`${title}\n${summary}\n${url}`);

  return (
    <>
      <SEO
        title={seoTitle}
        description={seoDescription}
        ogDescription={summary}
        keywords={seoKeywords}
        url={url}
        image={createSocialImageUrl(image)}
        imageAlt={imageAlt}
        type="article"
        imageWidth="1200"
        imageHeight="630"
      />
      <Page>
        <ReadingProgress
          role="progressbar"
          aria-label={en ? "Reading progress" : "Progression de lecture"}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
        >
          <span />
        </ReadingProgress>
        <Hero $image={image}>
          <Suspense fallback={null}>
            <Navigation />
          </Suspense>
          <HeroInner>
            <BackLink to="/article">
              <ArrowLeft size={17} aria-hidden="true" />
              {en ? "Back to articles" : "Retour aux articles"}
            </BackLink>
            <Category>{category}</Category>
            <Title>{title}</Title>
            <Summary>{summary}</Summary>
          </HeroInner>
        </Hero>
        <Main>
          <ShareBar aria-label={en ? "Share this article" : "Partager cet article"}>
            <h2>{en ? "Share this article" : "Partager cet article"}</h2>
            <ShareLink
              $network="whatsapp"
              href={`https://api.whatsapp.com/send?text=${shareText}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={
                en
                  ? `Share “${title}” on WhatsApp with its preview`
                  : `Partager « ${title} » sur WhatsApp avec son aperçu`
              }
            >
              <FaWhatsapp aria-hidden="true" />
              WhatsApp
            </ShareLink>
            <ShareLink
              $network="facebook"
              href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}&quote=${shareSummary}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={
                en
                  ? `Share “${title}” on Facebook with its preview`
                  : `Partager « ${title} » sur Facebook avec son aperçu`
              }
            >
              <FaFacebookF aria-hidden="true" />
              Facebook
            </ShareLink>
            <ShareLink
              $network="linkedin"
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={
                en
                  ? `Share “${title}” on LinkedIn with its preview`
                  : `Partager « ${title} » sur LinkedIn avec son aperçu`
              }
            >
              <FaLinkedinIn aria-hidden="true" />
              LinkedIn
            </ShareLink>
          </ShareBar>
          <ReadingGrid $hasContents={contents.length > 0}>
            {contents.length > 0 && (
              <Contents aria-label={en ? "Article contents" : "Sommaire de l’article"}>
                <h2>{en ? "In this article" : "Dans cet article"}</h2>
                <ul>
                  {contents.map(({ id, label }) => (
                    <li key={id}>
                      <a href={`#${id}`}>{label}</a>
                    </li>
                  ))}
                </ul>
              </Contents>
            )}
            <ArticleBody>{children}</ArticleBody>
          </ReadingGrid>
          <Closing>
            <div>
              <h2>
                {en ? "Do you have a question about your situation?" : "Une question sur votre situation ?"}
              </h2>
              <p>
                {en
                  ? "This article provides general guidance and is not a substitute for advice tailored to your matter."
                  : "Cet article apporte des repères généraux et ne remplace pas un conseil adapté à votre dossier."}
              </p>
            </div>
            <ContactLink to="/contact">
              {en ? "Speak to the firm" : "Échanger avec le cabinet"}
              <ArrowUpRight size={16} aria-hidden="true" />
            </ContactLink>
          </Closing>
        </Main>
      </Page>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </>
  );
}

ArticleReadingLayout.propTypes = {
  category: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  summary: PropTypes.string.isRequired,
  image: PropTypes.string.isRequired,
  seoTitle: PropTypes.string.isRequired,
  seoDescription: PropTypes.string.isRequired,
  seoKeywords: PropTypes.string.isRequired,
  url: PropTypes.string.isRequired,
  imageAlt: PropTypes.string.isRequired,
  contents: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
    })
  ),
  children: PropTypes.node.isRequired,
};
