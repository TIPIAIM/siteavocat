import { useEffect, useMemo, useRef, useState } from "react";
import styled, { keyframes } from "styled-components";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Users,
  Search,
  Filter,
  X,
  ArrowDown,
  Scale,
  BriefcaseBusiness,
  Languages,
  Mail,
  MapPin,
  Phone,
  ArrowUpRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import { images } from "../../assets/images";

import { colors } from "../../Styles/colors";
import Footer from "../Accueil/Footerr";
import BardeNavigationpublic from "../Navigatpublic/BardeNavigationPublic";
import SEO from "../../DynmikSeo2026";
import {
  TEAM_MEMBERS,
  TEAM_PAGE_DESCRIPTION,
  TEAM_PAGE_IMAGE,
  TEAM_PAGE_PATH,
  TEAM_PAGE_TITLE,
  TEAM_PAGE_TITLE_EN,
  TEAM_PAGE_DESCRIPTION_EN,
  TEAM_PUBLIC_CONTACT,
  TEAM_SITE_URL,
} from "./teamData";
import { useLanguage } from "../../LanguageContext";

/* =========================================================
   UTILS
========================================================= */
function uniqueFromArrayOfArrays(arrays) {
  const set = new Set();
  arrays.flat().forEach((v) => set.add(v));
  return ["Tous", ...Array.from(set)];
}

function initialsFromName(name = "") {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const a = parts[0]?.[0] || "";
  const b = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return (a + b).toUpperCase();
}

