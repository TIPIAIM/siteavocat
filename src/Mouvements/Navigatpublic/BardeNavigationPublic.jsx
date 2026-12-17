import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";
import PropTypes from "prop-types";
import { Menu as MenuIcon, X as CloseIcon } from "lucide-react";
import { images } from "../../assets/images";
import { useLanguage } from "../../LanguageContext";

const navigationGroups = [
  {
    id: "services",
    label: "Savoir-faire",
    labelEn: "Services",
    links: [
      { href: "/savoir-faire", label: "Vue d’ensemble", labelEn: "Overview" },
      { href: "/assistance-juridique", label: "Assistance juridique", labelEn: "Legal assistance" },
      { href: "/audit", label: "Audit juridique", labelEn: "Legal audit" },
      { href: "/contentieux", label: "Contentieux", labelEn: "Litigation" },
      { href: "/conseil", label: "Conseil juridique", labelEn: "Legal counsel" },
    ],
  },
  {
    id: "expertises",
    label: "Expertises",
    labelEn: "Practice areas",
    links: [
      { href: "/nosexpertises", label: "Nos expertises", labelEn: "Our practice areas" },
      { href: "/fiscalitee", label: "Droit fiscal", labelEn: "Tax law" },
      { href: "/affairee", label: "Droit des affaires", labelEn: "Business law" },
      { href: "/minierr", label: "Droit minier et environnement", labelEn: "Mining and environmental law" },
      { href: "/travail", label: "Droit du travail et sécurité sociale", labelEn: "Employment and social security law" },
      { href: "/sport", label: "Droit du sport", labelEn: "Sports law" },
      { href: "/arbitrage", label: "Arbitrage et médiation", labelEn: "Arbitration and mediation" },
      { href: "/penall", label: "Défense pénale", labelEn: "Criminal defence" },
    ],
  },
  {
    id: "infos",
    label: "Contact et infos",
    labelEn: "Contact & information",
    links: [
      { href: "/article", label: "Blog", labelEn: "Insights" },
      { href: "/contact", label: "Contact", labelEn: "Contact" },
    ],
  },
];

const Nav = styled.nav`
  position: fixed;
  z-index: 1000;
  top: 0;
  left: 0;
  display: flex;
  width: 100%;
  min-height: 4.5rem;
  align-items: center;
  justify-content: space-between;
  padding: 0.6rem clamp(1rem, 4vw, 2.5rem);
  background: ${({ $isScrolled }) =>
    $isScrolled ? "rgba(16, 42, 67, 0.97)" : "rgba(16, 42, 67)"};
  box-shadow: ${({ $isScrolled }) =>
    $isScrolled ? "0 4px 14px rgba(0, 0, 0, 0.18)" : "none"};
  transition: background-color 180ms ease, box-shadow 180ms ease;
`;

const LogoLink = styled(Link)`
  z-index: 1101;
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;

  img {
    width: auto;
    height: 2.75rem;
  }
`;

const Menu = styled.div`
  display: flex;
  align-items: center;
  gap: 0.25rem;

  @media (max-width: 1100px) {
    position: fixed;
    z-index: 1100;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: stretch;
    justify-content: flex-start;
    gap: 0.25rem;
    overflow-y: auto;
    padding: 5.5rem 1rem 2rem;
    background: rgba(16, 42, 67, 0.99);
    opacity: ${({ $isOpen }) => ($isOpen ? 1 : 0)};
    pointer-events: ${({ $isOpen }) => ($isOpen ? "auto" : "none")};
    transform: translateX(${({ $isOpen }) => ($isOpen ? "0" : "100%")});
    visibility: ${({ $isOpen }) => ($isOpen ? "visible" : "hidden")};
    transition:
      transform 200ms ease,
      opacity 200ms ease,
      visibility 200ms ease;
  }
`;

const NavItem = styled.div`
  position: relative;
`;

