import React, { Suspense, useEffect } from "react";
import styled from "styled-components";
import AOS from "aos";
import "aos/dist/aos.css"; // Importation du CSS pour AOS
import { images } from "../../assets/images";
import { useLanguage } from "../../LanguageContext";
 
// Chargement différé du composant Securite
const Securite = React.lazy(() => import("./Securite"));

// Styles
const BackgroundContainer = styled.section`
  position: relative;
  min-width: 0;
`;

const Overlay = styled.div`
  display: none;
`;

const ContentContainer = styled.article`
  padding: 0 0 1.5rem;
`;

const Paragraph = styled.p`
  font-size: 1rem;
  line-height: 1.8;
  color: #465e73;
  margin-bottom: 1.5rem;
`;

const FallbackContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background-color: #022026; /* Fond bleu */
`;

const FallbackLogo = styled.img`
  width: 150px;
  height: 150px;
  animation: pulse 1.5s infinite;

  @keyframes pulse {
    0% {
      transform: scale(1);
    }
    50% {
      transform: scale(1.1);
    }
    100% {
      transform: scale(1);
    }
  }
`;

export default function TravSecuritee() {
  const { language } = useLanguage();
  const english = language === "en";
  // Initialisation de AOS
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
    });
  }, []);

  return (
    <div>
      <BackgroundContainer>
        {/* Suspense pour le chargement différé de Securite */}
        <Suspense
          fallback={
            <FallbackContainer>
              <FallbackLogo src={images.tiptamcode} alt={english ? "Loading" : "TIPTAMCode"} />
            </FallbackContainer>
          }
        >
          <Overlay data-aos-delay="500" />
          <ContentContainer>
            <Paragraph data-aos="fade-up">
              {english ? "We keep abreast of changes in laws relating to workplace safety and social security. This enables us to offer legal solutions suited to your circumstances and current requirements." : <>Nous restons constamment à jour sur les évolutions des lois
              relatives à la sécurité au travail et à la sécurité sociale. Cela
              nous permet de vous offrir des solutions juridiques adaptées et
              efficaces, répondant aux normes en vigueur.</>}
            </Paragraph>

            <Paragraph data-aos="fade-up">
              {english ? "Our firm helps employers comply with health and safety and social protection regulations while minimising legal risks. For employees, we work to ensure your rights are respected, whether concerning sick leave, benefits or pensions." : <>Notre cabinet aide les employeurs à se conformer aux
              réglementations en matière de sécurité et de protection sociale
              tout en minimisant les risques juridiques. Pour les salariés, nous
              nous assurons que vos droits soient respectés, qu’il s’agisse de
              congés maladie, d’indemnités ou de pensions.
              </>}
            </Paragraph>

            <Paragraph data-aos="fade-up">
              {english ? "By choosing us, you engage a committed, capable firm focused on protecting your rights. Trust our expertise to resolve disputes, safeguard your legal position and manage social security matters effectively. Contact us today for a consultation tailored to your circumstances and let us support you with care." : <>En nous choisissant, vous optez pour un cabinet engagé, compétent
              et soucieux de protéger vos droits. Faites confiance à notre
              savoir-faire pour résoudre vos litiges, assurer votre sécurité
              juridique et garantir une gestion efficace de vos affaires en
              matière de sécurité sociale. Contactez-nous dès aujourd’hui pour
              une consultation personnalisée et laissez-nous vous accompagner
              avec excellence.</>}
            </Paragraph>
          </ContentContainer>

          <Securite />
        </Suspense>
      </BackgroundContainer>
    </div>
  );
}