// slugify robuste (accents, espaces, ponctuation)
function slugify(input = "") {
  return String(input)
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

/* =========================================================
   COMPONENT
========================================================= */
export default function EquipeCabinetPage() {
  const reduceMotion = useReducedMotion();
  const { language } = useLanguage();
  const english = language === "en";
  const t = (fr, en) => (english ? en : fr);
  const memberRole = (member) => (english ? member.roleEn || member.role : member.role);
  const memberTitle = (member) => (english ? member.titleEn || member.title : member.title);
  const memberAreas = (member) => (english ? member.practiceAreasEn || member.practiceAreas || [] : member.practiceAreas || []);
  const memberLanguages = (member) => (english ? member.languagesEn || member.languages || [] : member.languages || []);
  const memberLocation = (member) => (english ? member.locationEn || member.location : member.location);
  const memberBio = (member) => (english ? member.bioLongEn || member.bioLong : member.bioLong);
  const memberCredentials = (member) => (english ? member.credentialsEn || member.credentials || [] : member.credentials || []);
  const memberAreaName = (area) => {
    if (!english) return area;
    const member = TEAM_MEMBERS.find((item) => item.practiceAreas?.includes(area));
    const index = member?.practiceAreas?.indexOf(area) ?? -1;
    return member?.practiceAreasEn?.[index] || area;
  };

  const [query, setQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("Tous");
  const [areaFilter, setAreaFilter] = useState("Tous");

  const [selected, setSelected] = useState(null);
  const dialogRef = useRef(null);
  const previousFocusRef = useRef(null);

  const roles = useMemo(
    () => uniqueFromArrayOfArrays(TEAM_MEMBERS.map((m) => [m.role])),
    []
  );
  const areas = useMemo(
    () =>
      uniqueFromArrayOfArrays(TEAM_MEMBERS.map((m) => m.practiceAreas || [])),
    []
  );

  const seoCanonicalUrl = `${TEAM_SITE_URL}${TEAM_PAGE_PATH}`;

  const seoSchema = useMemo(() => {
    const employees = TEAM_MEMBERS.map((m) => ({
      "@type": "Person",
      name: m.fullName,
      jobTitle: english ? m.titleEn || m.title || m.roleEn || m.role : m.title || m.role,
      url: `${seoCanonicalUrl}/${m.slug || slugify(m.fullName)}`,
      image: m.photoUrl,
      worksFor: { "@id": `${TEAM_SITE_URL}/#legalservice` },
    }));

    return [
      {
        "@context": "https://schema.org",
        "@type": "LegalService",
        "@id": `${TEAM_SITE_URL}/#legalservice`,
        name: "AOD AVOCATS",
        telephone: TEAM_PUBLIC_CONTACT.phone,
        email: TEAM_PUBLIC_CONTACT.email,
        url: seoCanonicalUrl,
        description: english ? TEAM_PAGE_DESCRIPTION_EN : TEAM_PAGE_DESCRIPTION,
        areaServed: [
          { "@type": "City", name: "Conakry" },
          { "@type": "Country", name: english ? "Guinea" : "Guinée" },
        ],
        image: TEAM_PAGE_IMAGE,
        employee: employees,
      },
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: english ? TEAM_PAGE_TITLE_EN : TEAM_PAGE_TITLE,
        url: seoCanonicalUrl,
        description: english ? TEAM_PAGE_DESCRIPTION_EN : TEAM_PAGE_DESCRIPTION,
        image: TEAM_PAGE_IMAGE,
        isPartOf: {
          "@type": "WebSite",
          name: "AOD AVOCATS",
          url: `${TEAM_SITE_URL}/`,
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: english ? "Home" : "Accueil",
            item: `${TEAM_SITE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: english ? "Our team" : "Notre Équipe",
            item: seoCanonicalUrl,
          },
        ],
      },
    ];
  }, [seoCanonicalUrl, english]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    return TEAM_MEMBERS.filter((m) => {
      const matchesQuery =
        !q ||
        m.fullName.toLowerCase().includes(q) ||
        (m.title || "").toLowerCase().includes(q) ||
        (m.titleEn || "").toLowerCase().includes(q) ||
        (m.role || "").toLowerCase().includes(q) ||
        (m.roleEn || "").toLowerCase().includes(q) ||
        (m.bioLong || "").toLowerCase().includes(q) ||
        (m.bioLongEn || "").toLowerCase().includes(q) ||
        [...(m.practiceAreas || []), ...(m.practiceAreasEn || [])].some((a) =>
          a.toLowerCase().includes(q)
        );

      const matchesRole = roleFilter === "Tous" || m.role === roleFilter;
      const matchesArea =
        areaFilter === "Tous" || (m.practiceAreas || []).includes(areaFilter);

      return matchesQuery && matchesRole && matchesArea;
    });
  }, [query, roleFilter, areaFilter]);

  const clearFilters = () => {
    setQuery("");
    setRoleFilter("Tous");
    setAreaFilter("Tous");
  };

  const openProfile = (member) => {
    previousFocusRef.current = document.activeElement;
    setSelected(member);
  };

  useEffect(() => {
    if (!selected) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setSelected(null);
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = Array.from(
        dialogRef.current.querySelectorAll(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((element) => element.getAttribute("aria-hidden") !== "true");

      if (focusable.length === 0) {
        event.preventDefault();
        dialogRef.current.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && (active === first || active === dialogRef.current)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previousFocusRef.current?.isConnected) {
        previousFocusRef.current.focus();
      }
      previousFocusRef.current = null;
    };
  }, [selected]);

  return (
    <Page>
      <SEO
        title={english ? TEAM_PAGE_TITLE_EN : TEAM_PAGE_TITLE}
        description={english ? TEAM_PAGE_DESCRIPTION_EN : TEAM_PAGE_DESCRIPTION}
        canonicalUrl={seoCanonicalUrl}
        ogImage={TEAM_PAGE_IMAGE}
        imageAlt={t("L’équipe AOD AVOCATS à Conakry", "The AOD AVOCATS team in Conakry")}
        ogType="website"
        siteName="AOD AVOCATS"
        lang={language}
        ogLocale={english ? "en_GB" : "fr_GN"}
        schema={seoSchema}
      />

      <div className="mt-20">
        <BardeNavigationpublic />
      </div>

      <Shell>
        <Hero
          as={motion.section}
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={reduceMotion ? false : { opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <HeroGrid>
            <HeroCopy>
              <HeroKicker>
                <Scale size={16} />
                <span>{t("Les femmes et les hommes d’AOD AVOCATS", "The people behind AOD AVOCATS")}</span>
              </HeroKicker>
              <HeroTitle>
                {t("Des compétences plurielles,", "Diverse expertise,")}
                <br />
                <em>{t("un engagement commun.", "a shared commitment.")}</em>
              </HeroTitle>
              <HeroSubtitle>
                {t("Avocats, juristes et équipe support réunissent leurs compétences au sein du cabinet, à Conakry. Découvrez leurs rôles, leurs domaines d’intervention et les moyens de nous contacter.", "Lawyers, legal advisers and support staff bring their expertise together at our firm in Conakry. Discover their roles, areas of practice and how to contact us.")}
              </HeroSubtitle>
              <HeroActions>
                <HeroPrimary href="#equipe-directory">
                  {t("Découvrir les profils", "Explore the profiles")}
                  <ArrowDown size={17} />
                </HeroPrimary>
                <HeroSecondary to="/contact">
                  {t("Contacter le cabinet", "Contact the firm")}
                  <ArrowUpRight size={17} />
                </HeroSecondary>
              </HeroActions>
              <HeroValues>
                <span />
                {t("Écoute, rigueur et confidentialité", "Attentive listening, rigour and confidentiality")}
              </HeroValues>
            </HeroCopy>

            <HeroFigure>
              <HeroImage
                src={images.jurid1}
                alt={t("L’équipe AOD AVOCATS à Conakry", "The AOD AVOCATS team in Conakry")}
              />
              <HeroImageCaption>
                <HeroImageIcon>
                  <Users size={20} />
                </HeroImageIcon>
                <span>
                  <small>AOD AVOCATS SCPA · CONAKRY</small>
                  <strong>{t("Une équipe à vos côtés", "A team by your side")}</strong>
                </span>
              </HeroImageCaption>
              <HeroFigureAccent aria-hidden="true" />
            </HeroFigure>
          </HeroGrid>
        </Hero>

        <DirectoryIntro id="equipe-directory">
          <div>
            <DirectoryEyebrow>{t("Découvrir le cabinet", "Discover the firm")}</DirectoryEyebrow>
            <DirectoryTitle>{t("Les visages de notre équipe", "Meet our team")}</DirectoryTitle>
            <DirectoryDescription>
              {t("Parcourez les profils, filtrez par fonction ou par domaine, puis ouvrez une présentation pour en savoir plus.", "Browse the profiles, filter by role or area of practice, then open a profile to learn more.")}
            </DirectoryDescription>
          </div>
          <DirectoryCount aria-label={`${TEAM_MEMBERS.length} ${t("profils", "profiles")}`}>
            <strong>{TEAM_MEMBERS.length}</strong>
            <span>{t("profils présentés", "profiles presented")}</span>
          </DirectoryCount>
        </DirectoryIntro>

        <Toolbar
          as={motion.section}
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          animate={reduceMotion ? false : { opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.06 }}
        >
          <ToolbarRow>
            <SearchWrap>
              <Search size={18} />
              <SearchInput
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t("Rechercher un membre, un rôle, un domaine…", "Search by team member, role or area…")}
                aria-label={t("Rechercher un membre", "Search team members")}
              />
              {query ? (
                <IconButton
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label={t("Effacer la recherche", "Clear search")}
                >
                  <X size={18} />
                </IconButton>
              ) : null}
            </SearchWrap>

            <SelectWrap aria-label={t("Filtrer par rôle", "Filter by role")}>
              <Filter size={18} />
              <Select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
              >
                {roles.map((r) => (
                  <option key={r} value={r}>
                    {r === "Tous" ? t("Tous", "All") : memberRole(TEAM_MEMBERS.find((member) => member.role === r) || { role: r })}
                  </option>
                ))}
              </Select>
            </SelectWrap>

            <SelectWrap aria-label={t("Filtrer par domaine", "Filter by area of practice")}>
              <BriefcaseBusiness size={18} />
              <Select
                value={areaFilter}
                onChange={(e) => setAreaFilter(e.target.value)}
              >
                {areas.map((a) => (
                  <option key={a} value={a}>
                    {a === "Tous" ? t("Tous", "All") : memberAreaName(a)}
                  </option>
                ))}
              </Select>
            </SelectWrap>

            <ClearButton type="button" onClick={clearFilters}>
              {t("Réinitialiser", "Reset filters")}
            </ClearButton>
          </ToolbarRow>

          <ToolbarMeta>
            <MetaPill>
              <span>{t("Résultats", "Results")}</span>
              <strong>{filtered.length}</strong>
            </MetaPill>
            <MetaHint>
              {t("Ouvrez un profil pour découvrir le parcours et les domaines d’intervention de chaque membre.", "Open a profile to learn about each team member’s background and areas of practice.")}
            </MetaHint>
          </ToolbarMeta>
        </Toolbar>

        {filtered.length === 0 ? (
          <Empty
            as={motion.section}
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={reduceMotion ? false : { opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            <EmptyIcon>
              <Users size={22} />
            </EmptyIcon>
            <EmptyTitle>{t("Aucun profil ne correspond aux filtres", "No profiles match your filters")}</EmptyTitle>
            <EmptyText>
              {t("Ajuste la recherche, ou réinitialise les filtres pour afficher l’ensemble des membres.", "Adjust your search or reset the filters to show all team members.")}
            </EmptyText>
            <EmptyAction type="button" onClick={clearFilters}>
              {t("Réinitialiser", "Reset filters")}
            </EmptyAction>
          </Empty>
        ) : (
          <Grid
            as={motion.section}
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={reduceMotion ? false : { opacity: 1 }}
            transition={{ duration: 0.35 }}
          >
            {filtered.map((m, idx) => {
              return (
                <MemberCard
                  key={m.id}
                  as={motion.article}
                  initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={reduceMotion ? false : { opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: Math.min(idx * 0.04, 0.18),
                  }}
                >
                  <PhotoFrame aria-hidden="false">
                    {m.photoUrl ? (
                      <PhotoImg
                        src={m.photoUrl}
                        alt={m.fullName}
                        className="photoImg"
                      />
                    ) : (
                      <PhotoFallback>
                        {initialsFromName(m.fullName)}
                      </PhotoFallback>
                    )}

                    <PhotoOverlay aria-hidden="true">
                      <OverlayTop>
                        <OverlayRole>{memberRole(m)}</OverlayRole>
                        <OverlayChip>
                          <MapPin size={14} />
                          <span>{memberLocation(m) || "—"}</span>
                        </OverlayChip>
                      </OverlayTop>

                      <OverlayBio>
                        {memberBio(m) ||
                          memberAreas(m).slice(0, 3).join(" · ")}
                      </OverlayBio>

                      <OverlayBottom>
                        <OverlayMini>
                          <Languages size={14} />
                          <span>{memberLanguages(m).join(", ") || "—"}</span>
                        </OverlayMini>

                      </OverlayBottom>
                    </PhotoOverlay>

                    <PhotoSheen aria-hidden="true" className="photoSheen" />
                  </PhotoFrame>

                  <CardContent>
                    <NameRow>
                      <Name>{m.fullName}</Name>
                      <TitlePill>{memberTitle(m)}</TitlePill>
                    </NameRow>

                    <TagsRow>
                      {memberAreas(m).slice(0, 3).map((t) => (
                        <Tag key={t}>{t}</Tag>
                      ))}
                      {memberAreas(m).length > 3 ? (
                        <TagMuted>
                          +{memberAreas(m).length - 3}
                        </TagMuted>
                      ) : null}
                    </TagsRow>
                    <CardActions>
                      <ProfileButton
                        type="button"
                        onClick={() => openProfile(m)}
                        aria-label={t(`Voir le profil de ${m.fullName}`, `View ${m.fullName}'s profile`)}
                      >
                        <span>{t("Voir le profil", "View profile")}</span>
                        <ArrowUpRight size={16} />
                      </ProfileButton>
                    </CardActions>
                  </CardContent>
                </MemberCard>
              );
            })}
          </Grid>
        )}
      </Shell>

      <AnimatePresence>
        {selected ? (
          <Overlay
            as={motion.div}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0.01 : 0.18 }}
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) setSelected(null);
            }}
            aria-hidden={false}
          >
            <Dialog
              as={motion.div}
              role="dialog"
              aria-modal="true"
              aria-labelledby="team-dialog-title"
              aria-describedby="team-dialog-bio"
              ref={dialogRef}
              tabIndex={-1}
              initial={
                reduceMotion ? false : { opacity: 0, y: 18, scale: 0.98 }
              }
              animate={reduceMotion ? false : { opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? false : { opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: reduceMotion ? 0.01 : 0.22 }}
            >
              <DialogTop>
                <DialogIdentity>
                  <DialogAvatar>
                    {selected.photoUrl ? (
                      <DialogAvatarImg
                        src={selected.photoUrl}
                        alt={selected.fullName}
                      />
                    ) : (
                      <DialogAvatarFallback>
                        {initialsFromName(selected.fullName)}
                      </DialogAvatarFallback>
                    )}
                  </DialogAvatar>

                  <div>
                    <DialogName as="h2" id="team-dialog-title">
                      {selected.fullName}
                    </DialogName>
                    <DialogSub>
                      <DialogPill>{memberRole(selected)}</DialogPill>
                      <span>{memberTitle(selected)}</span>
                    </DialogSub>
                  </div>
                </DialogIdentity>

                <IconButton
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label={t("Fermer le profil", "Close profile")}
                >
                  <X size={20} />
                </IconButton>
              </DialogTop>

              <DialogGrid>
                <DialogSection>
                  <SectionTitle as="h3">{t("À propos", "About")}</SectionTitle>
                  <Paragraph id="team-dialog-bio">
                    {memberBio(selected) ||
                      t("La présentation détaillée de ce membre n’est pas encore publiée. Pour toute question sur son rôle ou les domaines d’intervention du cabinet, contactez notre équipe.", "A detailed profile for this team member has not yet been published. For questions about their role or the firm’s areas of practice, please contact our team.")}
                  </Paragraph>
                </DialogSection>

                <Side>
                  <SideCard>
                    <SideTitle>{t("Domaines", "Areas of practice")}</SideTitle>
                    <SideTags>
                      {memberAreas(selected).map((t) => (
                        <SideTag key={t}>{t}</SideTag>
                      ))}
                    </SideTags>
                  </SideCard>

                  <SideCard>
                    <SideTitle>{t("Langues", "Languages")}</SideTitle>
                    <Inline>
                      <Languages size={16} />
                      <span>
                        {memberLanguages(selected).join(", ") || "—"}
                      </span>
                    </Inline>
                  </SideCard>

                  <SideCard>
                    <SideTitle>{t("Contacter le cabinet", "Contact the firm")}</SideTitle>
                    <ContactLine>
                      <Mail size={16} />
                      <a href={TEAM_PUBLIC_CONTACT.emailHref}>
                        {TEAM_PUBLIC_CONTACT.email}
                      </a>
                    </ContactLine>
                    <ContactLine>
                      <Phone size={16} />
                      <a href={TEAM_PUBLIC_CONTACT.phoneHref}>
                        {TEAM_PUBLIC_CONTACT.phone}
                      </a>
                    </ContactLine>
                    <ContactLine>
                      <MapPin size={16} />
                      <span>{memberLocation(selected) || "—"}</span>
                    </ContactLine>
                  </SideCard>

                  {memberCredentials(selected).length ? (
                    <SideCard>
                      <SideTitle>{t("Parcours & certifications", "Education & qualifications")}</SideTitle>
                      <List>
                        {memberCredentials(selected).map((c) => (
                          <li key={c}>{c}</li>
                        ))}
                      </List>
                    </SideCard>
                  ) : null}
                </Side>
              </DialogGrid>

              <DialogFooter>
               

                <PrimaryButton
                  type="button"
                  onClick={() => setSelected(null)}
                >
                  {t("Fermer", "Close")}
                </PrimaryButton>
              </DialogFooter>
            </Dialog>
          </Overlay>
        ) : null}
      </AnimatePresence>

      <div className="mt-40">
        <Footer />
      </div>
    </Page>
  );
}

