import { lazy, Suspense } from "react";
import { useLanguage } from "../../LanguageContext";
import SEO from "../../DynmikSeo2026";
import {
  ABOUT_PAGE_DESCRIPTION,
  ABOUT_PAGE_IMAGE,
  ABOUT_PAGE_IMAGE_ALT,
  ABOUT_PAGE_KEYWORDS,
  ABOUT_PAGE_PATH,
  ABOUT_PAGE_TITLE,
  ABOUT_PAGE_TITLE_EN,
  ABOUT_PAGE_DESCRIPTION_EN,
  ABOUT_PAGE_KEYWORDS_EN,
  ABOUT_PAGE_IMAGE_ALT_EN,
} from "./aboutData";

const Headerapropos = lazy(() => import("./Headerapropos"));
const Aproposzeo = lazy(() => import("./Aproposzeo"));
const Aproposdeux = lazy(() => import("./Apropos2"));
const Footer = lazy(() => import("../Accueil/Footerr"));

export default function Apropos() {
  const { language } = useLanguage();
  const english = language === "en";
  return (
    <main>
      <SEO
        title={english ? ABOUT_PAGE_TITLE_EN : ABOUT_PAGE_TITLE}
        description={english ? ABOUT_PAGE_DESCRIPTION_EN : ABOUT_PAGE_DESCRIPTION}
        keywords={english ? ABOUT_PAGE_KEYWORDS_EN : ABOUT_PAGE_KEYWORDS}
        canonicalUrl={`https://www.aod-avocats.com${ABOUT_PAGE_PATH}`}
        ogImage={ABOUT_PAGE_IMAGE}
        imageAlt={english ? ABOUT_PAGE_IMAGE_ALT_EN : ABOUT_PAGE_IMAGE_ALT}
        ogType="website"
        siteName="AOD AVOCATS"
        lang={language}
        ogLocale={english ? "en_GB" : "fr_GN"}
      />
      <Suspense fallback={<div className="page-loading" role="status">{english ? "Loading…" : "Chargement…"}</div>}>
        <Headerapropos />
      </Suspense>
      <Suspense fallback={<div className="page-loading" role="status">{english ? "Loading…" : "Chargement…"}</div>}>
        <Aproposdeux />
      </Suspense>
      <Suspense fallback={<div className="page-loading" role="status">{english ? "Loading…" : "Chargement…"}</div>}>
        <Aproposzeo />
      </Suspense>
      <Suspense fallback={<div className="page-loading" role="status">{english ? "Loading…" : "Chargement…"}</div>}>
        <Footer />
      </Suspense>
    </main>
  );
}
