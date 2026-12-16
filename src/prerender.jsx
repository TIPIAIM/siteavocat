import { articleShareMetadata } from "./Mouvements/Article/articleShareMetadata";
import {
  INDEXABLE_TEAM_PROFILE_SLUGS,
  PAGE_SEO,
  businessSchema,
} from "./seoConfig";
import {
  TEAM_MEMBERS,
  TEAM_PAGE_DESCRIPTION,
  TEAM_PAGE_IMAGE,
  TEAM_PAGE_PATH,
  TEAM_PAGE_TITLE,
  TEAM_SITE_URL,
} from "./Mouvements/Equipe/teamData";
import {
  ABOUT_PAGE_DESCRIPTION,
  ABOUT_PAGE_IMAGE,
  ABOUT_PAGE_IMAGE_ALT,
  ABOUT_PAGE_KEYWORDS,
  ABOUT_PAGE_PATH,
  ABOUT_PAGE_TITLE,
} from "./Mouvements/Apropos/aboutData";

const SITE_URL = TEAM_SITE_URL;
const DEFAULT_IMAGE = "https://www.aod-avocats.com/img/aodurl.png";

const homeMetadata = {
  title: "AOD AVOCATS | Cabinet d’avocats à Conakry",
  description:
    "Cabinet d’avocats à Conakry spécialisé en droit des affaires, civil, pénal, fiscal, minier et autres. Équipe expérimentée offrant conseils et solutions sur mesure.",
  keywords:
    "cabinet avocat, droit des affaires, droit civil, droit pénal, droit fiscal, droit minier, conseil juridique, Conakry, Guinée, AOD Avocats",
  url: `${SITE_URL}/`,
  image: DEFAULT_IMAGE,
  imageAlt: "AOD Avocats, cabinet d’avocats à Conakry",
  imageType: "image/png",
  type: "website",
};

const escapeHtml = (value) =>
  value.replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[character];
  });

const createHead = ({
  title,
  description,
  ogDescription = description,
  keywords,
  url,
  image,
  imageAlt,
  imageType,
  imageWidth,
  imageHeight,
  type,
  noIndex = false,
  schema,
}) => {
  const elements = [
    {
      type: "script",
      props: { type: "application/ld+json" },
      children: JSON.stringify(businessSchema),
    },
    ...(schema
      ? (Array.isArray(schema) ? schema : [schema]).map((value) => ({
          type: "script",
          props: { type: "application/ld+json" },
          children: JSON.stringify(value),
        }))
      : []),
    { type: "meta", props: { name: "description", content: description } },
    ...(keywords
      ? [{ type: "meta", props: { name: "keywords", content: keywords } }]
      : []),
    {
      type: "meta",
      props: {
        name: "robots",
        content: noIndex
          ? "noindex, nofollow"
          : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      },
    },
    { type: "link", props: { rel: "canonical", href: url } },
    { type: "meta", props: { property: "og:type", content: type } },
    { type: "meta", props: { property: "og:title", content: title } },
    {
      type: "meta",
      props: { property: "og:description", content: ogDescription },
    },
    { type: "meta", props: { property: "og:url", content: url } },
    { type: "meta", props: { property: "og:image", content: image } },
    {
      type: "meta",
      props: { property: "og:image:secure_url", content: image },
    },
    {
      type: "meta",
      props: { property: "og:image:type", content: imageType },
    },
    { type: "meta", props: { property: "og:image:alt", content: imageAlt } },
    { type: "meta", props: { property: "og:site_name", content: "AOD AVOCATS" } },
    { type: "meta", props: { property: "og:locale", content: "fr_GN" } },
    {
      type: "meta",
      props: { name: "twitter:card", content: "summary_large_image" },
    },
    { type: "meta", props: { name: "twitter:title", content: title } },
    {
      type: "meta",
      props: { name: "twitter:description", content: ogDescription },
    },
    { type: "meta", props: { name: "twitter:image", content: image } },
    { type: "meta", props: { name: "twitter:image:alt", content: imageAlt } },
  ];

  if (imageWidth) {
    elements.push({
      type: "meta",
      props: { property: "og:image:width", content: imageWidth },
    });
  }

  if (imageHeight) {
    elements.push({
      type: "meta",
      props: { property: "og:image:height", content: imageHeight },
    });
  }

  return {
    lang: "fr",
    title,
    elements: new Set(elements.map((element) => ({ ...element, props: { ...element.props, "data-rh": "true" } }))),
  };
};

