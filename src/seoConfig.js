export const SITE_URL = "https://www.aod-avocats.com";
export const SITE_IMAGE = `${SITE_URL}/img/aodurl.png`;
export const PAGE_SEO = {
  "/": {
    "path": "/",
    "title": "Cabinet d’avocats à Conakry | AOD AVOCATS",
    "description": "Fondé à Conakry en 2022, AOD AVOCATS accompagne particuliers et entreprises en conseil juridique et en contentieux en Guinée."
  },
  "/contact": {
    "path": "/contact",
    "title": "Contacter un avocat à Conakry | AOD AVOCATS",
    "description": "Contactez le cabinet AOD AVOCATS à Conakry : formulaire, téléphone, email et localisation pour vos besoins de conseil et de représentation."
  },
  "/apropos": {
    "path": "/apropos",
    "title": "Notre cabinet à Conakry | AOD AVOCATS",
    "description": "Découvrez AOD AVOCATS, cabinet indépendant fondé à Conakry en 2022, son histoire et ses engagements de loyauté, de rigueur et de confidentialité."
  },
  "/article": {
    "path": "/article",
    "title": "Publications et analyses juridiques | AOD AVOCATS",
    "description": "Consultez les publications du cabinet sur le droit des affaires, le droit social, la fiscalité et les questions juridiques en Guinée."
  },
  "/nosexpertises": {
    "path": "/nosexpertises",
    "title": "Domaines d’intervention en Guinée | AOD AVOCATS",
    "description": "Découvrez nos domaines d’intervention à Conakry : droit des affaires, travail, fiscalité, droit minier, pénal, famille et arbitrage."
  },
  "/savoir-faire": {
    "path": "/savoir-faire",
    "title": "Conseil et accompagnement juridique | AOD AVOCATS",
    "description": "Découvrez les prestations du cabinet à Conakry : conseil juridique, audit, assistance et représentation en contentieux pour particuliers et entreprises."
  },
  "/affairee": {
    "path": "/affairee",
    "title": "Droit des affaires à Conakry | AOD AVOCATS",
    "description": "Contrats, sociétés et gouvernance : le cabinet accompagne les entreprises et entrepreneurs en droit des affaires à Conakry et en Guinée."
  },
  "/famillee": {
    "path": "/famillee",
    "title": "Droit de la famille à Conakry | AOD AVOCATS",
    "description": "Le cabinet accompagne les particuliers en droit de la famille à Conakry, en conseil et dans le règlement de leurs différends."
  },
  "/fiscalitee": {
    "path": "/fiscalitee",
    "title": "Droit fiscal en Guinée | AOD AVOCATS",
    "description": "Le cabinet accompagne les entreprises et les particuliers en droit fiscal en Guinée : obligations, contrôles et contestations fiscales."
  },
  "/minierr": {
    "path": "/minierr",
    "title": "Droit minier et environnement en Guinée | AOD AVOCATS",
    "description": "Accompagnement juridique des activités minières en Guinée : contrats, réglementation et enjeux environnementaux avec le cabinet à Conakry."
  },
  "/securitee": {
    "path": "/securitee",
    "title": "Droit de la sécurité sociale en Guinée | AOD AVOCATS",
    "description": "Découvrez notre accompagnement en droit social et sécurité sociale pour les employeurs et les salariés en Guinée."
  },
  "/travail": {
    "path": "/travail",
    "title": "Droit du travail à Conakry | AOD AVOCATS",
    "description": "Contrats de travail, relations professionnelles et litiges sociaux : le cabinet conseille et accompagne employeurs et salariés à Conakry."
  },
  "/penall": {
    "path": "/penall",
    "title": "Défense et droit pénal à Conakry | AOD AVOCATS",
    "description": "Le cabinet accompagne les particuliers et les entreprises en droit pénal pour la défense de leurs droits et le suivi des procédures en Guinée."
  },
  "/sport": {
    "path": "/sport",
    "title": "Droit du sport en Guinée | AOD AVOCATS",
    "description": "Découvrez notre accompagnement en droit du sport : conseil, contrats et règlement des différends en Guinée."
  },
  "/arbitrage": {
    "path": "/arbitrage",
    "title": "Arbitrage et règlement des différends | AOD AVOCATS",
    "description": "Le cabinet accompagne les entreprises dans l’arbitrage et le règlement des différends commerciaux en Guinée."
  },
  "/contentieux": {
    "path": "/contentieux",
    "title": "Contentieux et représentation à Conakry | AOD AVOCATS",
    "description": "Assistance et représentation dans les litiges civils, commerciaux et sociaux à Conakry : découvrez l’accompagnement du cabinet."
  },
  "/audit": {
    "path": "/audit",
    "title": "Audit juridique en Guinée | AOD AVOCATS",
    "description": "Faites examiner vos contrats, documents et pratiques : le cabinet accompagne les organisations dans l’analyse de leurs risques juridiques en Guinée."
  },
  "/conseil": {
    "path": "/conseil",
    "title": "Conseil juridique à Conakry | AOD AVOCATS",
    "description": "Le cabinet conseille les particuliers et les entreprises à Conakry dans leurs décisions, leurs contrats et la sécurisation de leurs projets."
  },
  "/assistance-juridique": {
    "path": "/assistance-juridique",
    "title": "Assistance juridique en Guinée | AOD AVOCATS",
    "description": "Découvrez l’assistance juridique du cabinet à Conakry pour vos démarches, vos projets et la défense de vos intérêts."
  },
  "/acces-cabinet": {
    "path": "/acces-cabinet",
    "title": "Accès au cabinet à Conakry | AOD AVOCATS",
    "description": "Localisez le cabinet AOD AVOCATS à Conakry et préparez votre itinéraire pour vous rendre au cabinet."
  },
  "/equipe-cabinet": {
    "path": "/equipe-cabinet",
    "title": "Avocats et juristes à Conakry | AOD AVOCATS",
    "description": "Rencontrez les avocats et juristes du cabinet à Conakry et découvrez leurs fonctions et domaines d’intervention."
  }
};
export const PAGE_ALIASES = {
  "/accueil": "/",
  "/asistance": "/assistance-juridique",
};
export const TEAM_PROFILE_SLUGS = [
  "me-amadou-oury-diallo",
  "djeinabou-soumah",
  "abdoulaye-bangoura",
  "paul-asterix-lamah",
  "kadiatou-camara",
  "fatoumata-keita",
];
export const INDEXABLE_TEAM_PROFILE_SLUGS = TEAM_PROFILE_SLUGS.filter((slug) =>
  ["djeinabou-soumah", "abdoulaye-bangoura", "paul-asterix-lamah"].includes(
    slug
  )
);

export function canonicalUrl(path) {
  const value = String(path || "/");
  const pathname = /^https?:\/\//i.test(value)
    ? new URL(value).pathname
    : value.split(/[?#]/)[0];
  const clean = pathname.replace(/\/+$/, "") || "/";

  return `${SITE_URL}${PAGE_ALIASES[clean] || clean}`;
}

export const businessSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LegalService",
      "@id": `${SITE_URL}/#cabinet`,
      name: "AOD AVOCATS",
      url: `${SITE_URL}/`,
      logo: SITE_IMAGE,
      image: SITE_IMAGE,
      telephone: "+224 622 253 536",
      email: "contact@aod-avocats.com",
      sameAs: [
        "https://web.facebook.com/people/AOD-Avocats/61569855070493/",
        "https://www.instagram.com/aod.avocats.com/",
      ],
      address: {
        "@type": "PostalAddress",
        streetAddress: "2e étage, Immeuble Yansané, Cité Minière, Dixinn",
        addressLocality: "Conakry",
        addressCountry: "GN",
      },
      areaServed: { "@type": "Country", name: "Guinée" },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "AOD AVOCATS",
      inLanguage: "fr-GN",
      publisher: { "@id": `${SITE_URL}/#cabinet` },
    },
  ],
};