/* =========================================================
   STYLES — Palette AOD-Avocats + Photo Overlay “mask”
========================================================= */
const sheenMove = keyframes`
  0% { transform: translateX(-70%) rotate(18deg); opacity: 0; }
  12% { opacity: 0.25; }
  45% { opacity: 0.08; }
  100% { transform: translateX(140%) rotate(18deg); opacity: 0; }
`;

const Page = styled.div`
  position: relative;
  min-height: 100vh;
  overflow-x: clip;
  background:
    radial-gradient(
      ellipse at 88% 7%,
      rgba(52, 146, 208, 0.1),
      transparent 27rem
    ),
    #fff;
  color: var(--aod-ink);

  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      scroll-behavior: auto !important;
      transition-duration: 0.01ms !important;
    }
  }
`;

const Shell = styled.div`
  position: relative;
  width: min(var(--aod-content-width), calc(100% - 3rem));
  margin: 0 auto;
  padding: clamp(2rem, 4vw, 3.5rem) 0 6rem;
`;

const Glass = styled.div`
  border: 1px solid var(--aod-border);
  border-radius: var(--aod-radius);
  background: #fff;
  box-shadow: 0 1rem 2.5rem rgba(16, 42, 67, 0.07);
`;

const Hero = styled.section`
  margin-bottom: clamp(3.75rem, 8vw, 6.5rem);
`;

const HeroGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.08fr) minmax(18rem, 0.92fr);
  align-items: center;
  gap: clamp(2.5rem, 7vw, 6rem);

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const HeroCopy = styled.div`
  min-width: 0;
`;

const HeroKicker = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.7rem;
  margin-bottom: 1.3rem;
  color: #3492D0;
  font-size: 0.76rem;
  font-weight: 800;
  letter-spacing: 0.11em;
  line-height: 1.45;
  text-transform: uppercase;

  svg {
    flex: 0 0 auto;
    color: var(--aod-accent);
  }
`;

const HeroTitle = styled.h1`
  max-width: 15ch;
  margin: 0;
  color: var(--aod-navy);
  font-family: var(--aod-display);
  font-size: clamp(2.65rem, 5.2vw, 4.65rem);
  font-weight: 650;
  letter-spacing: -0.045em;
  line-height: 1.03;
  text-wrap: balance;

  em {
    color: #3492D0;
    font-style: normal;
  }
`;

const HeroSubtitle = styled.p`
  max-width: 56ch;
  margin: 1.35rem 0 0;
  color: var(--aod-muted);
  font-size: clamp(1rem, 1.45vw, 1.1rem);
  line-height: 1.85;
`;

const HeroActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.85rem 1.25rem;
  margin-top: 1.75rem;
`;

