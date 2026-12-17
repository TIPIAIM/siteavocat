import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import styled from "styled-components";
import { Link } from "react-router-dom";
import { ArrowUp, Clock, FileText, Mail, MapPin, Phone, Scale, Shield, X } from "lucide-react";
import { BUSINESS_INFO } from "../../seoConfig";
import { useLanguage } from "../../LanguageContext";

const bp = {
  tablet: 900,
  phone: 560,
};

export default function Footerr() {
  const { language, t } = useLanguage();
  const businessAddress = BUSINESS_INFO.address;
  const businessHours =
    language === "en" ? BUSINESS_INFO.hoursEn : BUSINESS_INFO.hours;
  const [modalKey, setModalKey] = useState(null);
  const dialogRef = useRef(null);
  const bodyOverflowRef = useRef("");
  const previousFocusRef = useRef(null);

  const legalContent = useMemo(
    () => ({
      mentions: {
        title: t("Mentions légales", "Legal notice"),
        icon: <Scale size={20} aria-hidden="true" />,
        content: (
          <>
            <p>
              <strong>{t("Cabinet d'Avocats", "Law firm")} {BUSINESS_INFO.name}</strong>
            </p>
            <p>{t("Société civile Professionnelle d'Avocats", "Professional civil law partnership")}</p>
            <p>{t("Immatriculée au registre de commerce : GN.TCC.2022.B.14430", "Registered with the Commercial Register: GN.TCC.2022.B.14430")}</p>
            <Highlight>
              <p>
                <strong>{t("Siège social", "Registered office")}</strong>
              </p>
              <p>
                {businessAddress}
              </p>
            </Highlight>
            <p>
              <strong>{t("Directeur de la publication", "Publication director")}</strong>
            </p>
            <p>{t("Maître Amadou DIALLO, Avocat au Barreau de Guinée", "Maître Amadou DIALLO, lawyer admitted to the Guinean Bar")}</p>
            <p>
              <strong>{t("Hébergement", "Hosting")}</strong>
            </p>
            <p>OVH SAS, 2 rue Kellermann - 59100 Roubaix - France</p>
            <p>
              <strong>{t("Propriété intellectuelle", "Intellectual property")}</strong>
            </p>
            <p>
              {t("Toute reproduction totale ou partielle, sans autorisation expresse, est interdite et constituerait une contrefaçon.", "Any reproduction, in whole or in part, without express authorisation is prohibited and would constitute an infringement.")}
            </p>
          </>
        ),
      },
      confidentialite: {
        title: t("Politique de confidentialité", "Privacy policy"),
        icon: <Shield size={20} aria-hidden="true" />,
        content: (
          <>
            <p>
              {t("Le Cabinet AOD AVOCATS protège vos données conformément à la loi : LOI N*L/2016/037/AN relative à la cybersécurité et à la protection des données à caractère personnel en République de Guinée.", "AOD AVOCATS protects your data in accordance with Law No. L/2016/037/AN on cybersecurity and the protection of personal data in the Republic of Guinea.")}
            </p>
            <Highlight>
              <p>
                <strong>{t("Collecte", "Collection")}</strong>
              </p>
              <ul>
                <li>{t("Nom, prénom, coordonnées professionnelles", "Name, first name and professional contact details")}</li>
                <li>{t("Informations relatives à votre demande juridique", "Information relating to your legal enquiry")}</li>
                <li>{t("Données de navigation (cookies strictement nécessaires)", "Browsing data (strictly necessary cookies)")}</li>
                <li>{t("Préférence linguistique enregistrée dans le stockage local du navigateur afin de mémoriser votre choix.", "Language preference stored in browser local storage to remember your choice.")}</li>
              </ul>
            </Highlight>
            <p>
              <strong>{t("Finalités", "Purposes")}</strong>
            </p>
            <ul>
              <li>{t("Répondre à vos demandes", "Responding to your enquiries")}</li>
              <li>{t("Fournir nos services", "Providing our services")}</li>
              <li>{t("Respecter nos obligations légales et déontologiques", "Meeting our legal and professional obligations")}</li>
            </ul>
          </>
        ),
      },
      conditions: {
        title: t("Conditions générales", "Terms and conditions"),
        icon: <FileText size={20} aria-hidden="true" />,
        content: (
          <>
            <p>
              <strong>{t("Article 1 - Objet", "Article 1 - Purpose")}</strong>
            </p>
            <p>
              {t("Les présentes conditions régissent l'utilisation du site et des services du Cabinet AOD AVOCATS.", "These terms govern the use of this website and the services of AOD AVOCATS.")}
            </p>
            <Highlight>
              <p>
                <strong>{t("Article 2 - Consultation", "Article 2 - Consultation")}</strong>
              </p>
              <p>
                {t("Les informations du site ne constituent pas un conseil juridique. Une consultation formelle est nécessaire. Aucune relation avocat-client n’est créée par la simple consultation du site.", "The information on this website does not constitute legal advice. A formal consultation is required. Merely viewing this website does not create a lawyer-client relationship.")}
              </p>
            </Highlight>
            <p>
              <strong>{t("Litiges", "Disputes")}</strong>
            </p>
            <p>
              {t("Les parties privilégient une solution amiable avant toute action. Compétence : tribunaux de Conakry.", "The parties should seek an amicable resolution before taking action. Jurisdiction: the courts of Conakry.")}
            </p>
          </>
        ),
      },
    }),
    [businessAddress, t]
  );

  const closeModal = useCallback(() => setModalKey(null), []);

  const openModal = (key) => {
    bodyOverflowRef.current = document.body.style.overflow;
    previousFocusRef.current = document.activeElement;
    setModalKey(key);
  };

  useEffect(() => {
    if (!modalKey) return undefined;

    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => dialogRef.current?.focus(), 0);
    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeModal();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = bodyOverflowRef.current;
      previousFocusRef.current?.focus?.();
    };
  }, [closeModal, modalKey]);

  const current = modalKey ? legalContent[modalKey] : null;

  return (
    <FooterContainer>
      <TopLine aria-hidden="true" />
      <Inner>
        <Grid>
          <BrandColumn>
            <BrandName>{BUSINESS_INFO.name}</BrandName>
            <BrandTag>{t("Cabinet d’avocats à Conakry", "Law firm in Conakry")}</BrandTag>
            <BrandText>
              {t("Conseil juridique, contentieux et accompagnement des entreprises.", "Legal advice, dispute resolution and business support.")}
            </BrandText>
          </BrandColumn>

          <Column>
            <Title>{t("Le cabinet", "The firm")}</Title>
            <NavList aria-label={t("Navigation de pied de page", "Footer navigation")}>
              <li>
                <FooterLink to="/savoir-faire">{t("Savoir-faire", "Our expertise")}</FooterLink>
              </li>
              <li>
                <FooterLink to="/nosexpertises">{t("Expertises", "Areas of expertise")}</FooterLink>
              </li>
              <li>
                <FooterLink to="/apropos">{t("À propos", "About us")}</FooterLink>
              </li>
              <li>
                <FooterLink to="/equipe-cabinet">{t("Équipe", "Team")}</FooterLink>
              </li>
              <li>
                <FooterLink to="/contact">Contact</FooterLink>
              </li>
            </NavList>
          </Column>

          <Column>
            <Title>{t("Coordonnées", "Contact details")}</Title>
            <ContactLine>
              <MapPin size={17} aria-hidden="true" />
              <address>{businessAddress}</address>
            </ContactLine>
            <ContactLine>
              <Phone size={17} aria-hidden="true" />
              <a href={BUSINESS_INFO.phoneHref}>{BUSINESS_INFO.phone}</a>
            </ContactLine>
            <ContactLine>
              <Clock size={17} aria-hidden="true" />
              <span>{businessHours}</span>
            </ContactLine>
            <ContactLine>
              <Mail size={17} aria-hidden="true" />
              <EmailStack>
                <a href="mailto:amadou.diallo@aod-avocats.com">
                  amadou.diallo@aod-avocats.com
                </a>
                <a href="mailto:aodialloavocat@gmail.com">
                  aodialloavocat@gmail.com
                </a>
              </EmailStack>
            </ContactLine>
          </Column>

          <Column>
            <Title>{t("Informations légales", "Legal information")}</Title>
            <LegalList>
              <li>
                <LegalButton onClick={() => openModal("mentions")}>
                  {t("Mentions légales", "Legal notice")}
                </LegalButton>
              </li>
              <li>
                <LegalButton onClick={() => openModal("confidentialite")}>
                  {t("Politique de confidentialité", "Privacy policy")}
                </LegalButton>
              </li>
              <li>
                <LegalButton onClick={() => openModal("conditions")}>
                  {t("Conditions générales", "Terms and conditions")}
                </LegalButton>
              </li>
            </LegalList>
          </Column>
        </Grid>

        <BottomBar>
          <Copyright>
            © {new Date().getFullYear()} AOD AVOCATS. {t("Tous droits réservés.", "All rights reserved.")}
          </Copyright>
          <BackToTop
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            {t("Retour en haut", "Back to top")} <ArrowUp size={15} aria-hidden="true" />
          </BackToTop>
        </BottomBar>
      </Inner>

      {current && (
        <Overlay onClick={closeModal}>
          <Dialog
            role="dialog"
            aria-modal="true"
            aria-labelledby="footer-dialog-title"
            tabIndex={-1}
            ref={dialogRef}
            onClick={(event) => event.stopPropagation()}
          >
            <CloseButton
              type="button"
              onClick={closeModal}
              aria-label={t("Fermer", "Close")}
            >
              <X size={18} />
            </CloseButton>
            <DialogTitle id="footer-dialog-title">
              {current.icon}
              {current.title}
            </DialogTitle>
            <DialogBody>{current.content}</DialogBody>
          </Dialog>
        </Overlay>
      )}
    </FooterContainer>
  );
}

