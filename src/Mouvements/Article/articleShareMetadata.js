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
  keywords,
  image,
  imageAlt,
}) => ({
  path,
  title,
  description,
  keywords,
  image,
  imageAlt,
  shareImage: createSocialImageUrl(image),
  url: `${SITE_URL}${path}`,
});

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