const HeroPrimary = styled.a`
  display: inline-flex;
  min-height: 3.2rem;
  align-items: center;
  justify-content: center;
  gap: 0.65rem;
  padding: 0.8rem 1.1rem;
  border: 1px solid var(--aod-navy);
  border-radius: var(--aod-radius);
  background: var(--aod-navy);
  color: #fff;
  font-size: 0.92rem;
  font-weight: 750;
  text-decoration: none;
  transition:
    background-color 180ms ease,
    color 180ms ease,
    transform 180ms ease;

  &:hover {
    transform: translateY(-2px);
    border-color: var(--aod-accent);
    background: var(--aod-accent);
    color: var(--aod-navy);
  }

  &:focus-visible {
    outline: 3px solid var(--aod-accent);
    outline-offset: 3px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

const HeroSecondary = styled(Link)`
  display: inline-flex;
  min-height: 3rem;
  align-items: center;
  gap: 0.5rem;
  color: var(--aod-navy);
  font-size: 0.92rem;
  font-weight: 750;
  text-decoration: none;

  &:hover {
    color: #3492D0;
  }

  &:focus-visible {
    outline: 3px solid var(--aod-accent);
    outline-offset: 3px;
  }
`;

const HeroValues = styled.p`
  display: flex;
  align-items: center;
  gap: 0.65rem;
  margin: 1.5rem 0 0;
  color: var(--aod-muted);
  font-size: 0.84rem;
  font-weight: 650;

  span {
    width: 1.8rem;
    height: 2px;
    background: var(--aod-accent);
  }
`;

const HeroFigure = styled.figure`
  position: relative;
  width: 100%;
  max-width: 30rem;
  aspect-ratio: 0.92;
  justify-self: end;
  margin: 0;
  isolation: isolate;

  &::before {
    position: absolute;
    z-index: -1;
    inset: 1rem -1rem -1rem 1rem;
    border: 1px solid rgba(16, 42, 67, 0.2);
    content: "";
  }

  @media (max-width: 760px) {
    width: min(100%, 34rem);
    max-width: none;
    aspect-ratio: 1.25;
    justify-self: center;

    &::before {
      inset: 0.65rem -0.45rem -0.55rem 0.45rem;
    }
  }
`;

const HeroImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  background: var(--aod-surface-alt);
`;

const HeroImageCaption = styled.figcaption`
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  display: flex;
  min-height: 5rem;
  align-items: center;
  gap: 0.8rem;
  padding: 0.8rem 1rem;
  background: linear-gradient(
    90deg,
    rgba(16, 42, 67, 0.96),
    rgba(16, 42, 67, 0.72)
  );
  color: #fff;

  span {
    display: grid;
    gap: 0.15rem;
  }

  small {
    color: var(--aod-accent);
    font-size: 0.68rem;
    font-weight: 800;
    letter-spacing: 0.12em;
  }

  strong {
    font-family: var(--aod-display);
    font-size: 1.08rem;
    font-weight: 600;
  }
`;

const HeroImageIcon = styled.span`
  display: grid;
  width: 2.8rem;
  height: 2.8rem;
  flex: 0 0 auto;
  place-items: center;
  border: 1px solid rgba(52, 146, 208, 0.65);
  border-radius: 50%;
  color: var(--aod-accent);
`;

const HeroFigureAccent = styled.span`
  position: absolute;
  top: -0.65rem;
  right: -0.65rem;
  z-index: -1;
  width: 5rem;
  height: 5rem;
  border-top: 2px solid var(--aod-accent);
  border-right: 2px solid var(--aod-accent);

  @media (max-width: 760px) {
    top: -0.4rem;
    right: -0.3rem;
    width: 3.5rem;
    height: 3.5rem;
  }
`;

const DirectoryIntro = styled.section`
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 1.5rem;
  margin-bottom: 1.35rem;
  scroll-margin-top: 6rem;

  @media (max-width: 600px) {
    align-items: flex-start;
  }
`;

const DirectoryEyebrow = styled.p`
  margin: 0 0 0.5rem;
  color: #3492D0;
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
`;

const DirectoryTitle = styled.h2`
  margin: 0;
  color: var(--aod-navy);
  font-family: var(--aod-display);
  font-size: clamp(1.7rem, 3vw, 2.35rem);
  font-weight: 650;
  letter-spacing: -0.03em;
`;

const DirectoryDescription = styled.p`
  max-width: 56ch;
  margin: 0.55rem 0 0;
  color: var(--aod-muted);
  font-size: 0.95rem;
  line-height: 1.7;
`;

const DirectoryCount = styled.div`
  display: grid;
  min-width: 6.25rem;
  justify-items: center;
  padding: 0.65rem 0.85rem;
  border-left: 2px solid var(--aod-accent);
  color: var(--aod-muted);
  font-size: 0.76rem;

  strong {
    color: var(--aod-navy);
    font-family: var(--aod-display);
    font-size: 1.65rem;
    line-height: 1.1;
  }

  @media (max-width: 600px) {
    min-width: auto;
    padding-right: 0;
  }
`;

/* TOOLBAR */
const Toolbar = styled(Glass)`
  padding: 1rem;
  margin-bottom: 1.25rem;
`;

