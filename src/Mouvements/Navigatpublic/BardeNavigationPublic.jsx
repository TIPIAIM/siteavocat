import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";
import { Menu as MenuIcon, X as CloseIcon } from "lucide-react";
import { images } from "../../assets/images";

const navigationGroups = [
  {
    id: "services",
    label: "Savoir-faire",
    links: [
      { href: "/savoir-faire", label: "Vue d’ensemble" },
      { href: "/assistance-juridique", label: "Assistance juridique" },
      { href: "/audit", label: "Audit juridique" },
      { href: "/contentieux", label: "Contentieux" },
      { href: "/conseil", label: "Conseil juridique" },
    ],
  },
  {
    id: "expertises",
    label: "Expertises",
    links: [
      { href: "/nosexpertises", label: "Nos expertises" },
      { href: "/fiscalitee", label: "Droit fiscal" },
      { href: "/affairee", label: "Droit des affaires" },
      { href: "/minierr", label: "Droit minier et environnement" },
      { href: "/travail", label: "Droit du travail et sécurité sociale" },
      { href: "/sport", label: "Droit du sport" },
      { href: "/arbitrage", label: "Arbitrage et médiation" },
      { href: "/penall", label: "Défense pénale" },
    ],
  },
  {
    id: "infos",
    label: "Contact et infos",
    links: [
      { href: "/article", label: "Blog" },
      { href: "/contact", label: "Contact" },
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
    $isScrolled ? "rgba(16, 42, 67, 0.97)" : "rgba(16, 42, 67, 0.48)"};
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
  border-radius: 0.25rem;
  color: #fff;
  font-size: 1rem;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;

  &:hover,
  &[aria-current="page"] {
    background: rgba(242, 201, 76, 0.12);
    color: var(--aod-gold);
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
  border-radius: 0.25rem;
  background: transparent;
  color: #fff;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 600;
  white-space: nowrap;

  &:hover,
  &[aria-expanded="true"] {
    background: rgba(242, 201, 76, 0.12);
    color: var(--aod-gold);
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
  border-radius: 0.35rem;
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
  border-radius: 0.25rem;
  color: #fff;
  font-size: 0.95rem;
  text-decoration: none;

  &:hover {
    background: rgba(242, 201, 76, 0.12);
    color: var(--aod-gold);
  }

  @media (max-width: 1100px) {
    padding: 0.75rem 1rem;
    font-size: 1rem;
  }
`;

const HamburgerButton = styled.button`
  z-index: 1101;
  display: none;
  width: 2.75rem;
  height: 2.75rem;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(255, 255, 255, 0.45);
  border-radius: 0.35rem;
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
    <Nav $isScrolled={isScrolled} aria-label="Navigation principale">
      <LogoLink to="/" onClick={closeMenu} aria-label="AOD Avocats, accueil">
        <img src={images.aodblanc} alt="" />
      </LogoLink>
      <HamburgerButton
        type="button"
        aria-label={isMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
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
          Accueil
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
                {group.label}
                <span aria-hidden="true">{isOpen ? "▲" : "▼"}</span>
              </GroupButton>
              <SubMenu id={submenuId} $isOpen={isOpen}>
                {group.links.map((link) => (
                  <SubNavLink key={link.href} to={link.href} onClick={closeMenu}>
                    {link.label}
                  </SubNavLink>
                ))}
              </SubMenu>
            </NavItem>
          );
        })}
        <NavLink to="/equipe-cabinet" onClick={closeMenu}>
          Équipe
        </NavLink>
        <NavLink to="/apropos" onClick={closeMenu}>
          À propos
        </NavLink>
      </Menu>
    </Nav>
  );
}
