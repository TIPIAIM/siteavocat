import { useEffect } from "react";
import styled from "styled-components";
import AOS from "aos";
import "aos/dist/aos.css"; // Importation du CSS pour AOS
import { Hand, LandPlot } from "lucide-react";
import { useLanguage } from "../../LanguageContext";

// Initialisation de AOS
AOS.init({
  duration: 1000, // Durée des animations
  once: false, // Les animations ne se déclenchent qu'une fois
});

// Variables CSS pour les couleurs et espacements
const colors = {
  primary: "#102a43",
  secondary: "#486581",
  text: "#20364b",
};

const BackgroundContainer = styled.div`
  position: relative;
  color: ${colors.text};
`;

const Overlay = styled.div`
  display: none;
`;

const ContentWrapper = styled.main`
  position: relative;
  padding: clamp(0.25rem, 2vw, 1rem) 0;
`;

const Title = styled.h2`
  font-size: 2rem;
  font-weight: 700;
  color: ${colors.primary};
  text-align: left;
  margin-bottom: 1.5rem;

  @media (max-width: 480px) {
    font-size: 1.8rem;
  }
`;

const Subtitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 500;
  color: ${colors.primary};
  margin-top: 2rem;
  margin-bottom: 1rem;

  @media (max-width: 1024px) {
    font-size: 1.4rem;
  }

  @media (max-width: 768px) {
    font-size: 1.3rem;
  }

  @media (max-width: 480px) {
    font-size: 1.2rem;
  }
`;

const Paragraph = styled.p`
  font-size: 1rem;
  line-height: 1.8;
  color: ${colors.text};
  margin-bottom: 1.5rem;

  @media (max-width: 768px) {
    font-size: 1rem;
    line-height: 1.6;
  }
`;

const List = styled.ul`
  list-style-type: disc;
  padding-left: 2rem;
  margin-bottom: 2rem;

  @media (max-width: 768px) {
    padding-left: 2rem;
    
  }
`;

const ListItem = styled.li`
  font-size: 1.1rem;
  color: ${colors.text};
  margin-bottom: 0.5rem;

  @media (max-width: 768px) {
    font-size: 1rem;
  }
