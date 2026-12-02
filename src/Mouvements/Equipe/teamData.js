import { images } from "../../assets/images";
import Fatoumata from "../../assets/keit.jpg";
import pol from "../../assets/pol.jpeg";
import { BUSINESS_INFO, SITE_URL } from "../../seoConfig";

export const TEAM_SITE_URL = SITE_URL;
export const TEAM_PAGE_PATH = "/equipe-cabinet";
export const TEAM_PAGE_TITLE =
  "L’équipe AOD AVOCATS à Conakry | Avocats et juristes";
export const TEAM_PAGE_DESCRIPTION =
  "Rencontrez les avocats, juristes et membres de l’équipe AOD AVOCATS à Conakry, en Guinée. Découvrez leurs fonctions et domaines d’intervention.";
export const TEAM_PAGE_TITLE_EN =
  "The AOD AVOCATS team in Conakry | Lawyers and legal advisers";
export const TEAM_PAGE_DESCRIPTION_EN =
  "Meet the lawyers, legal advisers and support staff at AOD AVOCATS in Conakry, Guinea. Learn about their roles and areas of practice.";
export const TEAM_PAGE_IMAGE =
  "https://res.cloudinary.com/dueu8nf5j/image/upload/f_jpg/v1751718573/maitre7_hjlxl1.avif";

export const TEAM_PUBLIC_CONTACT = {
  email: "contact@aod-avocats.com",
  emailHref: "mailto:contact@aod-avocats.com",
  phone: BUSINESS_INFO.phone,
  phoneHref: BUSINESS_INFO.phoneHref,
};

