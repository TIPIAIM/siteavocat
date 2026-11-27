import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import styled from "styled-components";
import { Link } from "react-router-dom";
import { ArrowUp, FileText, Mail, MapPin, Phone, Scale, Shield, X } from "lucide-react";

const bp = {
  tablet: 900,
  phone: 560,
};

export default function Footerr() {
  const [modalKey, setModalKey] = useState(null);
  const dialogRef = useRef(null);
  const bodyOverflowRef = useRef("");
  const previousFocusRef = useRef(null);

  const legalContent = useMemo(
    () => ({
      mentions: {
        title: "Mentions légales",
        icon: <Scale size={20} aria-hidden="true" />,
        content: (
          <>
            <p>
              <strong>Cabinet d&apos;Avocats AOD AVOCATS</strong>
            </p>
            <p>Société civile Professionnelle d&apos;Avocats</p>
            <p>Immatriculée au registre de commerce : GN.TCC.2022.B.14430</p>
            <Highlight>
              <p>
                <strong>Siège social</strong>
              </p>
              <p>
                Minière Cité 2ème Etage, Immeuble Yansané, Commune de Dixinn,
                Conakry, République de Guinée
              </p>
            </Highlight>
            <p>
              <strong>Directeur de la publication</strong>
            </p>
            <p>Maître Amadou DIALLO, Avocat au Barreau de Guinée</p>
            <p>
              <strong>Hébergement</strong>
            </p>
            <p>OVH SAS, 2 rue Kellermann - 59100 Roubaix - France</p>
            <p>
              <strong>Propriété intellectuelle</strong>
            </p>
            <p>
              Toute reproduction totale ou partielle, sans autorisation expresse,
              est interdite et constituerait une contrefaçon.
            </p>
          </>
        ),
      },
      confidentialite: {
        title: "Politique de confidentialité",
        icon: <Shield size={20} aria-hidden="true" />,
        content: (
          <>
            <p>
              Le Cabinet AOD AVOCATS protège vos données conformément à la loi :
              LOI N*L/2016/037/AN relative à la cybersécurité et à la protection
              des données à caractère personnel en République de Guinée.
            </p>
            <Highlight>
              <p>
                <strong>Collecte</strong>
              </p>
              <ul>
                <li>Nom, prénom, coordonnées professionnelles</li>
                <li>Informations relatives à votre demande juridique</li>
                <li>Données de navigation (cookies strictement nécessaires)</li>
              </ul>
            </Highlight>
            <p>
              <strong>Finalités</strong>
            </p>
            <ul>
              <li>Répondre à vos demandes</li>
              <li>Fournir nos services</li>
              <li>Respecter nos obligations légales et déontologiques</li>
            </ul>
          </>
        ),
      },
      conditions: {
        title: "Conditions générales",
        icon: <FileText size={20} aria-hidden="true" />,
        content: (
          <>
            <p>
              <strong>Article 1 - Objet</strong>
            </p>
            <p>
              Les présentes conditions régissent l&apos;utilisation du site et
              des services du Cabinet AOD AVOCATS.
            </p>
            <Highlight>
              <p>
                <strong>Article 2 - Consultation</strong>
              </p>
              <p>
                Les informations du site ne constituent pas un conseil juridique.
                Une consultation formelle est nécessaire. Aucune relation
                avocat-client n’est créée par la simple consultation du site.
              </p>
            </Highlight>
            <p>
              <strong>Litiges</strong>
            </p>
            <p>
              Les parties privilégient une solution amiable avant toute action.
              Compétence : tribunaux de Conakry.
            </p>
          </>
        ),
      },
    }),
    []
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
            <BrandName>AOD AVOCATS</BrandName>
            <BrandTag>Cabinet d’avocats à Conakry</BrandTag>
            <BrandText>
              Conseil juridique, contentieux et accompagnement des entreprises.
            </BrandText>
          </BrandColumn>

          <Column>
            <Title>Le cabinet</Title>
            <NavList aria-label="Navigation de pied de page">
              <li>
                <FooterLink to="/savoir-faire">Savoir-faire</FooterLink>
              </li>
              <li>
                <FooterLink to="/nosexpertises">Expertises</FooterLink>
              </li>
              <li>
                <FooterLink to="/apropos">À propos</FooterLink>
              </li>
              <li>
                <FooterLink to="/equipe-cabinet">Équipe</FooterLink>
              </li>
              <li>
                <FooterLink to="/contact">Contact</FooterLink>
              </li>
            </NavList>
          </Column>

          <Column>
            <Title>Coordonnées</Title>
            <ContactLine>
              <MapPin size={17} aria-hidden="true" />
              <address>
                Minière Cité 2ème Etage, Immeuble Yansané, Commune de Dixinn,
                Conakry, République de Guinée
              </address>
            </ContactLine>
            <ContactLine>
              <Phone size={17} aria-hidden="true" />
              <a href="tel:+224622253536">+224 622 253 536</a>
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
            <Title>Informations légales</Title>
            <LegalList>
              <li>
                <LegalButton onClick={() => openModal("mentions")}>
                  Mentions légales
                </LegalButton>
              </li>
              <li>
                <LegalButton onClick={() => openModal("confidentialite")}>
                  Politique de confidentialité
                </LegalButton>
              </li>
              <li>
                <LegalButton onClick={() => openModal("conditions")}>
                  Conditions générales
                </LegalButton>
              </li>
            </LegalList>
          </Column>
        </Grid>

        <BottomBar>
          <Copyright>
            © {new Date().getFullYear()} AOD AVOCATS. Tous droits réservés.
          </Copyright>
          <BackToTop
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            Retour en haut <ArrowUp size={15} aria-hidden="true" />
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
              aria-label="Fermer"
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
  background: var(--aod-gold);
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
  color: var(--aod-gold);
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
    color: var(--aod-gold);
  }

  &:focus-visible {
    border-radius: 2px;
    outline: 2px solid var(--aod-gold);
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
    color: var(--aod-gold);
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
      color: var(--aod-gold);
    }

    &:focus-visible {
      border-radius: 2px;
      outline: 2px solid var(--aod-gold);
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
    color: var(--aod-gold);
  }

  &:focus-visible {
    border-radius: 2px;
    outline: 2px solid var(--aod-gold);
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
    color: var(--aod-gold);
  }

  &:focus-visible {
    border-radius: 2px;
    outline: 2px solid var(--aod-gold);
    outline-offset: 3px;
  }

  svg {
    color: var(--aod-gold);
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
  border-top: 3px solid var(--aod-gold);
  border-radius: 0.35rem;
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
  border-radius: 0.25rem;
  background: #fff;
  color: var(--aod-navy);
  cursor: pointer;

  &:hover {
    border-color: var(--aod-gold);
    background: var(--aod-surface);
  }

  &:focus-visible {
    outline: 3px solid var(--aod-gold);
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
    color: #92741d;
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
  border-left: 3px solid var(--aod-gold);
  background: var(--aod-surface);
`;
