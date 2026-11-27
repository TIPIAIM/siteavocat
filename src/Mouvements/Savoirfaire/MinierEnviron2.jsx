import { useEffect } from "react";
import styled from "styled-components";
import AOS from "aos";
import "aos/dist/aos.css"; // Importation du CSS pour AOS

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
  border-left: 2px solid var(--aod-gold);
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
  useEffect(() => {
    AOS.refresh(); // Rafraîchir AOS après le rendu
  }, []);

  return (
    <div>
      <BackgroundContainer>
        <ContentWrapper>
          <OverlayTop />
          <OverlayBottom />
          <Title data-aos="fade-up">Le lien</Title>
          <section data-aos="fade-up" data-aos-delay="300">
            <Paragraph>
              Le droit minier et le droit de l`environnement sont étroitement
              liés, car les activités minières ont souvent des impacts
              significatifs sur l`environnement. Une réforme du code minier vise
              à mieux intégrer les considérations environnementales dans les
              procédures d`octroi de titres miniers et à renforcer l`évaluation
              des impacts écologiques des projets miniers.
            </Paragraph>
            <Paragraph>
              Pour approfondir ce sujet, consultez ces articles :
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
          <Title data-aos="fade-up">Les Litiges</Title>
          <section data-aos="fade-up" data-aos-delay="300">
            <Paragraph>
              Les litiges miniers et environnementaux sont souvent complexes et
              nécessitent une attention particulière pour minimiser les risques
              juridiques et protéger l`environnement. Dans ce contexte, il est
              essentiel de prendre en compte plusieurs aspects légaux et
              environnementaux qui peuvent affecter les entreprises opérant dans
              le secteur minier.
            </Paragraph>
            <Paragraph>
              Nos objectifs sont de fournir des conseils juridiques stratégiques
              afin d`aider les entreprises à :
            </Paragraph>
            <List>
              <ListItem>
                Gérer les conflits liés à l`extraction minière et à l`impact
                environnemental.
              </ListItem>
              <ListItem>
                Conformité avec les régulations locales et internationales
                concernant l`exploitation des ressources naturelles.
              </ListItem>
              <ListItem>
                Minimiser les risques d`amendes et de sanctions pour non-respect
                des normes environnementales.
              </ListItem>
              <ListItem>
                Trouver des solutions amiables avant de se lancer dans des
                procédures judiciaires.
              </ListItem>
              <ListItem>
                Préserver leur réputation tout en respectant les normes
                environnementales.
              </ListItem>
            </List>
          </section>
          <section data-aos="fade-up" data-aos-delay="500">
            <Subtitle>1. Les Différents Types de Litiges Miniers</Subtitle>
            <Paragraph>
              Les entreprises minières peuvent être confrontées à des litiges
              concernant :
            </Paragraph>
            <List>
              <ListItem>Extraction illégale de ressources</ListItem>
              <ListItem>Violation des contrats d`exploitation</ListItem>
              <ListItem>Non-respect des permis d`exploitation minière</ListItem>
              <ListItem>
                Dommages environnementaux causés par les activités minières
              </ListItem>
            </List>
          </section>
          <section data-aos="fade-up" data-aos-delay="700">
            <Subtitle>2. Les Risques Juridiques Associés</Subtitle>
            <Paragraph>
              Ces litiges peuvent entraîner des conséquences juridiques graves,
              notamment des amendes, des arrêts d`activités, ou des poursuites
              judiciaires.
            </Paragraph>
          </section>
          <section data-aos="fade-up" data-aos-delay="900">
            <Subtitle>3. Les Stratégies de Défense et de Résolution</Subtitle>
            <Paragraph>
              Il est essentiel d`évaluer les risques juridiques et de chercher à
              résoudre les conflits de manière stratégique, en privilégiant la
              médiation ou les solutions amiables.
            </Paragraph>
          </section>
        </ContentWrapper>
      </BackgroundContainer>
    </div>
  );
};

export default Minier2;
