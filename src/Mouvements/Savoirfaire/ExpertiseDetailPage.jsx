import { lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronRight,
} from "lucide-react";
import PropTypes from "prop-types";
import styled, { keyframes } from "styled-components";
import { useLanguage } from "../../LanguageContext";

const BardeNavigationpublic = lazy(() =>
  import("../Navigatpublic/BardeNavigationPublic")
);
const Footer = lazy(() => import("../Accueil/Footerr"));

const appear = keyframes`
  from {
    opacity: 0;
    transform: translateY(1rem);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const PageShell = styled.main`
  overflow: clip;
  background: #f7f9fc;
`;

const Hero = styled.section`
  position: relative;
  padding: clamp(7.5rem, 12vw, 9.5rem) 1.5rem clamp(3.5rem, 7vw, 6rem);
  background:
    radial-gradient(ellipse at 2% 5%, rgba(52, 146, 208, 0.1), transparent 28rem),
    #f7f9fc;

  &::after {
    position: absolute;
    right: 0;
    bottom: 0;
    left: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, #dce5ed 18%, #dce5ed 82%, transparent);
    content: "";
  }

  @media (max-width: 650px) {
    padding: 7rem 1.1rem 3rem;
  }
`;

const HeroGrid = styled.div`
  display: grid;
  width: min(76rem, 100%);
  grid-template-columns: minmax(0, 1fr) minmax(18rem, 0.84fr);
  align-items: center;
  gap: clamp(2.5rem, 7vw, 6rem);
  margin: 0 auto;

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const HeroCopy = styled.div`
  animation: ${appear} 600ms ease both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const Breadcrumb = styled.nav`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.45rem;
  margin-bottom: clamp(1.7rem, 4vw, 2.8rem);
  color: #64788b;
  font-size: 0.84rem;

  a {
    color: inherit;
    text-decoration: none;
    transition: color 160ms ease;
  }

  a:hover {
    color: var(--aod-navy);
  }

  a:focus-visible {
    border-radius: var(--aod-radius);
    outline: 3px solid var(--aod-accent);
    outline-offset: 3px;
  }
`;

const Category = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.7rem;
  margin-bottom: 1rem;
  color: #7b6320;
  font-size: 0.76rem;
  font-weight: 800;
  letter-spacing: 0.13em;
  text-transform: uppercase;

  &::before {
    width: 1.8rem;
    height: 2px;
    background: var(--aod-accent);
    content: "";
  }
`;

const Title = styled.h1`
  max-width: 13ch;
  margin: 0;
  color: var(--aod-navy);
  font-family: var(--aod-font-heading, inherit);
  font-size: clamp(2.55rem, 5vw, 4.65rem);
  font-weight: 750;
  letter-spacing: -0.045em;
  line-height: 1.03;
  text-wrap: balance;
`;

const Intro = styled.p`
  max-width: 56ch;
  margin: 1.45rem 0 0;
  color: #52677b;
  font-size: clamp(1rem, 1.45vw, 1.12rem);
  line-height: 1.85;
`;

const HeroActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem 1.35rem;
  margin-top: 2rem;
