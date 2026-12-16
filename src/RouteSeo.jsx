import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import {
  PAGE_SEO,
  PAGE_SEO_EN,
  PAGE_ALIASES,
  canonicalUrl,
  SITE_IMAGE,
} from "./seoConfig";
import { useLanguage } from "./LanguageContext";

export default function RouteSeo() {
  const { pathname } = useLocation();
  const { language } = useLanguage();
  const path = pathname.replace(/\/+$/, "") || "/";
  const pageKey = PAGE_ALIASES[path] || path;
  const page = language === "en" ? PAGE_SEO_EN[pageKey] : PAGE_SEO[pageKey];
  const article = ["/affaire", "/securite", "/penal", "/fiscalite", "/minier", "/famille", "/cession-parts-sarl"].includes(path);
  // Detailed articles and profiles already provide their own metadata and noindex states.
  const ownMetadata = article || path.startsWith("/equipe-cabinet/");
  return (
    <Helmet htmlAttributes={{ lang: language }}>
      {page && <title>{page.title}</title>}
      {page && <meta name="description" content={page.description} />}
      {!ownMetadata && <link rel="canonical" href={canonicalUrl(path)} />}
      {!ownMetadata && <meta name="robots" content={page ? "index, follow, max-image-preview:large" : "noindex, follow"} />}
      {page && <meta property="og:title" content={page.title} />}
      {page && <meta property="og:description" content={page.description} />}
      {page && <meta property="og:url" content={canonicalUrl(path)} />}
      {page && <meta property="og:image" content={SITE_IMAGE} />}
      {page && <meta property="og:type" content="website" />}
      {page && <meta property="og:site_name" content="AOD AVOCATS" />}
      {page && (
        <meta
          property="og:locale"
          content={language === "en" ? "en_GB" : "fr_GN"}
        />
      )}
      {page && <meta name="twitter:card" content="summary" />}
      {page && <meta name="twitter:title" content={page.title} />}
      {page && <meta name="twitter:description" content={page.description} />}
      {page && <meta name="twitter:image" content={SITE_IMAGE} />}
    </Helmet>
  );
}