const FooterContainer = styled.footer`
  position: relative;
  padding: 3rem 0 1.25rem;
  background: #102a43;
  color: rgba(255, 255, 255, 0.82);
`;

const TopLine = styled.div`
  position: absolute;
  inset: 0 0 auto;
  height: 2px;
  background: var(--aod-accent);
`;

const Inner = styled.div`
  width: min(var(--aod-content-width), calc(100% - 2.5rem));
  margin: 0 auto;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1.15fr 0.8fr 1.3fr 1fr;
  gap: clamp(1.5rem, 3vw, 3rem);

  @media (max-width: ${bp.tablet}px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    row-gap: 2rem;
  }

  @media (max-width: ${bp.phone}px) {
    grid-template-columns: 1fr;
    gap: 1.75rem;
  }
`;

const BrandColumn = styled.section`
  min-width: 0;
`;

const BrandName = styled.h2`
  margin: 0;
  color: #fff;
  font-family: var(--aod-display);
  font-size: 1.35rem;
  font-weight: 700;
  letter-spacing: 0.04em;
`;

const BrandTag = styled.p`
  margin: 0.45rem 0 0;
  color: var(--aod-accent);
  font-size: 0.86rem;
  font-weight: 650;
`;

const BrandText = styled.p`
  max-width: 33ch;
  margin: 1rem 0 0;
  color: rgba(255, 255, 255, 0.74);
  font-size: 0.87rem;
  line-height: 1.7;
`;

