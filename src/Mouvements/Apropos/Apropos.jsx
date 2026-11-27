import { lazy, Suspense } from "react";
import SEO from "../../DynmikSeo2026";
import {
  ABOUT_PAGE_DESCRIPTION,
  ABOUT_PAGE_IMAGE,
  ABOUT_PAGE_IMAGE_ALT,
  ABOUT_PAGE_KEYWORDS,
  ABOUT_PAGE_PATH,
  ABOUT_PAGE_TITLE,
} from "./aboutData";

const Headerapropos = lazy(() => import("./Headerapropos"));
const Aproposzeo = lazy(() => import("./Aproposzeo"));
const Aproposdeux = lazy(() => import("./Apropos2"));
const Footer = lazy(() => import("../Accueil/Footerr"));

export default function Apropos() {
  return (
    <main>
      <SEO
        title={ABOUT_PAGE_TITLE}
        description={ABOUT_PAGE_DESCRIPTION}
        keywords={ABOUT_PAGE_KEYWORDS}
        canonicalUrl={`https://www.aod-avocats.com${ABOUT_PAGE_PATH}`}
        ogImage={ABOUT_PAGE_IMAGE}
        imageAlt={ABOUT_PAGE_IMAGE_ALT}
        ogType="website"
        siteName="AOD AVOCATS"
        lang="fr"
      />
      <Suspense fallback={<div className="page-loading" role="status">Chargement…</div>}>
        <Headerapropos />
      </Suspense>
      <Suspense fallback={<div className="page-loading" role="status">Chargement…</div>}>
        <Aproposdeux />
      </Suspense>
      <Suspense fallback={<div className="page-loading" role="status">Chargement…</div>}>
        <Aproposzeo />
      </Suspense>
      <Suspense fallback={<div className="page-loading" role="status">Chargement…</div>}>
        <Footer />
      </Suspense>
    </main>
  );
}