export const TEAM_MEMBERS = [
  {
    id: "m-1",
    slug: "me-amadou-oury-diallo",
    fullName: "Me Amadou Oury DIALLO",
    role: "Avocat",
    roleEn: "Lawyer",
    title: "Avocat au Barreau",
    titleEn: "Lawyer",
    practiceAreas: ["Droit des affaires", "Contentieux", "Contrats"],
    practiceAreasEn: ["Business law", "Dispute resolution", "Contracts"],
    languages: ["Français"],
    languagesEn: ["French"],
    location: "Conakry, Guinée",
    locationEn: "Conakry, Guinea",
    photoUrl: images.maitre3,
    bioLong: "",
    credentials: [],
  },
  {//TEAM_PAGE_IMAGE
    id: "m-4",
    slug: "djeinabou-soumah",
    fullName: "Djeinabou M. SOUMAH",
    role: "Juriste",
    roleEn: "Legal adviser",
    title: "Juriste-conseil",
    titleEn: "Legal adviser",
        photoUrl: images.logoAODnoir,

    practiceAreas: [
      "Droit des affaires",
      "Droit social",
      "Droit de la famille",
      "Droit pénal",
    ],
    practiceAreasEn: [
      "Business law",
      "Labour law",
      "Family law",
      "Criminal law",
    ],
    languages: ["Français", "Anglais (débutant)"],
    languagesEn: ["French", "English (beginner)"],
    location: "Conakry, Guinée",
    locationEn: "Conakry, Guinea",
    bioLong:
      "Djeinabou M. Soumah exerce en qualité de juriste au sein du cabinet AOD AVOCATS. Titulaire d’une licence en droit des affaires, elle poursuit un master dans cette discipline. Elle accompagne les particuliers et les opérateurs économiques en conseil comme en contentieux, et s’intéresse notamment à la gouvernance d’entreprise, à la conformité juridique et à la sécurisation des activités économiques.",
    bioLongEn:
      "Djeinabou M. Soumah works as a legal adviser at AOD AVOCATS. She holds a degree in business law and is pursuing a master’s degree in the same field. She advises and represents individuals and business operators, with particular interests in corporate governance, legal compliance and the protection of business activities.",
    credentials: [
      "Licence en droit des affaires",
      "Master en droit des affaires en cours",
    ],
    credentialsEn: [
      "Degree in business law",
      "Master’s degree in business law (in progress)",
    ],
  },
  
  {
    id: "m-2",
    slug: "abdoulaye-bangoura",
    fullName: "Abdoulaye BANGOURA",
    role: "Juriste",
    roleEn: "Legal adviser",
    title: "Juriste-conseil",
    titleEn: "Legal adviser",
    practiceAreas: ["Veille juridique", "Rédaction", "Conformité"],
    practiceAreasEn: ["Legal monitoring", "Drafting", "Compliance"],
    languages: ["Français"],
    languagesEn: ["French"],
    location: "Conakry, Guinée",
    locationEn: "Conakry, Guinea",
    photoUrl: images.mbangou,
    bioLong:
      "Abdoulaye Bangoura est juriste collaborateur au sein du cabinet AOD AVOCATS. Titulaire d’une maîtrise en droit de l’Université Général Lansana Conté de Sonfonia, à Conakry, il poursuit un master en droit des affaires et du contentieux. Il a exercé comme juriste interne au cabinet KLG de 2012 à 2022 et a également été membre de la commission électorale de la Fédération guinéenne de football.",
    bioLongEn:
      "Abdoulaye Bangoura is an associate legal adviser at AOD AVOCATS. He holds a master’s degree in law from the Université Général Lansana Conté de Sonfonia in Conakry and is pursuing a further master’s degree in business law and dispute resolution. He worked as in-house counsel at KLG from 2012 to 2022 and also served on the electoral commission of the Guinean Football Federation.",
    credentials: [
      "Maîtrise en droit — Université Général Lansana Conté de Sonfonia",
      "Master en droit des affaires et du contentieux en cours",
    ],
    credentialsEn: [
      "Master’s degree in law — Université Général Lansana Conté de Sonfonia",
      "Master’s degree in business law and dispute resolution (in progress)",
    ],
  },
  {
    id: "m-3",
    slug: "paul-asterix-lamah",
    fullName: "Paul Astérix LAMAH",
    role: "Juriste",
    roleEn: "Legal adviser",
    title: "Juriste-conseil",
    titleEn: "Legal adviser",
    practiceAreas: [
      "Droit des affaires",
      "Contentieux civil et commercial",
      "Droit minier et énergie",
      "Droit social",
      "Droit immobilier et maritime",
      "Environnement et contenu local",
    ],
    practiceAreasEn: [
      "Business law",
      "Civil and commercial disputes",
      "Mining and energy law",
      "Labour law",
      "Real estate and maritime law",
      "Environment and local content",
    ],
    languages: ["Français", "Anglais (intermédiaire)"],
    languagesEn: ["French", "English (intermediate)"],
    location: "Conakry, Guinée",
    locationEn: "Conakry, Guinea",
    photoUrl: pol,
    bioLong:
      "Paul Astérix Lamah exerce comme juriste au sein du cabinet AOD AVOCATS, avec une orientation vers le droit des affaires et les enjeux juridiques de l’entreprise. Titulaire d’une licence en droit des affaires et d’un master en droit privé fondamental de l’Université Général Lansana Conté, il finalise un mémoire portant sur la fusion des sociétés commerciales. Il accompagne les particuliers et les opérateurs économiques dans la création et la structuration de sociétés, les restructurations et la gouvernance d’entreprise. Il intervient également dans les contentieux civils et commerciaux, notamment en recouvrement de créances, ainsi que sur des questions minières, immobilières, maritimes, sociales, environnementales et de contenu local.",
    bioLongEn:
      "Paul Astérix Lamah is a legal adviser at AOD AVOCATS, focusing on business law and the legal needs of businesses. He holds a degree in business law and a master’s degree in fundamental private law from the Université Général Lansana Conté, and is completing a dissertation on mergers of commercial companies. He advises individuals and business operators on company formation and structuring, reorganisations and corporate governance. He also handles civil and commercial disputes, including debt recovery, as well as mining, real estate, maritime, labour, environmental and local-content matters.",
    credentials: [
      "Licence en droit des affaires",
      "Master en droit privé fondamental",
      "Mémoire sur la fusion des sociétés commerciales en cours",
    ],
    credentialsEn: [
      "Degree in business law",
      "Master’s degree in fundamental private law",
      "Dissertation on mergers of commercial companies (in progress)",
    ],
  },
  {
    id: "m-5",
    slug: "kadiatou-camara",
    fullName: "me Kadiatou CAMARA",
    role: "Stagiaire",
    roleEn: "Trainee",
    title: "Juriste stagiaire",
    titleEn: "Trainee legal adviser",
    practiceAreas: [
      "Droit pénal",
      "Droit foncier et domanial",
      "Droit patrimonial de la famille",
      "Droit des sûretés",
    ],
    practiceAreasEn: [
      "Criminal law",
      "Land and property law",
      "Family property law",
      "Security interests",
    ],
    languages: ["Français", "Anglais (niveau intermédiaire)"],
    languagesEn: ["French", "English (intermediate)"],
    location: "Conakry, Guinée",
    locationEn: "Conakry, Guinea",
    photoUrl: images.logoAODnoir,
    bioLong: "",
    credentials: ["Diplômée en droit — spécialisation carrières judiciaires"],
    credentialsEn: ["Law graduate — judicial careers specialisation"],
  },
  {
    id: "m-6",
    slug: "fatoumata-keita",
    fullName: "Fatoumata KEITA",
    role: "Administration",
    roleEn: "Administration",
    title: "Accueil et coordination",
    titleEn: "Reception and coordination",
    practiceAreas: ["Accueil", "Organisation", "Relation client"],
    practiceAreasEn: ["Reception", "Organisation", "Client relations"],
    languages: ["Français"],
    languagesEn: ["French"],
    location: "Conakry, Guinée",
    locationEn: "Conakry, Guinea",
    photoUrl: Fatoumata,
    bioLong: "",
    credentials: [],
  }
];