const Column = styled.section`
  min-width: 0;
`;

const Title = styled.h3`
  margin: 0 0 1rem;
  color: #fff;
  font-family: var(--aod-body);
  font-size: 0.9rem;
  font-weight: 750;
  letter-spacing: 0.015em;
`;

const NavList = styled.ul`
  display: grid;
  gap: 0.55rem;
  margin: 0;
  padding: 0;
  list-style: none;
`;

const FooterLink = styled(Link)`
  color: rgba(255, 255, 255, 0.72);
  font-size: 0.85rem;
  text-decoration: none;
  transition: color 140ms ease;

  &:hover {
    color: var(--aod-accent);
  }

  &:focus-visible {
    border-radius: var(--aod-radius);
    outline: 2px solid var(--aod-accent);
    outline-offset: 3px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

const ContactLine = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 0.65rem;
  margin-bottom: 0.75rem;
  color: rgba(255, 255, 255, 0.74);
  font-size: 0.82rem;
  line-height: 1.6;

  svg {
    flex: 0 0 auto;
    margin-top: 0.12rem;
    color: var(--aod-accent);
  }

  address {
    font-style: normal;
  }

  a {
    overflow-wrap: anywhere;
    color: inherit;
    text-decoration: none;
    transition: color 140ms ease;

    &:hover {
      color: var(--aod-accent);
    }

    &:focus-visible {
      border-radius: var(--aod-radius);
      outline: 2px solid var(--aod-accent);
      outline-offset: 3px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    a {
      transition: none;
    }
  }
`;

