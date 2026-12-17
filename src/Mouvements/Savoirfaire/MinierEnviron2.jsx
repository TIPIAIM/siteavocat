import { useEffect } from "react";
import styled from "styled-components";
import AOS from "aos";
import "aos/dist/aos.css"; // Importation du CSS pour AOS
import { useLanguage } from "../../LanguageContext";

// Initialisation de AOS
AOS.init({
  duration: 1000,
  once: false,
});

// Styles
const BackgroundContainer = styled.section`
  position: relative;
  width: 100%;
  color: #20364b;
`;

const ContentWrapper = styled.article`
  margin: 0 0 1.25rem;
  padding: clamp(1.1rem, 3vw, 2rem);
  border-left: 2px solid var(--aod-accent);
  background: #edf3f7;
`;

const Title = styled.h2`
  font-size: 2rem;
  font-weight: 700;
  color: #102a43;
  text-align: left;
  margin-bottom: 1.5rem;

  @media (max-width: 1024px) {
    font-size: 2.2rem;
    text-align: left;
  }

  @media (max-width: 768px) {
    font-size: 2rem;
  }

  @media (max-width: 480px) {
    font-size: 1.8rem;
    text-align: left;
  }
`;

const Subtitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 500;
  color: #102a43;
  margin-bottom: 1rem;

  @media (max-width: 1024px) {
    font-size: 1.4rem;
  }

  @media (max-width: 768px) {
    font-size: 1.3rem;
  }

  @media (max-width: 480px) {
    font-size: 1.2rem;
    padding: 0;
    text-align: left;
  }
`;

const Paragraph = styled.p`
  font-size: 1rem;
  line-height: 1.8;
  color: #465e73;
  margin-bottom: 1.5rem;

  @media (max-width: 768px) {
    font-size: 1rem;
  }

  @media (max-width: 480px) {
    font-size: 1rem;
    padding: 0;
  }
`;

const List = styled.ul`
  list-style-type: disc;
  padding-left: 2rem;
  margin-bottom: 1rem;

  @media (max-width: 480px) {
    padding: 0;
  }
`;

const ListItem = styled.li`
  font-size: 1.1rem;
  color: #465e73;
  margin-bottom: 0.5rem;

  @media (max-width: 768px) {
    font-size: 1rem;
  }
`;

const OverlayTop = styled.div`
  display: none;
`;

const OverlayBottom = styled.div`
  display: none;