const ToolbarRow = styled.div`
  display: grid;
  grid-template-columns: minmax(14rem, 1.4fr) minmax(10rem, 0.65fr) minmax(
      12rem,
      0.85fr
    ) auto;
  gap: 0.65rem;

  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  }

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`;

const SearchWrap = styled.div`
  display: flex;
  align-items: center;
  gap: 0.65rem;
  min-width: 0;
  border: 1px solid var(--aod-border);
  border-radius: var(--aod-radius);
  background: var(--aod-surface);
  padding: 0.6rem 0.7rem;

  svg {
    flex: 0 0 auto;
    color: var(--aod-muted);
  }
`;

const SearchInput = styled.input`
  min-width: 0;
  width: 100%;
  background: transparent;
  border: none;
  outline: none;
  color: var(--aod-ink);
  font-size: 0.88rem;

  &::placeholder {
    color: #718294;
  }
`;

const SelectWrap = styled.div`
  display: flex;
  align-items: center;
  gap: 0.65rem;
  min-width: 0;
  border: 1px solid var(--aod-border);
  border-radius: var(--aod-radius);
  background: var(--aod-surface);
  padding: 0.6rem 0.7rem;

  svg {
    flex: 0 0 auto;
    color: var(--aod-muted);
  }
`;

const Select = styled.select`
  min-width: 0;
  width: 100%;
  background: transparent;
  border: none;
  outline: none;
  color: var(--aod-ink);
  font-size: 0.88rem;
  appearance: none;

  option {
    color: #0b1220;
  }
`;

const ClearButton = styled.button`
  min-height: 44px;
  padding: 0.55rem 0.9rem;
  border: 1px solid var(--aod-border);
  border-radius: var(--aod-radius);
  background: #fff;
  color: var(--aod-navy);
  font-size: 0.86rem;
  font-weight: 750;
  cursor: pointer;
  transition:
    border-color 160ms ease,
    background-color 160ms ease,
    transform 160ms ease;

  &:hover {
    transform: translateY(-1px);
    border-color: var(--aod-accent);
    background: var(--aod-surface);
  }

  &:focus-visible {
    outline: 3px solid var(--aod-accent);
    outline-offset: 2px;
  }
`;

const ToolbarMeta = styled.div`
  margin-top: 0.85rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.65rem;

  @media (max-width: 900px) {
    align-items: flex-start;
  }
`;

const MetaPill = styled.div`
  display: inline-flex;
  align-items: baseline;
  gap: 0.6rem;
  padding: 0.5rem 0.7rem;
  border: 1px solid var(--aod-border);
  border-radius: var(--aod-radius);
  background: var(--aod-surface);
  color: var(--aod-muted);
  font-size: 0.8rem;

  strong {
    color: var(--aod-navy);
    font-weight: 800;
  }
`;

const MetaHint = styled.div`
  color: var(--aod-muted);
  font-size: 0.82rem;
`;

const IconButton = styled.button`
  border: none;
  background: transparent;
  color: var(--aod-muted);
  border-radius: var(--aod-radius);
  padding: 0.4rem;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.15s ease, background 0.15s ease;

  &:hover {
    transform: translateY(-1px);
    background: var(--aod-surface-alt);
  }

  &:focus-visible {
    outline: 2px solid var(--aod-accent);
    outline-offset: 1px;
  }
`;

/* GRID / CARD */
const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 600px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const MemberCard = styled(Glass)`
  min-width: 0;
  padding: 0.75rem;
  transition:
    transform 180ms ease,
    box-shadow 180ms ease,
    border-color 180ms ease;

  &:hover {
    transform: translateY(-4px);
    border-color: rgba(16, 42, 67, 0.2);
    box-shadow: 0 1.3rem 3rem rgba(16, 42, 67, 0.13);
  }

  &:focus-within {
    box-shadow: 0 0 0 3px rgba(52, 146, 208, 0.45),
      0 1.3rem 3rem rgba(16, 42, 67, 0.13);
  }

  &:hover .photoOverlay,
  &:focus-within .photoOverlay {
    opacity: 1;
    transform: translateY(0);
    pointer-events: auto;
  }

  &:hover .photoImg,
  &:focus-within .photoImg {
    transform: scale(1.06);
    filter: saturate(1.02) contrast(1.05);
  }

  &:hover .photoSheen,
  &:focus-within .photoSheen {
    animation: ${sheenMove} 1.2s ease forwards;
  }
`;

const PhotoFrame = styled.div`
  position: relative;
  overflow: hidden;
  border: 1px solid var(--aod-border);
  border-radius: var(--aod-radius);
  background: var(--aod-surface-alt);
  height: 350px;

  @media (max-width: 900px) {
    height: 320px;
  }

  @media (max-width: 600px) {
    height: clamp(18rem, 95vw, 25rem);
  }
`;

const PhotoImg = styled.img.attrs({
  loading: "lazy",
  decoding: "async",
})`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transform: scale(1);
  transition: transform 0.45s ease, filter 0.45s ease;
  will-change: transform;
`;

const PhotoFallback = styled.div`
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
  font-weight: 900;
  font-size: 26px;
  letter-spacing: 0.06em;
  color: ${colors.white};
  background:
    radial-gradient(circle at 75% 20%, rgba(52, 146, 208, 0.34), transparent 35%),
    linear-gradient(135deg, var(--aod-blue), var(--aod-navy));
`;

