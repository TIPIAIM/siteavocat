import { images } from "../../assets/images";
import Fatoumata from "../../assets/keit.jpg";
import pol from "../../assets/pol.jpeg";

export const TEAM_SITE_URL = "https://www.aod-avocats.com";
export const TEAM_PAGE_PATH = "/equipe-cabinet";
export const TEAM_PAGE_TITLE =
  "L’équipe AOD AVOCATS à Conakry | Avocats et juristes";
export const TEAM_PAGE_DESCRIPTION =
  "Rencontrez les avocats, juristes et membres de l’équipe AOD AVOCATS à Conakry, en Guinée. Découvrez leurs fonctions et domaines d’intervention.";
export const TEAM_PAGE_IMAGE =
  "https://res.cloudinary.com/dueu8nf5j/image/upload/f_jpg/v1751718573/maitre7_hjlxl1.avif";

export const TEAM_PUBLIC_CONTACT = {
  email: "contact@aod-avocats.com",
  emailHref: "mailto:contact@aod-avocats.com",
  phone: "+224 622 253 536",
  phoneHref: "tel:+224622253536",
};

export const TEAM_MEMBERS = [
  {
    id: "m-1",
    slug: "me-amadou-oury-diallo",
    fullName: "Me Amadou Oury Diallo",
    role: "Avocat",
    title: "Avocat au Barreau",
    practiceAreas: ["Droit des affaires", "Contentieux", "Contrats"],
    languages: ["Français"],
    location: "Conakry, Guinée",
    photoUrl: images.maitre3,
    bioLong: "",
    credentials: [],
  },
  {
    id: "m-4",
    slug: "djeinabou-soumah",
    fullName: "Djeinabou M. Soumah",
    role: "Juriste",
    title: "Juriste-conseil",
    practiceAreas: [
      "Droit des affaires",
      "Droit social",
      "Droit de la famille",
      "Droit pénal",
    ],
    languages: ["Français", "Anglais (débutant)"],
    location: "Conakry, Guinée",
    bioLong:
      "Djeinabou M. Soumah exerce en qualité de juriste au sein du cabinet AOD AVOCATS. Titulaire d’une licence en droit des affaires, elle poursuit un master dans cette discipline. Elle accompagne les particuliers et les opérateurs économiques en conseil comme en contentieux, et s’intéresse notamment à la gouvernance d’entreprise, à la conformité juridique et à la sécurisation des activités économiques.",
    credentials: [
      "Licence en droit des affaires",
      "Master en droit des affaires en cours",
    ],
  },
  {
    id: "m-2",
    slug: "abdoulaye-bangoura",
    fullName: "Abdoulaye Bangoura",
    role: "Juriste",
    title: "Juriste-conseil",
    practiceAreas: ["Veille juridique", "Rédaction", "Conformité"],
    languages: ["Français"],
    location: "Conakry, Guinée",
    photoUrl: images.mbangou,
    bioLong:
      "Abdoulaye Bangoura est juriste collaborateur au sein du cabinet AOD AVOCATS. Titulaire d’une maîtrise en droit de l’Université Général Lansana Conté de Sonfonia, à Conakry, il poursuit un master en droit des affaires et du contentieux. Il a exercé comme juriste interne au cabinet KLG de 2012 à 2022 et a également été membre de la commission électorale de la Fédération guinéenne de football.",
    credentials: [
      "Maîtrise en droit — Université Général Lansana Conté de Sonfonia",
      "Master en droit des affaires et du contentieux en cours",
    ],
  },
  {
    id: "m-3",
    slug: "paul-asterix-lamah",
    fullName: "Paul Astérix Lamah",
    role: "Juriste",
    title: "Juriste-conseil",
    practiceAreas: [
      "Droit des affaires",
      "Contentieux civil et commercial",
      "Droit minier et énergie",
      "Droit social",
      "Droit immobilier et maritime",
      "Environnement et contenu local",
    ],
    languages: ["Français", "Anglais (intermédiaire)"],
    location: "Conakry, Guinée",
    photoUrl: pol,
    bioLong:
      "Paul Astérix Lamah exerce comme juriste au sein du cabinet AOD AVOCATS, avec une orientation vers le droit des affaires et les enjeux juridiques de l’entreprise. Titulaire d’une licence en droit des affaires et d’un master en droit privé fondamental de l’Université Général Lansana Conté, il finalise un mémoire portant sur la fusion des sociétés commerciales. Il accompagne les particuliers et les opérateurs économiques dans la création et la structuration de sociétés, les restructurations et la gouvernance d’entreprise. Il intervient également dans les contentieux civils et commerciaux, notamment en recouvrement de créances, ainsi que sur des questions minières, immobilières, maritimes, sociales, environnementales et de contenu local.",
    credentials: [
      "Licence en droit des affaires",
      "Master en droit privé fondamental",
      "Mémoire sur la fusion des sociétés commerciales en cours",
    ],
  },
  {
    id: "m-5",
    slug: "kadiatou-camara",
    fullName: "Kadiatou Camara",
    role: "Stagiaire",
    title: "Juriste stagiaire",
    practiceAreas: [
      "Droit pénal",
      "Droit foncier et domanial",
      "Droit patrimonial de la famille",
      "Droit des sûretés",
    ],
    languages: ["Français", "Anglais (niveau intermédiaire)"],
    location: "Conakry, Guinée",
    photoUrl: images.keitaseul2,
    bioLong: "",
    credentials: ["Diplômée en droit — spécialisation carrières judiciaires"],
  },
  {
    id: "m-6",
    slug: "fatoumata-keita",
    fullName: "Fatoumata Keita",
    role: "Administration",
    title: "Accueil et coordination",
    practiceAreas: ["Accueil", "Organisation", "Relation client"],
    languages: ["Français"],
    location: "Conakry, Guinée",
    photoUrl: Fatoumata,
    bioLong: "",
    credentials: [],
  },
  {
    id: "m-7",
    slug: "naromba-keita",
    fullName: "Naromba Keita",
    role: "Secrétariat",
    title: "Secrétaire",
    practiceAreas: ["Accueil", "Organisation", "Relation client"],
    languages: ["Français"],
    location: "Conakry, Guinée",
    photoUrl: images.naroumb,
    bioLong: "",
    credentials: [],
  },
];
