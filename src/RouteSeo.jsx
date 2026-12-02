import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { PAGE_SEO, PAGE_ALIASES, canonicalUrl, SITE_IMAGE } from "./seoConfig";

export default function RouteSeo() {
  const { pathname } = useLocation();
  const path = pathname.replace(/\/+$/, "") || "/";
  const page = PAGE_SEO[PAGE_ALIASES[path] || path];
  const article = ["/affaire", "/securite", "/penal", "/fiscalite", "/minier", "/famille"].includes(path);
  // Detailed articles and profiles already provide their own metadata and noindex states.
  const ownMetadata = article || path.startsWith("/equipe-cabinet/");
  return (
    <Helmet>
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
      {page && <meta property="og:locale" content="fr_GN" />}
      {page && <meta name="twitter:card" content="summary" />}
      {page && <meta name="twitter:title" content={page.title} />}
      {page && <meta name="twitter:description" content={page.description} />}
      {page && <meta name="twitter:image" content={SITE_IMAGE} />}
    </Helmet>
  );
}