const PhotoOverlay = styled.div.attrs({ className: "photoOverlay" })`
  position: absolute;
  inset: 0;
  padding: 14px;
  display: grid;
  grid-template-rows: auto 1fr auto;
  gap: 10px;

  background: linear-gradient(
      180deg,
      rgba(16, 42, 67, 0.56) 0%,
      rgba(16, 42, 67, 0.8) 45%,
      rgba(16, 42, 67, 0.94) 100%
    ),
    radial-gradient(
      600px 240px at 20% 10%,
      rgba(135, 206, 235, 0.18),
      transparent 55%
    ),
    radial-gradient(
      520px 240px at 80% 35%,
      rgba(52, 146, 208, 0.12),
      transparent 58%
    );
  backdrop-filter: blur(6px);

  opacity: 0;
  transform: translateY(10px);
  transition: opacity 0.22s ease, transform 0.22s ease;
  pointer-events: none;

  @media (hover: none) {
    display: none;
  }
`;

const OverlayTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
`;

const OverlayRole = styled.div`
  font-size: 12px;
  font-weight: 900;
  padding: 7px 10px;
  border-radius: 999px;
  border: 1px solid rgba(52, 146, 208, 0.24);
  background: rgba(52, 146, 208, 0.1);
  color: ${colors.accent};
`;

const OverlayChip = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 12.5px;
  color: rgba(255, 255, 255, 0.86);
  padding: 7px 10px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.06);

  svg {
    color: ${colors.blueDarkSky};
  }
`;

const OverlayBio = styled.div`
  color: rgba(255, 255, 255, 0.9);
  font-size: 13.6px;
  line-height: 1.55;

  display: -webkit-box;
  -webkit-line-clamp: 5;
  -webkit-box-orient: vertical;
  overflow: hidden;

  position: relative;
  padding-left: 12px;

  &::before {
    content: "";
    position: absolute;
    left: 0;
    top: 2px;
    bottom: 2px;
    width: 3px;
    border-radius: var(--aod-radius);
    background: linear-gradient(
      180deg,
      ${colors.skyBlue},
      ${colors.accent}
    );
    opacity: 0.95;
  }
`;

const OverlayBottom = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
`;

const OverlayMini = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 12.5px;
  color: rgba(255, 255, 255, 0.84);

  svg {
    color: ${colors.skyBlue};
  }
`;

const PhotoSheen = styled.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0;

  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(255, 255, 255, 0.96) 45%,
    rgba(255, 255, 255, 0.91) 55%,
    transparent 100%
  );
  width: 60%;
  transform: translateX(-70%) rotate(18deg);
`;

const CardContent = styled.div`
  padding: 1rem 0.25rem 0.3rem;
`;

const NameRow = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
`;

const Name = styled.h3`
  margin: 0;
  color: var(--aod-navy);
  font-family: var(--aod-display);
  font-size: 1.3rem;
  font-weight: 650;
  letter-spacing: -0.025em;
  line-height: 1.2;
`;

const TitlePill = styled.div`
  max-width: 45%;
  padding: 0.35rem 0.55rem;
  border: 1px solid rgba(52, 146, 208, 0.55);
  border-radius: var(--aod-radius);
  background: rgba(52, 146, 208, 0.13);
  color: ##3492D0;
  font-size: 0.72rem;
  font-weight: 750;
  line-height: 1.35;
  text-align: center;
`;

const TagsRow = styled.div`
  margin-top: 0.8rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
`;

const Tag = styled.div`
  padding: 0.35rem 0.55rem;
  border: 1px solid var(--aod-border);
  border-radius: var(--aod-radius);
  background: var(--aod-surface);
  color: var(--aod-muted);
  font-size: 0.73rem;
  line-height: 1.35;
`;

const TagMuted = styled(Tag)`
  color: var(--aod-navy);
  font-weight: 800;
`;

const CardActions = styled.div`
  display: flex;
  gap: 0.55rem;
  margin-top: 1rem;

  @media (max-width: 480px) {
    gap: 0.5rem;
  }
`;

const ProfileButton = styled.button`
  display: inline-flex;
  flex: 1;
  justify-content: center;
  align-items: center;
  min-height: 42px;
  padding: 0.55rem 0.75rem;
  border: 1px solid rgba(16, 42, 67, 0.2);
  border-radius: var(--aod-radius);
  background: #fff;
  color: var(--aod-navy);
  font-size: 0.82rem;
  font-weight: 750;
  cursor: pointer;
  transition:
    background-color 180ms ease,
    transform 180ms ease;

  &:hover {
    transform: translateY(-1px);
    background: #3492D0;
  }

  &:focus-visible {
    outline: 3px solid var(--aod-accent);
    outline-offset: 3px;
  }
`;

/* EMPTY STATE */
const Empty = styled(Glass)`
  padding: clamp(1.5rem, 5vw, 3rem);
  text-align: center;
`;

const EmptyIcon = styled.div`
  width: 46px;
  height: 46px;
  margin: 0 auto 10px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  border: 1px solid rgba(52, 146, 208, 0.55);
  background: rgba(52, 146, 208, 0.12);
  color: #3492D0;
`;

const EmptyTitle = styled.h3`
  margin: 0;
  color: var(--aod-navy);
  font-size: 1.25rem;
`;

const EmptyText = styled.p`
  max-width: 46ch;
  margin: 0.5rem auto 0;
  color: var(--aod-muted);
  font-size: 0.9rem;
  line-height: 1.7;
`;

const EmptyAction = styled.button`
  min-height: 42px;
  margin-top: 1rem;
  padding: 0.55rem 0.9rem;
  border: 1px solid var(--aod-navy);
  border-radius: var(--aod-radius);
  background: var(--aod-navy);
  color: #fff;
  font-weight: 750;
  cursor: pointer;

  &:hover {
    border-color: var(--aod-accent);
    background: var(--aod-accent);
    color: var(--aod-navy);
  }
`;