`;

const Fiscalitee2 = () => {
  const { language } = useLanguage();
  const english = language === "en";
  useEffect(() => {
    AOS.refresh(); // Rafraîchir AOS lors du rendu du composant
  }, []);

  return (
    <div>
      {/* Optimisation SEO */}
      <title data-aos="fade-up">{english ? "The impact of taxation - AOD Avocats" : "L’Impact de la Fiscalité - Cabinet AOD"}</title>
      <meta
        name="description"
        content={english ? "Explore the impact of taxation on businesses and strategies for managing your tax affairs with AOD Avocats." : "Découvrez l'impact de la fiscalité sur les entreprises et les stratégies pour optimiser votre fiscalité avec le Cabinet AOD."}
      />
      <meta
        name="keywords"
        content={english ? "taxation, taxes, tax planning, AOD Avocats, tax strategy" : "fiscalité, impôts, optimisation fiscale, cabinet AOD, aod avocat, stratégie fiscale"}
      />
      <BackgroundContainer>
        <Overlay />
        <ContentWrapper>
          <Title data-aos="fade-up">{english ? "The impact of taxation" : "L’impact de la Fiscalité"}</Title>
          <article data-aos="fade-up" data-aos-delay="300">
            <Paragraph>
              {english ? "Taxation plays a crucial role in the operation of businesses, affecting profitability, competitiveness and capacity for innovation. For further reading, consult these resources:" : <>La fiscalité joue un rôle crucial dans le fonctionnement des
              entreprises, influençant leur rentabilité, leur compétitivité, et
              leur capacité d’innovation. Pour approfondir ce sujet, consultez
              ces articles :</>}
            </Paragraph>
            <div className="mt-4 flex items-center gap-6">
              <a
                className="animate-pulse"
                aria-label={english ? "Guinea Revenue Authority" : "Direction générale des impôts de Guinée"}
                href="https://dgi.gov.gn/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: colors.primary, textDecoration: "none" }}
              >
                <LandPlot />
              </a>
              <a
                className="animate-pulse"
                aria-label={english ? "Guinea Revenue Authority on GovServ" : "Direction générale des impôts de Guinée sur GovServ"}
                href="https://www.govserv.org/GN/Conakry/1074407922579444/Direction-G%C3%A9n%C3%A9rale-des-Imp%C3%B4ts-de-la-R%C3%A9publique-de-Guin%C3%A9e"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: colors.primary, textDecoration: "none" }}
              >
                <Hand />
              </a>
            </div>
            <Paragraph>
              {english ? "Our aim is to provide precise and effective legal advice on tax matters to help businesses:" : <>Nos objectifs sont de fournir des conseils juridiques précis et
              efficaces dans le cadre fiscal afin d’aider les entreprises à :
              </>}
            </Paragraph>
            <List>
              <ListItem>
                {english ? "Manage their tax affairs while remaining compliant with the law." : "Optimiser leur fiscalité tout en restant conformes à la loi."}
              </ListItem>
              <ListItem>
                {english ? "Manage tax audits and disputes effectively." : "Gérer efficacement les audits fiscaux et les litiges."}
              </ListItem>
              <ListItem>
                {english ? "Avoid penalties through proactive management of tax obligations." : <>Éviter les pénalités grâce à une gestion proactive des
                obligations fiscales.
                </>}
              </ListItem>
              <ListItem>
                {english ? "Make use of tax relief, such as tax credits for research and innovation." : <>Profiter des avantages fiscaux tels que les crédits d’impôt pour
                la recherche et l’innovation.
                </>}
              </ListItem>
              <ListItem>
                {english ? "Develop tax strategies aligned with their commercial objectives." : <>Élaborer des stratégies fiscales alignées avec leurs objectifs
                commerciaux.
                </>}
              </ListItem>
            </List>
          </article>
          <section data-aos="fade-up" data-aos-delay="500">
            <Subtitle>{english ? "1. Types of tax" : "1. Les Types d’Impôts"}</Subtitle>
            <Paragraph>
              {english ? "Businesses may be liable for various taxes, including:" : "Les entreprises doivent s’acquitter de divers types d’impôts, notamment :"}
            </Paragraph>
            <List>
              <ListItem>{english ? "Corporation tax" : "Impôt sur les sociétés"}</ListItem>
              <ListItem>{english ? "Value added tax (VAT)" : "Taxe sur la valeur ajoutée (TVA)"}</ListItem>
              <ListItem>{english ? "Property tax" : "Taxe foncière"}</ListItem>
              <ListItem>{english ? "Social contributions" : "Contributions sociales"}</ListItem>
            </List>
          </section>
          <section data-aos="fade-up" data-aos-delay="700">
            <Subtitle>{english ? "2. Tax challenges" : "2. Les Défis de la Fiscalité"}</Subtitle>
            <Paragraph>
              {english ? "A complex tax system can increase compliance costs for businesses and limit their competitiveness." : <>Une fiscalité complexe peut entraîner des coûts de conformité
              élevés pour les entreprises et limiter leur compétitivité.
              </>}
            </Paragraph>
          </section>
          <section data-aos="fade-up" data-aos-delay="900">
            <Subtitle>{english ? "3. Impact on innovation" : "3. Impact sur l’Innovation"}</Subtitle>
            <Paragraph>
              {english ? "Tax incentives, such as research tax credits, can encourage innovation and stimulate economic growth." : <>Une fiscalité incitative, comme les crédits d’impôt pour la
              recherche, peut encourager l’innovation et stimuler la croissance
              économique.</>}
            </Paragraph>
          </section>
        </ContentWrapper>
      </BackgroundContainer>{" "}
    </div>
  );
};

export default Fiscalitee2;
