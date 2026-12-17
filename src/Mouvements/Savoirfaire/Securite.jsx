import styled from "styled-components";
import AOS from "aos";
import "aos/dist/aos.css"; // Importation du CSS pour AOS
 import { images } from "../../assets/images";
 import { useLanguage } from "../../LanguageContext";

// Chargement différé du composant Penal2
 
// Initialisation de AOS
AOS.init({
  duration: 1000,
  once: false,
});

// Styles
const PageWrapper = styled.section`
  position: relative;
  background-image: url(${images.logoAODnoir} );
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 1rem;

  /* Masque semi-transparent */
  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.7);
    z-index: 1;
  }

  @media (max-width: 768px) {
    background-attachment: scroll;
  }
`;

const ContentContainer = styled.article`
  position: relative;
  max-width: 900px;
  z-index: 10;
  padding: 4rem 2rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  color: white;

  @media (max-width: 768px) {
    padding: 2rem 1rem;
  }
`;

const Title = styled.h2`
  font-size: 2.5rem;
  font-weight: bold;
  color: #4ea8ff;
  margin-bottom: 2rem;
  padding: 1.5rem;
  border-left: 4px solid #e2e8f0;

  @media (max-width: 768px) {
    font-size: 2rem;
  }

  @media (max-width: 480px) {
    font-size: 1.8rem;
  }
`;

const Section = styled.section`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  margin-bottom: 2rem;
  gap: 2rem;
  padding: 1.5rem;
  border-right: 1px solid #0077b6;
  background-color: rgba(0, 0, 0, 0.6);
  border-radius: var(--aod-radius);

  @media (max-width: 768px) {
    flex-direction: column;
    padding: 1rem;
  }
`;

const TextContainer = styled.div`
  flex: 1;
  transition: transform 0.2s ease;

  &:hover {
    transform: translateX(5px);
  }

  @media (max-width: 768px) {
    flex: none;
  }
`;

const Image = styled.img`
  width: 50%;
  height: auto;
  border-radius: var(--aod-radius);
  object-fit: cover;
  max-width: 600px;
  box-shadow: 0 4px 1px #0077b6;
  transition: transform 0.3s ease;

  &:hover {
    transform: scale(1.05);
  }

  @media (max-width: 768px) {
    width: 100%;
    max-width: 100%;
  }
`;

const Subtitle = styled.h2`
  font-size: 2rem;
  font-weight: 600;
  color: #00b4d8;
  margin-bottom: 1rem;
  position: relative;

  &::before {
    content: "";
    position: absolute;
    left: -20px;
    top: 50%;
    transform: translateY(-50%);
    width: 6px;
    height: 100%;
    background-color: #2c5282;
  }

  @media (max-width: 768px) {
    font-size: 1.75rem;
  }

  @media (max-width: 480px) {
    font-size: 1.5rem;
  }
`;

const Paragraph = styled.p`
  font-size: 1.125rem;
  color: #caf0f8;
  line-height: 1.8;
  margin-bottom: 1rem;
  text-align: left;

  @media (max-width: 768px) {
    font-size: 1rem;
  }

  @media (max-width: 480px) {
    font-size: 0.95rem;
  }
`;

const List = styled.ul`
  list-style-type: disc;
  padding-left: 1rem;
  text-align: left;
`;

const ListItem = styled.li`
  font-size: 1.125rem;
  color: #90e0ef;
  margin-bottom: 0.5rem;

  &::before {
    content: "✔";
    color: #caf0f8;
    font-size: 1.2rem;
    margin-right: 0.5rem;
  }

  @media (max-width: 768px) {
    font-size: 1rem;
  }
`;

