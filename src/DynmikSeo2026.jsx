// src/DynmikSeo2026.jsx
import { useMemo } from "react";
import { useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import PropTypes from "prop-types";
import { canonicalUrl as buildCanonicalUrl } from "./seoConfig";
import { useLanguage } from "./LanguageContext";

function SEO({
  title,
  description,
  keywords,

  // Options SEO avancées (facultatives)
  canonicalUrl,
  ogImage,
  imageAlt,
  ogType = "website",
  ogLocale = "fr_GN",
  siteName = "AOD AVOCATS",
  lang,
  twitterSite,
  noIndex = false,
  schema, // objet JSON-LD (ou tableau d'objets)
}) {
  const { pathname } = useLocation();
  const { language } = useLanguage();
  const resolvedLanguage = lang || language;
  const resolvedUrl = buildCanonicalUrl(canonicalUrl || pathname);

  const robotsContent = useMemo(() => {
    if (noIndex) return "noindex, nofollow";
    // Bon standard “safe” SEO
    return "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";
  }, [noIndex]);

  const schemaString = useMemo(() => {
    if (!schema) return null;
    try {
      return JSON.stringify(schema);
    } catch {
      return null;
    }
  }, [schema]);

  return (
    <Helmet htmlAttributes={{ lang: resolvedLanguage }}>
      {/* Base */}
      <meta charSet="utf-8" />
      {title ? <title>{title}</title> : null}
      {description ? <meta name="description" content={description} /> : null}
      {keywords ? <meta name="keywords" content={keywords} /> : null}

      {/* Robots */}
      <meta name="robots" content={robotsContent} />

      {/* Canonical */}
      {resolvedUrl ? <link rel="canonical" href={resolvedUrl} /> : null}

      {/* Open Graph */}
      {title ? <meta property="og:title" content={title} /> : null}
      {siteName ? <meta property="og:site_name" content={siteName} /> : null}
      {ogLocale ? <meta property="og:locale" content={ogLocale} /> : null}
      {description ? <meta property="og:description" content={description} /> : null}
      {resolvedUrl ? <meta property="og:url" content={resolvedUrl} /> : null}
      {ogType ? <meta property="og:type" content={ogType} /> : null}
      {ogImage ? <meta property="og:image" content={ogImage} /> : null}
      {ogImage && imageAlt ? (
        <meta property="og:image:alt" content={imageAlt} />
      ) : null}

      {/* Twitter */}
      <meta
        name="twitter:card"
        content={ogImage ? "summary_large_image" : "summary"}
      />
      {twitterSite ? <meta name="twitter:site" content={twitterSite} /> : null}
      {title ? <meta name="twitter:title" content={title} /> : null}
      {description ? <meta name="twitter:description" content={description} /> : null}
      {ogImage ? <meta name="twitter:image" content={ogImage} /> : null}
      {ogImage && imageAlt ? (
        <meta name="twitter:image:alt" content={imageAlt} />
      ) : null}

      {/* JSON-LD */}
      {schemaString ? (
        <script type="application/ld+json">{schemaString}</script>
      ) : null}
    </Helmet>
  );
}

export default SEO;

SEO.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string,
  keywords: PropTypes.string,
  canonicalUrl: PropTypes.string,
  ogImage: PropTypes.string,
  imageAlt: PropTypes.string,
  ogType: PropTypes.string,
  ogLocale: PropTypes.string,
  siteName: PropTypes.string,
  lang: PropTypes.string,
  twitterSite: PropTypes.string,
  noIndex: PropTypes.bool,
  schema: PropTypes.oneOfType([PropTypes.object, PropTypes.array]),
};
