import { Helmet } from "react-helmet-async";
import PropTypes from "prop-types";

const DEFAULT_IMAGE = "https://www.aod-avocats.com/img/aodurl.png";
const DEFAULT_IMAGE_ALT = "AOD Avocats, cabinet d’avocats à Conakry";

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

const SEO = ({
  title,
  description,
  keywords,
  url,
  image = DEFAULT_IMAGE,
  imageAlt = DEFAULT_IMAGE_ALT,
  type = "website",
  imageWidth,
  imageHeight,
}) => {
  const imageType = getImageType(image);

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      {url && <link rel="canonical" href={url} />}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:image:secure_url" content={image} />
      <meta property="og:image:alt" content={imageAlt} />
      {imageType && <meta property="og:image:type" content={imageType} />}
      {imageWidth && <meta property="og:image:width" content={imageWidth} />}
      {imageHeight && <meta property="og:image:height" content={imageHeight} />}
      {url && <meta property="og:url" content={url} />}
      <meta property="og:site_name" content="AOD AVOCATS" />
      <meta property="og:locale" content="fr_FR" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:image:alt" content={imageAlt} />
    </Helmet>
  );
};

export default SEO;

SEO.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string,
  keywords: PropTypes.string,
  url: PropTypes.string,
  image: PropTypes.string,
  imageAlt: PropTypes.string,
  type: PropTypes.string,
  imageWidth: PropTypes.string,
  imageHeight: PropTypes.string,
};