const ExternalLink = styled.a`
  color: #90e0ef;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;

const Securite = () => {
  const { language } = useLanguage();
  const english = language === "en";
  return (
    <PageWrapper>
      <ContentContainer>
        <Title data-aos="fade-down">{english ? "Social protection" : "La Sécurité"}</Title>

        <Section data-aos="fade-up">
          <Image src={images.securitesocial} alt={english ? "Workplace social protection" : "Illustration"} />
          <TextContainer>
            <Paragraph>
              {english ? "Learn more about how social security and employment law interact to protect workers’ wellbeing. For further information, consult " : <>Découvrez en détail comment la sécurité sociale et le droit du
              travail interagissent pour garantir le bien-être des travailleurs.
              Pour plus d’informations, consultez{" "}
              </>}
              <ExternalLink
                href="https://journals.openedition.org/rdctss/"
                target="_blank"
                rel="noopener noreferrer"
              >
                +
              </ExternalLink>
              .
            </Paragraph>
          </TextContainer>
        </Section>

        <Section data-aos="fade-up">
          <Subtitle>{english ? "1. Social security" : "1. La Sécurité Sociale"}</Subtitle>
          <Paragraph>
            {english ? "Social security is a public system designed to protect people against certain social risks, such as illness, workplace accidents, old age, family needs and unemployment. It is funded by social contributions paid by employers and employees." : <>La sécurité sociale est un système public qui vise à protéger les
            individus contre certains risques sociaux, tels que la maladie, les
            accidents du travail, la vieillesse, la famille et le chômage. Elle
            est financée par des cotisations sociales payées par les employeurs
            et les employés.</>}
          </Paragraph>
          <Paragraph>
            <strong>{english ? "Main risks covered:" : "Principaux risques couverts :"}</strong>
          </Paragraph>
          <List>
            <ListItem>
              {english ? "Illness: reimbursement of medical treatment, hospital care and related costs." : "Maladie : remboursements des soins médicaux, hospitalisation, etc."}
            </ListItem>
            <ListItem>
              {english ? "Workplace accidents and occupational diseases: compensation for accidents occurring at work or illnesses related to work." : <>Accidents du travail et maladies professionnelles : compensation
              des accidents survenus dans le cadre professionnel ou des maladies
              liées au travail.</>}
            </ListItem>
            <ListItem>
              {english ? "Retirement: a pension system intended to provide income after a person’s working life." : <>Retraite : le système de pensions pour garantir un revenu après la
              fin de la vie professionnelle.
              </>}
            </ListItem>
            <ListItem>
              {english ? "Unemployment: benefits paid to people seeking work." : "Chômage : allocations versées aux travailleurs en recherche d’emploi."}
            </ListItem>
            <ListItem>
              {english ? "Family: benefits for families with children, such as child benefit." : "Famille : prestations pour les familles avec enfants, comme les allocations familiales."}
            </ListItem>
          </List>
        </Section>

        <Section data-aos="fade-up">
          <Subtitle>{english ? "2. Employment law" : "2. Le Droit du Travail"}</Subtitle>
          <Paragraph>
            {english ? "Employment law governs relationships between employers and employees. It aims to balance the parties’ respective positions by protecting employees’ rights while enabling employers to conduct their business." : <>Le droit du travail est la branche du droit qui régit les relations
            entre employeurs et employés. Il vise à équilibrer les rapports de
            pouvoir entre les deux parties en protégeant les droits des salariés
            tout en permettant aux employeurs d’exercer leur activité.</>}
          </Paragraph>
          <Paragraph>
            <strong>
              {english ? "Key areas of employment law include:" : "Les principaux domaines du droit du travail incluent :"}
            </strong>
          </Paragraph>
          <List>
            <ListItem>
              {english ? "Employment contracts: they set out the obligations of employers and employees, including how the contract may end." : <>Le contrat de travail : il encadre les obligations de l’employeur
              et de l’employé, les modalités de rupture du contrat, etc.
              </>}
            </ListItem>
            <ListItem>
              {english ? "Working conditions: including working hours, workplace safety, compliance with hygiene standards and equality at work." : <>Les conditions de travail : cela inclut la durée du travail, la
              sécurité sur le lieu de travail, le respect des normes d’hygiène,
              et l’égalité professionnelle.</>}
            </ListItem>
            <ListItem>
              {english ? "Leave and breaks: employment law provides for certain types of leave (paid leave, maternity leave, paternity leave and others) and rest periods." : <>Les congés et les pauses : le droit du travail garantit un certain
              nombre de congés (congé payé, congé maternité, congé paternité,
              etc.) et le respect des périodes de repos.
              </>}
            </ListItem>
            <ListItem>
              {english ? "Trade unions and employee representation: it protects freedom of association and the right to strike." : <>Les syndicats et la représentation du personnel : il protège la
              liberté syndicale et garantit le droit de grève.
              </>}
            </ListItem>
            <ListItem>
              {english ? "Collective bargaining: collective agreements can establish additional or sector-specific rights for employees." : <>La négociation collective : les conventions collectives permettent
              de définir des droits supplémentaires ou spécifiques aux employés
              d’un secteur donné.
              </>}
            </ListItem>
          </List>
        </Section>

        <Section data-aos="fade-up">
          <Subtitle>
            {english ? "3. How social security and employment law interact" : "3. Interaction entre la Sécurité Sociale et le Droit du Travail"}
          </Subtitle>
          <Paragraph>
            {english ? "These two areas are closely connected and interact in several ways:" : <>Les deux domaines sont intimement liés et interagissent de manière
            complexe :
            </>}
          </Paragraph>
          <List>
            <ListItem>
              {english ? "Employee protection: social security protects workers against social risks (illness, workplace accidents and unemployment), while employment law supports fair and safe working conditions." : <>Protection des salariés : La sécurité sociale protège les
              travailleurs contre les risques sociaux (maladie, accidents du
              travail, chômage), tandis que le droit du travail assure des
              conditions de travail justes et sécurisées.</>}
            </ListItem>
            <ListItem>
              {english ? "Workplace accidents: employment law sets safety rules to prevent accidents, while social security helps cover medical costs and pay benefits if an accident occurs." : <>Accidents du travail : Le droit du travail définit les règles de
              sécurité à suivre pour éviter les accidents, tandis que la
              sécurité sociale intervient pour couvrir les frais médicaux et
              verser des indemnités en cas d’accident.</>}
            </ListItem>
            <ListItem>
              {english ? "Unemployment: employees who lose their jobs may receive unemployment benefits through the social security system, while eligibility requirements are governed by employment law." : <>Chômage : Les salariés perdant leur emploi bénéficient d’une
              indemnisation par l’intermédiaire de l’assurance chômage, qui fait
              partie du système de sécurité sociale, mais les conditions d’accès
              à ces indemnités sont encadrées par le droit du travail.
              </>}
            </ListItem>
          </List>
        </Section>

        <Section data-aos="fade-up">
          <Subtitle>{english ? "In summary" : "En somme"}</Subtitle>
          <Paragraph>
            {english ? "In summary, social security and employment law are two essential parts of the social protection system. Social security protects workers against social risks, while employment law supports fair and equitable working conditions. Together, they contribute to workers’ safety, stability and wellbeing in society." : <>En résumé, la sécurité sociale et le droit du travail sont deux
            éléments essentiels du système de protection sociale. Tandis que la
            sécurité sociale protège les travailleurs contre les risques
            sociaux, le droit du travail garantit des conditions de travail
            justes et équitables. Les deux sont complémentaires et assurent la
            sécurité, la stabilité et le bien-être des travailleurs dans la
            société.</>}
          </Paragraph>
        </Section>
      </ContentContainer>
    </PageWrapper>
  );
};

export default Securite;