const NavLink = styled(Link)`
  display: inline-flex;
  min-height: 2.75rem;
  align-items: center;
  justify-content: center;
  padding: 0.65rem 0.85rem;
  border-radius: var(--aod-radius);
  color: #fff;
  font-size: 1rem;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;

  &:hover,
  &[aria-current="page"] {
    background: rgba(52, 146, 208, 0.12);
    color: var(--aod-accent);
  }

  @media (max-width: 1100px) {
    width: 100%;
    min-height: 3rem;
    justify-content: flex-start;
    padding: 0.75rem 1rem;
    font-size: 1.1rem;
  }
`;

const GroupButton = styled.button`
  display: inline-flex;
  min-height: 2.75rem;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.65rem 0.85rem;
  border: 0;
  border-radius: var(--aod-radius);
  background: transparent;
  color: #fff;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 600;
  white-space: nowrap;

  &:hover,
  &[aria-expanded="true"] {
    background: rgba(52, 146, 208, 0.12);
    color: var(--aod-accent);
  }

  @media (max-width: 1100px) {
    width: 100%;
    min-height: 3rem;
    justify-content: space-between;
    padding: 0.75rem 1rem;
    font-size: 1.1rem;
  }
`;

const SubMenu = styled.div`
  position: absolute;
  top: calc(100% + 0.25rem);
  left: 0;
  display: ${({ $isOpen }) => ($isOpen ? "flex" : "none")};
  min-width: 14rem;
  flex-direction: column;
  padding: 0.4rem;
  border-radius: var(--aod-radius);
  background: #102a43;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);

  @media (max-width: 1100px) {
    position: static;
    min-width: 0;
    margin: 0 0.75rem 0.5rem;
    padding: 0.25rem;
    background: rgba(0, 0, 0, 0.18);
    box-shadow: none;
  }
`;

const SubNavLink = styled(Link)`
  display: block;
  padding: 0.7rem 0.8rem;
  border-radius: var(--aod-radius);
  color: #fff;
  font-size: 0.95rem;
  text-decoration: none;

  &:hover {
    background: rgba(52, 146, 208, 0.12);
    color: var(--aod-accent);
  }

  @media (max-width: 1100px) {
    padding: 0.75rem 1rem;
    font-size: 1rem;
  }
`;

const LanguageButton = styled.button`
  display: inline-flex;
  min-height: 2.75rem;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  margin-left: 0.35rem;
  padding: 0.55rem 0.8rem;
   border-radius: var(--aod-radius);
  background: rgba(16, 42, 67, 0.1);
  color: #fff;
  cursor: pointer;
  font: inherit;
  font-size: 0.86rem;
  font-weight: 700;
  transition: background-color 160ms ease, color 160ms ease;

  &:hover {
    background: var(--aod-accent);
    color: #102a43;
  }

  &:focus-visible {
    outline: 2px solid #fff;
    outline-offset: 3px;
  }

  @media (max-width: 1100px) {
    width: 100%;
    justify-content: flex-start;
    margin: 0.5rem 0 0;
    padding: 0.75rem 1rem;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

function LanguageFlag({ language }) {
  if (language === "fr") {
    return (
      <svg
        aria-hidden="true"
        focusable="false"
        width="24"
        height="16"
        viewBox="0 0 60 30"
      >
        <rect width="20" height="30" fill="#002395" />
        <rect x="20" width="20" height="30" fill="#fff" />
        <rect x="40" width="20" height="30" fill="#ed2939" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="24"
      height="16"
      viewBox="0 0 60 30"
    >
      <defs>
        <clipPath id="union-flag-clip">
          <rect width="60" height="30" />
        </clipPath>
      </defs>
      <g clipPath="url(#union-flag-clip)">
        <rect width="60" height="30" fill="#012169" />
        <path d="M0 0 60 30M60 0 0 30" stroke="#fff" strokeWidth="6" />
        <path d="M0 0 60 30M60 0 0 30" stroke="#c8102e" strokeWidth="2" />
        <path d="M30 0v30M0 15h60" stroke="#fff" strokeWidth="10" />
        <path d="M30 0v30M0 15h60" stroke="#c8102e" strokeWidth="6" />
      </g>
    </svg>
  );
}

LanguageFlag.propTypes = {
  language: PropTypes.oneOf(["fr", "en"]).isRequired,
};

const HamburgerButton = styled.button`
  z-index: 1101;
  display: none;
  width: 2.75rem;
  height: 2.75rem;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(255, 255, 255, 0.45);
  border-radius: var(--aod-radius);
  background: transparent;
  color: #fff;
  cursor: pointer;
  font-size: 1.6rem;
  line-height: 1;

  @media (max-width: 1100px) {
    display: inline-flex;
  }