export async function prerender({ url }) {
  if (url === "/") {
    return {
      html: `<main><h1>${escapeHtml(PAGE_SEO["/"].title)}</h1><p>${escapeHtml(PAGE_SEO["/"].description)}</p>${pageLinks()}</main>`,
      head: createHead({ ...homeMetadata, ...PAGE_SEO["/"] }),
    };
  }

  if (url === TEAM_PAGE_PATH) {
    const members = TEAM_MEMBERS.map(
      (member) =>
        `<li><a href="${TEAM_PAGE_PATH}/${encodeURIComponent(
          member.slug
        )}">${escapeHtml(member.fullName)}</a> — ${escapeHtml(
          member.title || member.role
        )}</li>`
    ).join("");

    return {
      html: `<main><h1>${escapeHtml(
        TEAM_PAGE_TITLE
      )}</h1><p>${escapeHtml(
        TEAM_PAGE_DESCRIPTION
      )}</p><ul>${members}</ul></main>`,
      head: createHead({
        title: TEAM_PAGE_TITLE,
        description: TEAM_PAGE_DESCRIPTION,
        keywords: "AOD AVOCATS, équipe, avocats et juristes à Conakry",
        url: `${TEAM_SITE_URL}${TEAM_PAGE_PATH}`,
        image: TEAM_PAGE_IMAGE,
        imageAlt: "L’équipe AOD AVOCATS à Conakry",
        imageType: "image/jpeg",
        type: "website",
      }),
    };
  }

  if (url === ABOUT_PAGE_PATH) {
    return {
      html: `<main><h1>La rigueur du droit. La justesse du conseil.</h1><p>${escapeHtml(
        ABOUT_PAGE_DESCRIPTION
      )}</p><section><h2>Notre histoire</h2><p>Un cabinet indépendant, attentif aux enjeux de ses clients, fondé à Conakry en 2022.</p></section><section><h2>Nos engagements</h2><ul><li>Loyauté et franchise</li><li>Conseil indépendant</li><li>Éthique et intégrité</li><li>Exigence professionnelle</li><li>Accompagnement personnalisé</li><li>Confidentialité</li></ul></section></main>`,
      head: createHead({
        title: ABOUT_PAGE_TITLE,
        description: ABOUT_PAGE_DESCRIPTION,
        keywords: ABOUT_PAGE_KEYWORDS,
        url: `${SITE_URL}${ABOUT_PAGE_PATH}`,
        image: ABOUT_PAGE_IMAGE,
        imageAlt: ABOUT_PAGE_IMAGE_ALT,
        imageType: "image/jpeg",
        type: "website",
      }),
    };
  }

  if (url === "/article") {
    const page = PAGE_SEO[url];
    return {
      html: `<main class="page-loading" role="status" aria-live="polite"><img class="page-loading__logo" src="/img/logoAODnoir.avif" alt=""><p class="page-loading__text">Chargement des publications…</p></main>`,
      head: createHead({
        ...homeMetadata,
        ...page,
        url: `${SITE_URL}${url}`,
        type: "website",
      }),
    };
  }

  const article = Object.values(articleShareMetadata).find(
    ({ path }) => path === url
  );

  if (!article) {
    const member = TEAM_MEMBERS.find(
      (person) => `${TEAM_PAGE_PATH}/${person.slug}` === url
    );
    const memberDescription = member
      ? `${member.fullName}, ${
          member.title || member.role
        } au cabinet AOD AVOCATS à Conakry. ${
          member.bioLong || (member.practiceAreas || []).join(", ")
        }`
      : "";
    const page = PAGE_SEO[url] || (member ? {
      title: `${member.fullName} | AOD AVOCATS Conakry`,
      description:
        memberDescription.length > 160
          ? `${memberDescription.slice(0, 157).trimEnd()}…`
          : memberDescription,
    } : null);
    if (!page) return null;
    const profileUrl = `${SITE_URL}${url}`;
    return {
      html: `<main><h1>${escapeHtml(page.title)}</h1><p>${escapeHtml(page.description)}</p>${member ? `<p>${escapeHtml(member.bioLong || "")}</p>` : ""}${pageLinks()}</main>`,
      head: createHead({
        ...homeMetadata,
        ...page,
        url: profileUrl,
        noIndex:
          Boolean(member) &&
          !INDEXABLE_TEAM_PROFILE_SLUGS.includes(member.slug),
        schema: member
          ? [
              {
                "@context": "https://schema.org",
                "@type": "Person",
                "@id": `${profileUrl}#person`,
                name: member.fullName,
                jobTitle: member.title || member.role,
                url: profileUrl,
                image: TEAM_PAGE_IMAGE,
                worksFor: { "@id": `${SITE_URL}/#cabinet` },
                knowsAbout: member.practiceAreas,
              },
              {
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                itemListElement: [
                  {
                    "@type": "ListItem",
                    position: 1,
                    name: "Accueil",
                    item: `${SITE_URL}/`,
                  },
                  {
                    "@type": "ListItem",
                    position: 2,
                    name: "Notre équipe",
                    item: `${SITE_URL}${TEAM_PAGE_PATH}`,
                  },
                  {
                    "@type": "ListItem",
                    position: 3,
                    name: member.fullName,
                    item: profileUrl,
                  },
                ],
              },
            ]
          : undefined,
      }),
    };
  }

  return {
    html: `<main><h1>${escapeHtml(article.title)}</h1><p>${escapeHtml(
      article.shareDescription || article.description
    )}</p></main>`,
    head: createHead({
      ...article,
      ogDescription: article.shareDescription || article.description,
      image: article.shareImage,
      imageType: "image/jpeg",
      imageWidth: "1200",
      imageHeight: "630",
      type: "article",
    }),
  };
}

function pageLinks() {
  return `<nav aria-label="Pages du cabinet"><ul>${Object.entries(PAGE_SEO).map(([path, page]) => `<li><a href="${path}">${escapeHtml(page.title)}</a></li>`).join("")}</ul></nav>`;
}
