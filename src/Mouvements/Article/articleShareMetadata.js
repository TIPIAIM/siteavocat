import { images } from "../../assets/images";
import { SITE_URL } from "../../seoConfig";

const CLOUDINARY_UPLOAD_PATH = "/image/upload/";

export function createSocialImageUrl(image) {
  const uploadIndex = image.indexOf(CLOUDINARY_UPLOAD_PATH);

  if (uploadIndex === -1) {
    throw new Error(`Article share image is not a Cloudinary upload: ${image}`);
  }

  const uploadPathStart = uploadIndex + CLOUDINARY_UPLOAD_PATH.length;
  const assetPath = image
    .slice(uploadPathStart)
    .replace(/\.(avif|webp|png|jpe?g)$/i, ".jpg");

  return `${image.slice(0, uploadPathStart)}c_fill,h_630,q_auto,w_1200,f_jpg/${assetPath}`;
}

const defineArticle = ({
  path,
  title,
  description,
  shareDescription = description,
  keywords,
  image,
  imageAlt,
}) => ({
  path,
  title,
  description,
  shareDescription,
  keywords,
  image,
  imageAlt,
  shareImage: createSocialImageUrl(image),
  url: `${SITE_URL}${path}`,
});

const englishMetadata = {
  affaires: {
    title: "The importance of contracts in business law | AOD Avocats",
    description:
      "Discover how a well-drafted contract can protect your legal and commercial interests.",
    keywords: "business law, commercial contracts, Guinea, AOD Avocats",
    imageAlt: "Legal documents illustrating business law",
  },
  "cession-parts-sarl": {
    title: "Selling shares in an SARL to a third party | AOD Avocats",
    description:
      "Understand the OHADA rules on approval, silence and the transfer of SARL shares to a third party.",
    shareDescription:
      "Selling SARL shares to an outsider? Learn the OHADA approval rules, when silence counts as consent and how to protect the transfer.",
    keywords: "OHADA, SARL, transfer of shares, business law, Guinea",
    imageAlt: "Illustration of business law",
  },
  social: {
    title: "Employment and social security law | AOD Avocats",
    description:
      "An overview of workplace rules and their role in employment relationships.",
    keywords: "employment law, social security, Guinea, AOD Avocats",
    imageAlt: "Professional discussion about labour law",
  },
  penal: {
    title: "Legal analysis of the presidential pardon | AOD Avocats",
    description:
      "Examination of the legal implications of the presidential pardon granted to Moussa Dadis Camara.",
    keywords: "criminal law, Guinea, presidential pardon, AOD Avocats",
    imageAlt: "Barrister in court dress in a courtroom",
  },
  fiscalite: {
    title: "The impact of taxation | AOD Avocats",
    description:
      "Understand how tax decisions affect the management, compliance and growth of businesses.",
    keywords: "taxation, business, Guinea, AOD Avocats",
    imageAlt: "Digital tools illustrating business tax issues",
  },
  minier: {
    title: "Mining and environmental disputes | AOD Avocats",
    description:
      "An overview of the legal and environmental issues associated with mining activities.",
    keywords: "mining law, environmental law, Guinea, AOD Avocats",
    imageAlt: "Mining site",
  },
  famille: {
    title: "Family law and mediation | AOD Avocats",
    description:
      "Information resources to help explain mediation and certain family-law issues.",
    keywords: "family law, family mediation, divorce, Guinea",
    imageAlt: "A lawyer supporting someone in a discussion",
  },
};

export function getArticleShareMetadata(key, language) {
  const metadata = articleShareMetadata[key];
  return language === "en"
    ? { ...metadata, ...englishMetadata[key] }
    : metadata;
}

export const articleShareMetadata = {
  affaires: defineArticle({
    path: "/affaire",
    title: "Importance des contrats en droit des affaires | AOD Avocats",
    description:
      "Découvrez comment un contrat bien rédigé peut protéger vos intérêts juridiques et économiques.",
    keywords: "droit des affaires, contrats commerciaux, Guinée, AOD Avocats",
    image: images.avoc3,
    imageAlt: "Documents juridiques illustrant le droit des affaires",
  }),
  "cession-parts-sarl": defineArticle({
    path: "/cession-parts-sarl",
    title:
      "Vendre ses parts de SARL à un tiers : que vaut le silence de vos associés ? | AOD Avocats",
    description:
      "Les règles OHADA d’agrément, le délai de trois mois et les précautions à prendre pour céder des parts de SARL à un tiers.",
    shareDescription:
      "Vous vendez vos parts de SARL à un tiers ? Découvrez les règles OHADA d’agrément, l’effet du silence après trois mois et les précautions pour sécuriser la cession.",
    keywords:
      "OHADA, SARL, cession de parts sociales, agrément, droit des affaires, Guinée",
    image: images.cessionPartsSarl1,
    imageAlt: "Illustration du droit des affaires",
  }),
  social: defineArticle({
    path: "/securite",
    title: "Droit social et sécurité sociale | AOD Avocats",
    description:
      "Un éclairage sur le règlement intérieur et son rôle dans les relations de travail.",
    keywords: "droit social, sécurité sociale, Guinée, AOD Avocats",
    image: images.travail,
    imageAlt: "Échanges professionnels autour du droit du travail",
  }),
  penal: defineArticle({
    path: "/penal",
    title: "Analyse juridique de la grâce présidentielle | AOD Avocats",
    description:
      "Examen des implications juridiques de la grâce présidentielle accordée à Moussa Dadis Camara.",
    keywords: "droit pénal, Guinée, grâce présidentielle, AOD Avocats",
    image: images.maitreetblouz,
    imageAlt: "Avocat en robe dans une salle d’audience",
  }),
  fiscalite: defineArticle({
    path: "/fiscalite",
    title: "L’impact de la fiscalité | AOD Avocats",
    description:
      "Comprendre les effets des choix fiscaux sur la gestion, la conformité et le développement des entreprises.",
    keywords: "fiscalité, entreprise, Guinée, AOD Avocats",
    image: images.technologie,
    imageAlt: "Outils numériques illustrant les enjeux fiscaux des entreprises",
  }),
  minier: defineArticle({
    path: "/minier",
    title: "Les litiges miniers et environnementaux | AOD Avocats",
    description:
      "Un aperçu des enjeux juridiques et environnementaux liés aux activités minières.",
    keywords: "droit minier, droit environnemental, Guinée, AOD Avocats",
    image: images.mine,
    imageAlt: "Site d’exploitation minière",
  }),
  famille: defineArticle({
    path: "/famille",
    title: "Droit de la famille et médiation | AOD Avocats",
    description:
      "Des ressources d’information pour mieux comprendre la médiation et certains enjeux familiaux.",
    keywords: "droit de la famille, médiation familiale, divorce, Guinée",
    image: images.moe0384,
    imageAlt: "Avocate accompagnant une personne lors d’un échange",
  }),
};
