import { useEffect } from "react";
import styled from "styled-components";
import AOS from "aos";
import "aos/dist/aos.css"; // Importation du CSS pour AOS
import { images } from "../../assets/images";
import articleVideo from "../../assets/Video/feuillevid.mp4";
import { useLanguage } from "../../LanguageContext";

// Initialisation de AOS
AOS.init({
  duration: 1000,
  once: false,
});

// Styles
const PenalContainer = styled.section`
  width: 100%;
  padding: clamp(0.25rem, 2vw, 1rem) 0;
  background: transparent;
  color: #20364b;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  line-height: 1.5;

  @media (max-width: 480px) {
    padding: 0.25rem 0;
  }
`;

const SectionTitle = styled.h2`
  font-size: 2.5rem;
  font-weight: bold;
  margin-bottom: 20px;
  color: #102a43;

  @media (max-width: 768px) {
    font-size: 2rem;
    text-align: center;
  }
`;

const Description = styled.p`
  margin: 0 0 1.5rem;
  font-size: 1rem;
  color: #465e73;
  text-align: left;
  max-width: 72ch;
  padding: 0;

  @media (max-width: 768px) {
    font-size: 1rem;
    padding: 0;
  }
`;

const PenalGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr));
  gap: 1rem;
  width: 100%;
  max-width: 1200px;
  margin-bottom: 0;

  @media (max-width: 768px) {
    gap: 1rem;
    padding: 0;
  }
`;

const PenalCard = styled.div`
  min-width: 0;
  border: 1px solid #dce5ed;
  border-radius: var(--aod-radius);
  background: #fff;
  overflow: hidden;
  box-shadow: 0 0.5rem 1.5rem rgba(16, 42, 67, 0.07);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  display: flex;
  flex-direction: column;
  min-height: 0;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 0.75rem 1.8rem rgba(16, 42, 67, 0.12);
  }

  &:focus {
    outline: 2px solid #00bfff;
  }
`;

const MediaWrapper = styled.div`
  width: 100%;
  height: 200px;
  overflow: hidden;
  background: #edf3f7;

  img,
  video {
    width: 100%;
    height: 95%;
    object-fit: cover;
  }
`;

const PenalContent = styled.div`
  padding: 1rem;
  flex: 1; /* Permet au contenu de remplir l'espace disponible */
  display: flex;
  flex-direction: column;
`;

const PenalTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: bold;
  margin-bottom: 10px;
  color: #102a43;

  @media (max-width: 768px) {
    font-size: 1.3rem;
    text-align: center;
  }
`;

const PenalDescription = styled.p`
  font-size: 1rem;
  color: #465e73;
  line-height: 1.4;
  margin-bottom: 1px;
  flex: 1; /* Permet à la description de remplir l'espace disponible */

  @media (max-width: 768px) {
    font-size: 0.95rem;
  }
`;

const ReadMoreButton = styled.a`
  border-radius: var(--aod-radius);
  font-size: 1rem;
  font-weight: bold;
  color: #102a43;
  text-decoration: none;
  cursor: pointer;
  transition: color 0.3s ease;
  text-align: center; /* Centrer le bouton */
  margin-top: auto; /* Aligner le bouton en bas */

  &:hover {
    color: #8a6b1f;
    text-decoration: underline;
  }
`;

const Penal2 = () => {
  const { language } = useLanguage();
  const english = language === "en";
  const penalArticles = [
    {
      title: "Introduction au droit pénal",
      description:
        "Découvrez les bases du droit pénal et ses objectifs pour maintenir l'ordre public.",
      mediaType: "image",
      mediaSrc: images.image,
      link: "https://derechos.org/intlaw/doc/gin1.html",
    },
    {
      title: "Objectifs du droit pénal ",
      description:
        "Le droit pénal vise la prévention des actes nuisibles à la société, leur répression, et la réinsertion des condamnés.",
      mediaType: "image",
      mediaSrc: images.assistance,
      link: "https://interfacelonny.com/documents/do-1600922216",
    },
    {
      title: "Catégories d'infractions",
      description:
        "Les infractions sont classées selon leur gravité : contraventions, délits, et crimes, chacune avec des peines adaptées.",
      mediaType: "image",
      mediaSrc: images.categor,
      link: "https://derechos.org/intlaw/doc/gin1.html",
    },
    {
      title: "Les acteurs clés du droit pénal",
      description:
        "Les acteurs principaux incluent le ministère public, le juge d'instruction, les avocats, la police, et les victimes.",
      mediaType: "video",
      mediaSrc: articleVideo,
      link: "https://www.cnhj-guinee.org/publication/code-penal-guinee/",
    },
  ];
  const penalArticlesEnglish = [
    { title: "Introduction to criminal law", description: "Learn the foundations of criminal law and its role in maintaining public order.", mediaType: "image", mediaSrc: images.image, link: "https://derechos.org/intlaw/doc/gin1.html" },
    { title: "Aims of criminal law", description: "Criminal law seeks to prevent conduct harmful to society, punish offences and support the rehabilitation of offenders.", mediaType: "image", mediaSrc: images.assistance, link: "https://interfacelonny.com/documents/do-1600922216" },
    { title: "Categories of offences", description: "Offences are classified according to their seriousness, with appropriate penalties for each category.", mediaType: "image", mediaSrc: images.categor, link: "https://derechos.org/intlaw/doc/gin1.html" },
    { title: "Key participants in criminal law", description: "Key participants include the public prosecutor, investigating judge, solicitors, police and victims.", mediaType: "video", mediaSrc: articleVideo, link: "https://www.cnhj-guinee.org/publication/code-penal-guinee/" },
  ];
  const displayedArticles = english ? penalArticlesEnglish : penalArticles;

  useEffect(() => {
    AOS.refresh(); // Rafraîchir AOS après le rendu
  }, []);

  return (
    <div>
      <PenalContainer>
        <SectionTitle data-aos="fade-right">{english ? "Exploring criminal law" : "Exploration Pénal"}</SectionTitle>
        <Description data-aos="fade-up" data-aos-delay="200">
          {english ? "Criminal law addresses offences to protect public order and safety. It defines prohibited conduct and penalties, and governs the relationship between individuals and society." : <>Le droit pénal réprime les infractions pour protéger l’ordre public et
          la sécurité. Il définit les comportements interdits, les sanctions, et
          régule les relations entre l’individu et la société.</>}
        </Description>
        <PenalGrid>
          {displayedArticles.map((article, index) => (
            <PenalCard
              key={index}
              data-aos="zoom-in"
              data-aos-delay={300 + index * 100}
              tabIndex={0}
            >
              <MediaWrapper>
                {article.mediaType === "image" ? (
                  <img src={article.mediaSrc} alt={article.title} />
                ) : (
                  <video
                    src={article.mediaSrc}
                    controls
                    preload="none"
                    playsInline
                  />
                )}
              </MediaWrapper>
              <PenalContent>
                <PenalTitle>{article.title}</PenalTitle>
                <PenalDescription>{article.description}</PenalDescription>
                <ReadMoreButton
                  data-aos="zoom-in"
                  href={article.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {english ? "Read more" : "Lire plus"}
                </ReadMoreButton>
              </PenalContent>
            </PenalCard>
          ))}
        </PenalGrid>
      </PenalContainer>
    </div>
  );
};

export default Penal2;