`;

export default function BardeNavigationPublic() {
  const { language, toggleLanguage } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(
    () => typeof window !== "undefined" && window.scrollY > 0
  );
  const [openSubMenu, setOpenSubMenu] = useState(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 0);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        setOpenSubMenu(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  const closeMenu = () => {
    setIsMenuOpen(false);
    setOpenSubMenu(null);
  };

  return (
    <Nav
      $isScrolled={isScrolled}
      aria-label={language === "fr" ? "Navigation principale" : "Main navigation"}
    >
      <LogoLink
        to="/"
        onClick={closeMenu}
        aria-label={language === "fr" ? "AOD Avocats, accueil" : "AOD Avocats, home"}
      >
        <img src={images.aodblanc} alt="" />
      </LogoLink>
      <HamburgerButton
        type="button"
        aria-label={
          language === "fr"
            ? isMenuOpen ? "Fermer le menu" : "Ouvrir le menu"
            : isMenuOpen ? "Close menu" : "Open menu"
        }
        aria-expanded={isMenuOpen}
        aria-controls="primary-navigation"
        onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
      >
        {isMenuOpen ? (
          <CloseIcon aria-hidden="true" size={22} />
        ) : (
          <MenuIcon aria-hidden="true" size={22} />
        )}
      </HamburgerButton>
      <Menu id="primary-navigation" $isOpen={isMenuOpen}>
        <NavLink to="/" onClick={closeMenu}>
          {language === "fr" ? "Accueil" : "Home"}
        </NavLink>
        {navigationGroups.map((group) => {
          const isOpen = openSubMenu === group.id;
          const submenuId = `${group.id}-submenu`;

          return (
            <NavItem key={group.id}>
              <GroupButton
                type="button"
                aria-expanded={isOpen}
                aria-controls={submenuId}
                onClick={() =>
                  setOpenSubMenu((current) =>
                    current === group.id ? null : group.id
                  )
                }
              >
                {language === "fr" ? group.label : group.labelEn}
                <span aria-hidden="true">{isOpen ? "▲" : "▼"}</span>
              </GroupButton>
              <SubMenu id={submenuId} $isOpen={isOpen}>
                {group.links.map((link) => (
                  <SubNavLink key={link.href} to={link.href} onClick={closeMenu}>
                    {language === "fr" ? link.label : link.labelEn}
                  </SubNavLink>
                ))}
              </SubMenu>
            </NavItem>
          );
        })}
        <NavLink to="/equipe-cabinet" onClick={closeMenu}>
          {language === "fr" ? "Équipe" : "Our team"}
        </NavLink>
        <NavLink to="/apropos" onClick={closeMenu}>
          {language === "fr" ? "À propos" : "About"}
        </NavLink>
        <LanguageButton
          type="button"
          onClick={toggleLanguage}
          aria-pressed={language === "en"}
          aria-label={
            language === "fr"
              ? "Passer le site en anglais"
              : "Switch the website to French"
          }
          title={language === "fr" ? "Passer en anglais" : "Switch to French"}
        >
          <LanguageFlag language={language === "fr" ? "en" : "fr"} />
        </LanguageButton>
      </Menu>
    </Nav>
  );
}
