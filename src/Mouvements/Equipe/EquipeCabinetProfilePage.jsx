// src/pages/EquipeCabinetProfilePage.jsx
import { useMemo } from "react";
import styled, { keyframes } from "styled-components";
import { motion, useReducedMotion } from "framer-motion";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Mail,
  Phone,
  MapPin,
  Languages,
  BriefcaseBusiness,
  BadgeCheck,
} from "lucide-react";

import { colors } from "../../Styles/colors";
import Footer from "../Accueil/Footerr";
import BardeNavigationpublic from "../Navigatpublic/BardeNavigationPublic";
import SEO from "../../DynmikSeo2026";
import {
  TEAM_MEMBERS,
  TEAM_PAGE_IMAGE,
  TEAM_PAGE_PATH,
  TEAM_PUBLIC_CONTACT,
  TEAM_SITE_URL,
} from "./teamData";
import { useLanguage } from "../../LanguageContext";

/* =========================================================
   DATA (doit matcher la liste)
========================================================= */
function initialsFromName(name = "") {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const a = parts[0]?.[0] || "";
  const b = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return (a + b).toUpperCase();
}

export default function EquipeCabinetProfilePage() {
  const reduceMotion = useReducedMotion();
  const { language } = useLanguage();
  const english = language === "en";
  const t = (fr, en) => (english ? en : fr);
  const { slug } = useParams();

  const member = useMemo(
    () => TEAM_MEMBERS.find((m) => m.slug === slug),
    [slug]
  );

  const canonicalUrl = `${TEAM_SITE_URL}${TEAM_PAGE_PATH}/${slug || ""}`;

  // Si slug invalide : page propre + noindex
  if (!member) {
    return (
      <Page>
        <SEO
          title={t("Profil introuvable | AOD AVOCATS", "Profile not found | AOD AVOCATS")}
          description={t("Le profil demandé est introuvable. Consultez la page équipe AOD AVOCATS.", "The requested profile could not be found. Visit the AOD AVOCATS team page.")}
          canonicalUrl={canonicalUrl}
          noIndex
          ogType="website"
          siteName="AOD AVOCATS"
          ogLocale={english ? "en_GB" : "fr_GN"}
          lang={language}
        />

        <div className="mt-20">
          <BardeNavigationpublic />
        </div>

        <Shell>
          <GlassCard>
            <h1>{t("Profil introuvable", "Profile not found")}</h1>
            <p>{t("Le lien semble incorrect. Retournez vers la page équipe.", "This link may be incorrect. Please return to the team page.")}</p>
            <BackLink to={TEAM_PAGE_PATH}>
              <ArrowLeft size={18} />
              {t("Retour à l’équipe", "Back to the team")}
            </BackLink>
          </GlassCard>
        </Shell>

        <div className="mt-40">
          <Footer />
        </div>
      </Page>
    );
  }

  const name = member.fullName?.trim();
  const jobTitle = (english ? member.titleEn || member.roleEn : member.title || member.role || "Avocat").trim();
  const role = (english ? member.roleEn || member.role : member.role).trim();
  const location = (english ? member.locationEn || member.location : member.location || "Conakry").trim();
  const areas = (english ? member.practiceAreasEn || member.practiceAreas : member.practiceAreas || [])
    .map((a) => String(a).trim())
    .filter(Boolean);
  const languages = (english ? member.languagesEn || member.languages : member.languages || [])
    .map((l) => String(l).trim())
    .filter(Boolean);

  const seoTitle = english
    ? `${name} | ${jobTitle} in ${location} | AOD AVOCATS`
    : `${name} | ${jobTitle} à ${location} | AOD AVOCATS`;
  const bio = english ? member.bioLongEn || member.bioLong : member.bioLong;
  const credentials = english ? member.credentialsEn || member.credentials || [] : member.credentials || [];
  const hasDetailedBio = Boolean(bio?.trim());
  const profileDescription = hasDetailedBio
    ? english
      ? `${name}, ${jobTitle} at AOD AVOCATS in ${location}. ${bio}`
      : `${name}, ${jobTitle} au cabinet AOD AVOCATS à ${location}. ${bio}`
    : english
      ? `${name}, ${jobTitle} at AOD AVOCATS in ${location}. Explore their areas of practice and contact the firm.`
      : `${name}, ${jobTitle} au sein de AOD AVOCATS à ${location}. Consultez ses domaines d’intervention et contactez le cabinet.`;
  const seoDescription =
    profileDescription.length > 160
      ? `${profileDescription.slice(0, 157).trimEnd()}…`
      : profileDescription;

  const ogImage =
    typeof member.photoUrl === "string" && member.photoUrl.trim()
      ? member.photoUrl
      : TEAM_PAGE_IMAGE;

  const schema = (() => {
    return {
      "@context": "https://schema.org",
      "@graph": [
        {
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
              name: english ? "Our team" : "Notre équipe",
              item: `${TEAM_SITE_URL}${TEAM_PAGE_PATH}`,
            },
            {
              "@type": "ListItem",
              position: 3,
              name: name,
              item: canonicalUrl,
            },
          ],
        },
        {
          "@type": "LegalService",
          "@id": `${TEAM_SITE_URL}/#legalservice`,
          name: "AOD AVOCATS",
          url: `${TEAM_SITE_URL}/`,
          areaServed: english ? "Conakry, Guinea" : "Conakry, Guinée",
          email: TEAM_PUBLIC_CONTACT.email,
          telephone: TEAM_PUBLIC_CONTACT.phone,
        },
        {
          "@type": "Person",
          "@id": `${canonicalUrl}#person`,
          name: name,
          jobTitle: jobTitle,
          url: canonicalUrl,
          image: ogImage,
          worksFor: { "@id": `${TEAM_SITE_URL}/#legalservice` },
          knowsAbout: areas.length ? areas : undefined,
          address: {
            "@type": "PostalAddress",
            addressLocality: location,
            addressCountry: "GN",
          },
        },
      ],
    };
  })();

  return (
    <Page>
      <SEO
        title={seoTitle}
        description={seoDescription}
        canonicalUrl={canonicalUrl}
        ogImage={ogImage}
        imageAlt={`${name} — ${jobTitle} | AOD AVOCATS`}
        ogType="profile"
        siteName="AOD AVOCATS"
        ogLocale={english ? "en_GB" : "fr_GN"}
        lang={language}
        noIndex={!hasDetailedBio}
        schema={schema}
      />

      <div className="mt-20">
        <BardeNavigationpublic />
      </div>

      <BackdropGlow aria-hidden="true" />

      <Shell>
        <TopBar
          as={motion.div}
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          animate={reduceMotion ? false : { opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <BackLink to={TEAM_PAGE_PATH}>
            <ArrowLeft size={18} />
            {t("Retour à l’équipe", "Back to the team")}
          </BackLink>
        </TopBar>

        <HeaderCard
          as={motion.section}
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={reduceMotion ? false : { opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <HeaderGrid>
            <AvatarWrap>
              {member.photoUrl ? (
                <AvatarImg src={member.photoUrl} alt={name} />
              ) : (
                <AvatarFallback>{initialsFromName(name)}</AvatarFallback>
              )}
            </AvatarWrap>

            <HeaderInfo>
              <H1>{name}</H1>
              <Subline>
                <Pill>{role}</Pill>
                <span>{jobTitle}</span>
              </Subline>

              <MetaRow>
                <MetaItem>
                  <MapPin size={16} />
                  <span>{location}</span>
                </MetaItem>
                <MetaItem>
                  <Languages size={16} />
                  <span>{languages.join(", ") || "—"}</span>
                </MetaItem>
              </MetaRow>

              <ContactRow>
                <ContactBtn href={TEAM_PUBLIC_CONTACT.emailHref}>
                  <Mail size={16} />
                  {t("Contacter le cabinet", "Contact the firm")}
                </ContactBtn>
                <ContactBtn href={TEAM_PUBLIC_CONTACT.phoneHref}>
                  <Phone size={16} />
                  {t("Appeler le cabinet", "Call the firm")}
                </ContactBtn>
              </ContactRow>
            </HeaderInfo>
          </HeaderGrid>
        </HeaderCard>

        <Grid>
          <MainCard
            as={motion.section}
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={reduceMotion ? false : { opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06 }}
          >
            <SectionTitle>{t("À propos", "About")}</SectionTitle>
            <Text>
              {bio ||
                t("La présentation détaillée de ce membre n’est pas encore publiée. Pour toute question sur son rôle ou les domaines d’intervention du cabinet, contactez notre équipe.", "A detailed profile for this team member has not yet been published. For questions about their role or the firm’s areas of practice, please contact our team.")}
            </Text>
          </MainCard>

          <Side>
            <SideCard>
              <SideTitle>
                <BriefcaseBusiness size={16} />
                {t("Domaines", "Areas of practice")}
              </SideTitle>
              <Chips>
                {(areas.length ? areas : ["—"]).map((a) => (
                  <Chip key={a}>{a}</Chip>
                ))}
              </Chips>
            </SideCard>

            {credentials.length ? (
              <SideCard>
                <SideTitle>
                  <BadgeCheck size={16} />
                  {t("Parcours & certifications", "Education & qualifications")}
                </SideTitle>
                <Ul>
                  {credentials.map((credential) => (
                    <li key={credential}>{credential}</li>
                  ))}
                </Ul>
              </SideCard>
            ) : null}
          </Side>
        </Grid>
      </Shell>

      <div className="mt-40">
        <Footer />
      </div>
    </Page>
  );
}

/* =========================================================
   STYLES — cohérents avec ta page équipe
========================================================= */
const floatSoft = keyframes`
  0%, 100% { transform: translateY(0px); opacity: 0.9; }
  50% { transform: translateY(-10px); opacity: 1; }
`;

const Page = styled.div`
  position: relative;
  min-height: 100vh;
  color: ${colors.white};
  background: radial-gradient(
      1200px 600px at 15% 10%,
      rgba(135, 206, 235, 0.18),
      transparent 55%
    ),
    radial-gradient(
      900px 500px at 85% 0%,
      rgba(52, 146, 208, 0.16),
      transparent 55%
    ),
    linear-gradient(
      180deg,
      ${colors.blueMarine} 0%,
      ${colors.bgDark} 60%,
      ${colors.bgDark} 100%
    );
  overflow: hidden;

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

const BackdropGlow = styled.div`
  position: absolute;
  inset: -120px;
  background: radial-gradient(
      600px 380px at 20% 20%,
      rgba(140, 189, 214, 0.2),
      transparent 60%
    ),
    radial-gradient(
      520px 360px at 80% 30%,
      rgba(72, 101, 129, 0.4),
      transparent 55%
    ),
    radial-gradient(
      580px 420px at 50% 95%,
      rgba(52, 146, 208, 0.1),
      transparent 65%
    );
  filter: blur(6px);
  pointer-events: none;
  animation: ${floatSoft} 10s ease-in-out infinite;
`;

const Shell = styled.div`
  position: relative;
  width: min(1200px, calc(100% - 40px));
  margin: 0 auto;
  padding: 32px 0 56px;
`;

const GlassCard = styled.div`
  background: linear-gradient(
    180deg,
    rgba(16, 18, 36, 0.62) 40%,
    rgba(16, 18, 36, 0.46) 60%
  );
  box-shadow: 0 24px 70px rgba(0, 0, 0, 0.45);
  backdrop-filter: blur(10px);
  border-radius: var(--aod-radius);
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 18px;
`;

const TopBar = styled.div`
  margin-bottom: 12px;
`;

const BackLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: ${colors.skyBlue};
  font-weight: 900;
  padding: 10px 12px;
  border-radius: var(--aod-radius);
  border: 1px solid rgba(135, 206, 235, 0.22);
  background: rgba(135, 206, 235, 0.08);

  &:hover {
    background: rgba(135, 206, 235, 0.12);
  }
`;

const HeaderCard = styled(GlassCard)`
  padding: 18px;
`;

const HeaderGrid = styled.div`
  display: grid;
  grid-template-columns: 140px 1fr;
  gap: 14px;

  @media (max-width: 820px) {
    grid-template-columns: 1fr;
  }
`;

const AvatarWrap = styled.div`
  width: 140px;
  height: 140px;
  border-radius: var(--aod-radius);
  overflow: hidden;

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
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.04);

  @media (max-width: 820px) {
    width: 120px;
    height: 120px;
  }
`;

const AvatarImg = styled.img.attrs({ loading: "lazy", decoding: "async" })`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
`;

const AvatarFallback = styled.div`
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
  font-weight: 900;
  font-size: 28px;
  letter-spacing: 0.06em;
  color: ${colors.white};
  background: linear-gradient(
    135deg,
    rgba(135, 206, 235, 0.3),
    rgba(52, 146, 208, 0.18)
  );
`;

const HeaderInfo = styled.div`
  display: grid;
  gap: 10px;
`;

const H1 = styled.h1`
  margin: 0;
  font-size: clamp(22px, 2.2vw, 32px);
  letter-spacing: -0.02em;
`;

const Subline = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  color: rgba(255, 255, 255, 0.8);
`;

const Pill = styled.div`
  font-size: 12px;
  padding: 6px 10px;
  border-radius: 999px;
  border: 1px solid rgba(52, 146, 208, 0.22);
  background: rgba(52, 146, 208, 0.08);
  color: ${colors.skyBlue};
  font-weight: 900;
`;

const MetaRow = styled.div`
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
`;

const MetaItem = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13.5px;
  color: rgba(255, 255, 255, 0.84);

  svg {
    color: ${colors.blueDarkSky};
  }
`;

const ContactRow = styled.div`
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
`;

const ContactBtn = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  height: 40px;
  padding: 0 12px;
  border-radius: var(--aod-radius);
  border: 1px solid rgba(135, 206, 235, 0.22);
  background: rgba(135, 206, 235, 0.08);
  color: ${colors.skyBlue};
  text-decoration: none;
  font-weight: 900;

  &:hover {
    background: rgba(135, 206, 235, 0.12);
  }
`;

const Grid = styled.div`
  margin-top: 12px;
  display: grid;
  grid-template-columns: 1.25fr 0.75fr;
  gap: 12px;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`;

const MainCard = styled(GlassCard)``;

const SectionTitle = styled.div`
  font-weight: 900;
  font-size: 13px;
  color: ${colors.skyBlue};
  letter-spacing: 0.02em;
  text-transform: uppercase;
  margin-bottom: 10px;
`;

const Text = styled.p`
  margin: 0;
  white-space: pre-line;
  color: rgba(255, 255, 255, 0.84);
  font-size: 13.5px;
  line-height: 1.65;
`;

const Side = styled.div`
  display: grid;
  gap: 12px;
`;

const SideCard = styled(GlassCard)``;

const SideTitle = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-weight: 900;
  font-size: 12.5px;
  color: ${colors.skyBlue};
  letter-spacing: 0.02em;
  text-transform: uppercase;
  margin-bottom: 10px;

  svg {
    color: ${colors.blueDarkSky};
  }
`;

const Chips = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const Chip = styled.div`
  font-size: 12px;
  padding: 7px 10px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(16, 18, 36, 0.22);
  color: rgba(255, 255, 255, 0.86);
`;

const Ul = styled.ul`
  margin: 0;
  padding-left: 18px;
  color: rgba(255, 255, 255, 0.84);
  font-size: 13.5px;
  line-height: 1.6;

  li {
    margin: 6px 0;
  }
`;
