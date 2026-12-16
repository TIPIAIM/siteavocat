import { Helmet } from "react-helmet-async";
import PropTypes from "prop-types";
import { useLocation } from "react-router-dom";
import { canonicalUrl, SITE_URL } from "../../seoConfig";
import { useLanguage } from "../../LanguageContext";

const DEFAULT_IMAGE = "https://www.aod-avocats.com/img/aodurl.png";
const DEFAULT_IMAGE_ALT = "AOD Avocats, law firm in Conakry";

const getImageType = (image) => {
  const extension = image.split("?")[0].split(".").pop().toLowerCase();
  const types = {
    avif: "image/avif",
    gif: "image/gif",
    jpeg: "image/jpeg",
    jpg: "image/jpeg",
    png: "image/png",
    webp: "image/webp",
  };

  return types[extension];
};

const normalizeImageUrl = (image) => {
  try {
    const imageUrl = new URL(image, SITE_URL);
    if (imageUrl.hostname === "aod-avocats.com") {
      imageUrl.hostname = "www.aod-avocats.com";
    }
    return imageUrl.href;
  } catch {
    return image;
  }
};

const SEO = ({
  title,
  description,
  ogDescription,
  keywords,
  url,
  image = DEFAULT_IMAGE,
  imageAlt,
  type = "website",
  imageWidth,
  imageHeight,
}) => {
  const { pathname } = useLocation();
  const { language } = useLanguage();
  const canonical = canonicalUrl(url || pathname);
  const resolvedImage = normalizeImageUrl(image);
  const resolvedOgDescription = ogDescription || description;
  const resolvedImageAlt =
    imageAlt ||
    (language === "en"
      ? DEFAULT_IMAGE_ALT
      : "AOD Avocats, cabinet d’avocats à Conakry");
  const imageType = getImageType(resolvedImage);

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta
        name="robots"
        content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
      />
      <link rel="canonical" href={canonical} />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={resolvedOgDescription} />
      <meta property="og:image" content={resolvedImage} />
      <meta property="og:image:secure_url" content={resolvedImage} />
      <meta property="og:image:alt" content={resolvedImageAlt} />
      {imageType && <meta property="og:image:type" content={imageType} />}
      {imageWidth && <meta property="og:image:width" content={imageWidth} />}
      {imageHeight && <meta property="og:image:height" content={imageHeight} />}
      <meta property="og:url" content={canonical} />
      <meta property="og:site_name" content="AOD AVOCATS" />
      <meta
        property="og:locale"
        content={language === "en" ? "en_GB" : "fr_GN"}
      />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={resolvedOgDescription} />
      <meta name="twitter:image" content={resolvedImage} />
      <meta name="twitter:image:alt" content={resolvedImageAlt} />
    </Helmet>
  );
};

export default SEO;

SEO.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string,
  ogDescription: PropTypes.string,
  keywords: PropTypes.string,
  url: PropTypes.string,
  image: PropTypes.string,
  imageAlt: PropTypes.string,
  type: PropTypes.string,
  imageWidth: PropTypes.string,
  imageHeight: PropTypes.string,
};