`;

const Minier2 = () => {
  const { language } = useLanguage();
  const english = language === "en";
  useEffect(() => {
    AOS.refresh(); // Rafraîchir AOS après le rendu
  }, []);

  return (
    <div>
      <BackgroundContainer>
        <ContentWrapper>
          <OverlayTop />
          <OverlayBottom />
          <Title data-aos="fade-up">{english ? "The link" : "Le lien"}</Title>
          <section data-aos="fade-up" data-aos-delay="300">
            <Paragraph>
              {english ? "Mining law and environmental law are closely connected because mining activities often have a significant impact on the environment. Reform of the Mining Code aims to better integrate environmental considerations into procedures for granting mining titles and strengthen the assessment of mining projects’ ecological impacts." : <>Le droit minier et le droit de l`environnement sont étroitement
              liés, car les activités minières ont souvent des impacts
              significatifs sur l`environnement. Une réforme du code minier vise
              à mieux intégrer les considérations environnementales dans les
              procédures d`octroi de titres miniers et à renforcer l`évaluation
              des impacts écologiques des projets miniers.</>}
            </Paragraph>
            <Paragraph>
              {english ? "For further reading, consult these resources:" : "Pour approfondir ce sujet, consultez ces articles :"}
              <a
                href="https://www.vie-publique.fr/rapport/32093-droit-minier-et-droit-de-lenvironnement"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#3182ce", textDecoration: "none" }}
              >
                Vie Publique
              </a>
              {" et "}
              <a
                href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000046554631/2023-07-01"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#3182ce", textDecoration: "none" }}
              >
                Légifrance
              </a>
              .
            </Paragraph>
          </section>
        </ContentWrapper>

        <ContentWrapper>
          <OverlayBottom />
          <Title data-aos="fade-up">{english ? "Disputes" : "Les Litiges"}</Title>
          <section data-aos="fade-up" data-aos-delay="300">
            <Paragraph>
              {english ? "Mining and environmental disputes are often complex and require careful attention to minimise legal risks and protect the environment. In this context, it is essential to consider several legal and environmental matters that may affect businesses operating in the mining sector." : <>Les litiges miniers et environnementaux sont souvent complexes et
              nécessitent une attention particulière pour minimiser les risques
              juridiques et protéger l`environnement. Dans ce contexte, il est
              essentiel de prendre en compte plusieurs aspects légaux et
              environnementaux qui peuvent affecter les entreprises opérant dans
              le secteur minier.</>}
            </Paragraph>
            <Paragraph>
              {english ? "Our aim is to provide strategic legal advice to help businesses:" : <>Nos objectifs sont de fournir des conseils juridiques stratégiques
              afin d`aider les entreprises à :
              </>}
            </Paragraph>
            <List>
              <ListItem>
                {english ? "Manage disputes relating to mining operations and environmental impact." : <>Gérer les conflits liés à l`extraction minière et à l`impact
                environnemental.
                </>}
              </ListItem>
              <ListItem>
                {english ? "Comply with local and international regulations on the exploitation of natural resources." : "Conformité avec les régulations locales et internationales concernant l`exploitation des ressources naturelles."}
              </ListItem>
              <ListItem>
                {english ? "Minimise the risk of fines and sanctions for failing to meet environmental standards." : <>Minimiser les risques d`amendes et de sanctions pour non-respect
                des normes environnementales.
                </>}
              </ListItem>
              <ListItem>
                {english ? "Seek amicable solutions before commencing court proceedings." : <>Trouver des solutions amiables avant de se lancer dans des
                procédures judiciaires.
                </>}
              </ListItem>
              <ListItem>
                {english ? "Protect their reputation while complying with environmental standards." : <>Préserver leur réputation tout en respectant les normes
                environnementales.
                </>}
              </ListItem>
            </List>
          </section>
          <section data-aos="fade-up" data-aos-delay="500">
            <Subtitle>{english ? "1. Different types of mining disputes" : "1. Les Différents Types de Litiges Miniers"}</Subtitle>
            <Paragraph>
              {english ? "Mining businesses may face disputes concerning:" : "Les entreprises minières peuvent être confrontées à des litiges concernant :"}
            </Paragraph>
            <List>
              <ListItem>{english ? "Illegal extraction of resources" : "Extraction illégale de ressources"}</ListItem>
              <ListItem>{english ? "Breach of mining contracts" : "Violation des contrats d`exploitation"}</ListItem>
              <ListItem>{english ? "Failure to comply with mining permits" : "Non-respect des permis d`exploitation minière"}</ListItem>
              <ListItem>
                {english ? "Environmental damage caused by mining activities" : "Dommages environnementaux causés par les activités minières"}
              </ListItem>
            </List>
          </section>
          <section data-aos="fade-up" data-aos-delay="700">
            <Subtitle>{english ? "2. Associated legal risks" : "2. Les Risques Juridiques Associés"}</Subtitle>
            <Paragraph>
              {english ? "These disputes can have serious legal consequences, including fines, suspension of operations or court proceedings." : <>Ces litiges peuvent entraîner des conséquences juridiques graves,
              notamment des amendes, des arrêts d`activités, ou des poursuites
              judiciaires.</>}
            </Paragraph>
          </section>
          <section data-aos="fade-up" data-aos-delay="900">
            <Subtitle>{english ? "3. Defence and resolution strategies" : "3. Les Stratégies de Défense et de Résolution"}</Subtitle>
            <Paragraph>
              {english ? "It is essential to assess legal risks and seek to resolve disputes strategically, favouring mediation or other amicable solutions." : <>Il est essentiel d`évaluer les risques juridiques et de chercher à
              résoudre les conflits de manière stratégique, en privilégiant la
              médiation ou les solutions amiables.</>}
            </Paragraph>
          </section>
        </ContentWrapper>
      </BackgroundContainer>
    </div>
  );
};

export default Minier2;