`;

const ContactButton = styled(Link)`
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
  font-size: 0.92rem;
  font-weight: 750;
  text-decoration: none;
  transition: background-color 180ms ease, color 180ms ease, transform 180ms ease;

  &:hover {
    transform: translateY(-2px);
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

const BackLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: #52677b;
  font-size: 0.9rem;
  font-weight: 700;
  text-decoration: none;
  transition: color 160ms ease;

  &:hover {
    color: var(--aod-navy);
  }

  &:focus-visible {
    border-radius: var(--aod-radius);
    outline: 3px solid var(--aod-accent);
    outline-offset: 3px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

const ImageFrame = styled.figure`
  border-radius: var(--aod-radius);
  position: relative;
  width: 100%;
  max-width: 30rem;
  aspect-ratio: 0.9;
  justify-self: end;
  margin: 0;
  animation: ${appear} 750ms 100ms ease both;

  &::before {
    position: absolute;
    z-index: 0;
    inset: 1rem -1rem -1rem 1rem;
    border: 1px solid rgba(16, 42, 67, 0.2);
    content: "";
  }

  @media (max-width: 760px) {
    width: min(100%, 33rem);
    max-width: none;
    aspect-ratio: 1.35;
    justify-self: center;

    &::before {
      inset: 0.65rem -0.5rem -0.55rem 0.5rem;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const HeroImage = styled.img`
  position: relative;
  z-index: 1;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  background: #dce5ed;
`;

const ImageCaption = styled.figcaption`
  position: absolute;
  z-index: 2;
  right: 0;
  bottom: 0;
  left: 0;
  display: flex;
  min-height: 4.25rem;
  align-items: center;
  gap: 0.8rem;
  padding: 0.8rem 1rem;
  background: linear-gradient(90deg, rgba(16, 42, 67, 0.96), rgba(16, 42, 67, 0.72));
  color: #fff;
  font-size: 0.88rem;
  font-weight: 650;
`;

const IconSeal = styled.span`
  display: grid;
  width: 3rem;
  height: 3rem;
  flex: 0 0 auto;
  place-items: center;
  border: 1px solid rgba(52, 146, 208, 0.7);
  border-radius: 50%;
  background: var(--aod-navy);
  color: var(--aod-accent);
  box-shadow: 0 0.5rem 1.5rem rgba(16, 42, 67, 0.2);

  svg {
    width: 1.3rem;
    height: 1.3rem;
  }
`;

const Content = styled.section`
  padding: clamp(3.25rem, 7vw, 6rem) 1.5rem clamp(4rem, 8vw, 7rem);

  @media (max-width: 650px) {
    padding: 2.8rem 1.1rem 4rem;
  }
`;

const ContentGrid = styled.div`
  display: grid;
  width: min(76rem, 100%);
  grid-template-columns: minmax(13rem, 0.65fr) minmax(0, 1.65fr);
  align-items: start;
  gap: clamp(2.5rem, 7vw, 6.5rem);
  margin: 0 auto;

  @media (max-width: 800px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 2.5rem;
  }
`;

const Sidebar = styled.aside`
  position: sticky;
  top: 6rem;
  padding-top: 0.35rem;

  @media (max-width: 800px) {
    position: static;
  }
`;

const SidebarLabel = styled.p`
  margin: 0 0 0.9rem;
  color: #7b6320;
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
`;

const ChapterNav = styled.nav`
  border-left: 1px solid #cdd8e1;

  @media (max-width: 800px) {
    display: flex;
    gap: 0.45rem;
    overflow-x: auto;
    padding: 0 0 0.45rem;
    border: 0;
    scrollbar-width: thin;
  }
`;

const ChapterLink = styled.a`
  display: block;
  padding: 0.65rem 0.8rem;
  border-left: 2px solid transparent;
  color: #627588;
  font-size: 0.9rem;
  line-height: 1.5;
  text-decoration: none;
  transition: color 160ms ease, border-color 160ms ease, background 160ms ease;

  &:hover,
  &:focus-visible {
    border-left-color: var(--aod-accent);
    background: rgba(52, 146, 208, 0.1);
    color: var(--aod-navy);
  }

  &:focus-visible {
    outline: 2px solid var(--aod-navy);
    outline-offset: 1px;
  }

  @media (max-width: 800px) {
    flex: 0 0 auto;
    max-width: 18rem;
    padding: 0.55rem 0.75rem;
    border: 1px solid #dce5ed;
    border-radius: var(--aod-radius);
    background: #fff;
    white-space: nowrap;

    &:hover,
    &:focus-visible {
      border-color: var(--aod-accent);
    }
  }
`;

const SidebarContact = styled.div`
  margin-top: 2rem;
  padding: 1.2rem;
  border-top: 2px solid var(--aod-accent);
  background: #102a43;
  color: #fff;

  @media (max-width: 800px) {
    display: none;
  }

  svg {
    color: var(--aod-accent);
  }

  p {
    margin: 0.65rem 0 0;
    color: rgba(255, 255, 255, 0.8);
    font-size: 0.9rem;
    line-height: 1.65;
  }

  a {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    margin-top: 0.8rem;
    color: #fff;
    font-size: 0.87rem;
    font-weight: 750;
    text-decoration: none;
  }

  a:hover {
    color: var(--aod-accent);
  }
`;

const Chapters = styled.div`
  min-width: 0;
`;

const Chapter = styled.article`
  width: 100%;
  min-width: 0;
  scroll-margin-top: 6rem;
  display: grid;
  grid-template-columns: 3rem minmax(0, 1fr);
  gap: clamp(1rem, 2.2vw, 1.75rem);
  padding: 0 0 clamp(2.25rem, 5vw, 3.5rem);

  & + & {
    padding-top: clamp(1.8rem, 4vw, 3rem);
    border-top: 1px solid #dce5ed;
  }
`;

const ChapterMark = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.8rem;

  span {
    color: #9a7a22;
    font-size: 0.78rem;
    font-weight: 800;
    font-variant-numeric: tabular-nums;
    letter-spacing: 0.05em;
  }

  svg {
    width: 1.2rem;
    height: 1.2rem;
    color: var(--aod-navy);
  }
`;

const ChapterBody = styled.div`
  min-width: 0;

  h2 {
    margin: 0 0 1.1rem;
    color: var(--aod-navy);
    font-family: var(--aod-font-heading, inherit);
    font-size: clamp(1.45rem, 2.7vw, 2rem);
    font-weight: 700;
    letter-spacing: -0.025em;
    line-height: 1.2;
    text-wrap: balance;
  }

  p {
    margin: 0;
    color: #465e73;
    font-size: 1rem;
    line-height: 1.9;
    text-wrap: pretty;
  }

  p + p {
    margin-top: 1.1rem;
  }
`;

const FurtherReading = styled.section`
  scroll-margin-top: 6rem;
  margin-top: 0.5rem;
  padding-top: 2rem;
  border-top: 1px solid #dce5ed;

  > h2 {
    display: flex;
    align-items: center;
    gap: 0.7rem;
    margin: 0 0 1.5rem;
    color: var(--aod-navy);
    font-family: var(--aod-font-heading, inherit);
    font-size: clamp(1.5rem, 2.5vw, 1.9rem);
  }

  > h2 svg {
    color: #9a7a22;
  }
`;

const ResponsiveMedia = styled.div`
  max-width: 100%;
  overflow-wrap: anywhere;

  img,
  video,
  iframe {
    max-width: 100%;
  }
`;

const PageFallback = styled.div`
  display: grid;
  min-height: 3rem;
  place-items: center;
  color: #52677b;
  font-size: 0.9rem;
`;

const toId = (index) => `expertise-section-${index + 1}`;

export default function ExpertiseDetailPage({
  title,
  category,
  image,
  imageAlt,
  Icon,
  description,
  sections,
  children,
}) {
  const { language } = useLanguage();
  const english = language === "en";
  return (
    <>
      <Suspense fallback={<PageFallback role="status">{english ? "Loading…" : "Chargement…"}</PageFallback>}>
        <BardeNavigationpublic />
      </Suspense>
      <PageShell>
        <Hero>
          <HeroGrid>
            <HeroCopy>
              <Breadcrumb aria-label={english ? "Breadcrumb" : "Fil d’Ariane"}>
                <Link to="/">{english ? "Home" : "Accueil"}</Link>
                <ChevronRight aria-hidden="true" size={14} />
                <Link to="/nosexpertises">{english ? "Our expertise" : "Nos expertises"}</Link>
              </Breadcrumb>
              <Category>{category}</Category>
              <Title>{title}</Title>
              <Intro>{description}</Intro>
              <HeroActions>
                <ContactButton to="/contact">
                  {english ? "Speak to the firm" : "Échanger avec le cabinet"}
                  <ArrowRight aria-hidden="true" size={17} />
                </ContactButton>
                <BackLink to="/nosexpertises">
                  <ArrowLeft aria-hidden="true" size={15} />
                  {english ? "All areas of expertise" : "Toutes les expertises"}
                </BackLink>
              </HeroActions>
            </HeroCopy>
            <ImageFrame>
              <HeroImage src={image} alt={imageAlt} />
              <ImageCaption>
                <IconSeal>
                  <Icon aria-hidden="true" />
                </IconSeal>
                <span>{english ? "A thoughtful and committed legal approach" : "Une approche juridique attentive et engagée"}</span>
              </ImageCaption>
            </ImageFrame>
          </HeroGrid>
        </Hero>
        <Content>
          <ContentGrid>
            <Sidebar>
              <SidebarLabel>{english ? "On this page" : "Dans cette page"}</SidebarLabel>
              <ChapterNav aria-label={english ? "Page contents" : "Sommaire de la page"}>
                {sections.map((section, index) => (
                  <ChapterLink key={section.title} href={`#${toId(index)}`}>
                    {section.title}
                  </ChapterLink>
                ))}
                {children && <ChapterLink href="#expertise-reading">{english ? "Further resources" : "Ressources complémentaires"}</ChapterLink>}
              </ChapterNav>
              <SidebarContact>
                <BookOpen aria-hidden="true" size={20} />
                <p>{english ? "Every situation deserves an analysis tailored to its particular issues." : "Chaque situation mérite une analyse adaptée à ses enjeux."}</p>
                <Link to="/contact">
                  {english ? "Contact us" : "Nous contacter"}
                  <ArrowRight aria-hidden="true" size={15} />
                </Link>
              </SidebarContact>
            </Sidebar>
            <Chapters>
              {sections.map((section, index) => (
                <Chapter id={toId(index)} key={section.title}>
                  <ChapterMark aria-hidden="true">
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <Icon />
                  </ChapterMark>
                  <ChapterBody>
                    <h2>{section.title}</h2>
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </ChapterBody>
                </Chapter>
              ))}
              {children && (
                <FurtherReading id="expertise-reading">
                  <h2>
                    <BookOpen aria-hidden="true" size={21} />
                    {english ? "Further resources" : "Ressources complémentaires"}
                  </h2>
                  <ResponsiveMedia>
                    <Suspense
                      fallback={<PageFallback role="status">{english ? "Loading…" : "Chargement…"}</PageFallback>}
                    >
                      {children}
                    </Suspense>
                  </ResponsiveMedia>
                </FurtherReading>
              )}
            </Chapters>
          </ContentGrid>
        </Content>
      </PageShell>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </>
  );
}

ExpertiseDetailPage.propTypes = {
  title: PropTypes.string.isRequired,
  category: PropTypes.string.isRequired,
  image: PropTypes.string.isRequired,
  imageAlt: PropTypes.string.isRequired,
  Icon: PropTypes.elementType.isRequired,
  description: PropTypes.string.isRequired,
  sections: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.string.isRequired,
      paragraphs: PropTypes.arrayOf(PropTypes.string).isRequired,
    })
  ).isRequired,
  children: PropTypes.node,
};