const EmailStack = styled.span`
  display: grid;
  gap: 0.35rem;
  min-width: 0;
`;

const LegalList = styled.ul`
  display: grid;
  justify-items: start;
  gap: 0.65rem;
  margin: 0;
  padding: 0;
  list-style: none;
`;

const LegalButton = styled.button`
  padding: 0;
  border: 0;
  background: transparent;
  color: rgba(255, 255, 255, 0.72);
  cursor: pointer;
  font: inherit;
  font-size: 0.82rem;
  text-align: left;
  transition: color 140ms ease;

  &:hover {
    color: var(--aod-accent);
  }

  &:focus-visible {
    border-radius: var(--aod-radius);
    outline: 2px solid var(--aod-accent);
    outline-offset: 3px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

const BottomBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-top: 2.5rem;
  padding-top: 1rem;
  border-top: 1px solid rgba(255, 255, 255, 0.16);

  @media (max-width: ${bp.phone}px) {
    align-items: flex-start;
    flex-direction: column-reverse;
    gap: 0.75rem;
    margin-top: 1.75rem;
  }
`;

const Copyright = styled.p`
  margin: 0;
  color: rgba(255, 255, 255, 0.62);
  font-size: 0.75rem;
`;

const BackToTop = styled.button`
  display: inline-flex;
  min-height: 2.25rem;
  align-items: center;
  gap: 0.45rem;
  padding: 0.25rem 0;
  border: 0;
  background: transparent;
  color: rgba(255, 255, 255, 0.72);
  cursor: pointer;
  font: inherit;
  font-size: 0.78rem;
  transition: color 140ms ease;

  &:hover {
    color: var(--aod-accent);
  }

  &:focus-visible {
    border-radius: var(--aod-radius);
    outline: 2px solid var(--aod-accent);
    outline-offset: 3px;
  }

  svg {
    color: var(--aod-accent);
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

const Overlay = styled.div`
  position: fixed;
  z-index: 9999;
  inset: 0;
  display: grid;
  place-items: center;
  padding: 1rem;
  background: rgba(7, 21, 34, 0.78);
`;

const Dialog = styled.div`
  position: relative;
  width: min(52rem, 100%);
  max-height: min(88vh, 52rem);
  overflow: auto;
  padding: clamp(1.25rem, 3vw, 2rem);
  border-top: 3px solid var(--aod-accent);
  border-radius: var(--aod-radius);
  background: #fff;
  box-shadow: 0 1.25rem 3rem rgba(0, 0, 0, 0.28);
  color: var(--aod-ink);

  &:focus {
    outline: none;
  }
`;

const CloseButton = styled.button`
  position: absolute;
  top: 0.8rem;
  right: 0.8rem;
  display: grid;
  width: 2.5rem;
  height: 2.5rem;
  place-items: center;
  border: 1px solid var(--aod-border);
  border-radius: var(--aod-radius);
  background: #fff;
  color: var(--aod-navy);
  cursor: pointer;

  &:hover {
    border-color: var(--aod-accent);
    background: var(--aod-surface);
  }

  &:focus-visible {
    outline: 3px solid var(--aod-accent);
    outline-offset: 2px;
  }
`;

const DialogTitle = styled.h2`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  margin: 0 3rem 1.25rem 0;
  color: var(--aod-navy);
  font-size: 1.4rem;

  svg {
    flex: 0 0 auto;
    color: #3492D0;
  }
`;

const DialogBody = styled.div`
  color: #45596d;
  font-size: 0.92rem;
  line-height: 1.75;

  p {
    margin: 0 0 0.75rem;
  }

  ul {
    margin: 0.5rem 0 0.75rem;
    padding-left: 1.25rem;
  }

  li + li {
    margin-top: 0.3rem;
  }

  strong {
    color: var(--aod-navy);
  }
`;

const Highlight = styled.div`
  margin: 0.9rem 0 1rem;
  padding: 0.9rem 1rem;
  border-left: 3px solid var(--aod-accent);
  background: var(--aod-surface);
`;