/* MODAL Biographie */
const Overlay = styled.div`
  position: fixed;
  inset: 0;
  overflow-y: auto;
  background: rgba(16, 42, 67, 0.72);
  display: grid;
  place-items: center;
  padding: clamp(0.75rem, 3vw, 1.5rem);
  z-index: 60;
  overscroll-behavior: contain;
`;

const Dialog = styled(Glass)`
  width: min(980px, 100%);
  max-height: min(84vh, 760px);
  overflow: auto;
  border-radius: var(--aod-radius);
  outline: none;
  color: var(--aod-ink);
  overscroll-behavior: contain;

  &::-webkit-scrollbar {
    width: 10px;
  }
  &::-webkit-scrollbar-thumb {
    background: #c6d3de;
    border-radius: 999px;
  }
`;

const DialogTop = styled.div`
  position: sticky;
  top: 0;
  z-index: 1;
  padding: 1rem;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.8rem;
  border-bottom: 1px solid var(--aod-border);
  background: rgba(255, 255, 255, 0.97);
  backdrop-filter: blur(12px);
`;

const DialogIdentity = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;
`;

const DialogAvatar = styled.div`
  width: 62px;
  height: 62px;
  border-radius: var(--aod-radius);
  overflow: hidden;
  border: 1px solid var(--aod-border);
  background: var(--aod-surface-alt);
`;

const DialogAvatarImg = styled.img.attrs({
  loading: "lazy",
  decoding: "async",
})`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
`;

const DialogAvatarFallback = styled.div`
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
  font-weight: 900;
  letter-spacing: 0.06em;
  color: var(--aod-navy);
  background: linear-gradient(135deg, var(--aod-surface-alt), var(--aod-accent));
`;

const DialogName = styled.h2`
  margin: 0;
  color: var(--aod-navy);
  font-family: var(--aod-display);
  font-size: 1.3rem;
  font-weight: 700;
  letter-spacing: -0.025em;
`;

const DialogSub = styled.div`
  margin-top: 0.35rem;
  display: flex;
  align-items: center;
  gap: 0.6rem;
  flex-wrap: wrap;
  color: var(--aod-muted);
  font-size: 0.83rem;
`;

const DialogPill = styled.div`
  padding: 0.3rem 0.55rem;
  border: 1px solid rgba(52, 146, 208, 0.65);
  border-radius: 999px;
  background: rgba(52, 146, 208, 0.14);
  color: ##3492D0;
  font-size: 0.75rem;
  font-weight: 800;
`;

const DialogGrid = styled.div`
  padding: 1rem;
  display: grid;
  grid-template-columns: 1.35fr 0.65fr;
  gap: 0.8rem;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`;

const DialogSection = styled.div`
  padding: 1rem;
  border: 1px solid var(--aod-border);
  border-radius: var(--aod-radius);
  background: var(--aod-surface);
`;

const SectionTitle = styled.h3`
  margin: 0 0 0.65rem;
  color: #3492D0;
  font-size: 0.72rem;
  font-family: var(--aod-body);
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
`;

const Paragraph = styled.p`
  margin: 0;
  white-space: pre-line;
  color: #465e73;
  font-size: 0.94rem;
  line-height: 1.8;
`;

const Side = styled.div`
  display: grid;
  gap: 0.8rem;
`;

const SideCard = styled.div`
  padding: 0.9rem;
  border: 1px solid var(--aod-border);
  border-radius: var(--aod-radius);
  background: #fff;
`;

const SideTitle = styled.div`
  margin-bottom: 0.6rem;
  color: #3492D0;
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
`;

const SideTags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
`;

const SideTag = styled.div`
  padding: 0.35rem 0.55rem;
  border: 1px solid var(--aod-border);
  border-radius: 999px;
  background: var(--aod-surface);
  color: var(--aod-ink);
  font-size: 0.75rem;
`;

const List = styled.ul`
  margin: 0;
  padding-left: 18px;
  color: #465e73;
  font-size: 0.88rem;
  line-height: 1.7;

  li {
    margin: 0.35rem 0;
  }
`;

const Inline = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: #465e73;
  font-size: 0.88rem;

  svg {
    color: var(--aod-navy);
  }
`;

const ContactLine = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #465e73;
  font-size: 0.88rem;
  margin: 0.5rem 0;

  svg {
    color: var(--aod-navy);
  }

  a {
    color: var(--aod-navy);
    text-decoration: none;
    overflow-wrap: anywhere;
  }
  a:hover {
    color: #3492D0;
    text-decoration: underline;
  }
`;

const DialogFooter = styled.div`
  position: sticky;
  bottom: 0;
  z-index: 1;
  padding: 0.9rem 1rem 1rem;
  border-top: 1px solid var(--aod-border);
  background: rgba(255, 255, 255, 0.97);
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 0.65rem;
  backdrop-filter: blur(12px);
`;

const PrimaryButton = styled.button`
  display: inline-flex;
  min-height: 42px;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  padding: 0.55rem 0.9rem;
  border: 1px solid var(--aod-navy);
  border-radius: var(--aod-radius);
  background: var(--aod-navy);
  color: #fff;
  font-weight: 750;
  cursor: pointer;

  &:hover {
    border-color: var(--aod-accent);
    background: var(--aod-accent);
    color: var(--aod-navy);
    transform: translateY(-1px);
  }

  &:focus-visible {
    outline: 3px solid var(--aod-accent);
    outline-offset: 2px;
  }

  @media (max-width: 480px) {
    flex: 1 1 100%;
  }
`;
