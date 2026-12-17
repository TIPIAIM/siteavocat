import { memo, lazy, useMemo, useState } from "react";
import styled from "styled-components";
import { ArrowRight, ArrowUpRight, Search } from "lucide-react";
import { Link } from "react-router-dom";
import { images } from "../../assets/images";
import SEO from "../Savoirfaire/Seoglobale";
import { useLanguage } from "../../LanguageContext";

const Headerarticl = lazy(() => import("./Headerarticl"));
const Footer = lazy(() => import("../Accueil/Footerr"));

const articles = [
  {
    title: "Analyse sur le récent privilège accordé, par l’effet de la Grâce",
    description:
      "Examen des implications juridiques de la grâce présidentielle accordée à Moussa Dadis Camara.",
    category: "Droit pénal",
    image: images.categor,
    link: "penal",
    featured: true,
  },
  {
    title: "La sécurité sociale et le droit du travail",
    description:
      "Une analyse approfondie de la protection des employés en matière de sécurité sociale.",
    category: "Droit social",
    image: images.travail,
    link: "securite",
  },
  {
    title: "L’impact de la fiscalité sur les entreprises",
    description:
      "Comprendre les implications fiscales pour une gestion d’entreprise efficace.",
    category: "Fiscalité",
    image: images.technologie,
    link: "fiscalite",
  },
  {
    title: "Les litiges miniers et environnementaux",
    description: "Un aperçu des défis juridiques dans le secteur minier.",
    category: "Droit minier",
    image: images.mine,
    link: "minier",
  },
  {
    title: "Les droits de la famille et la médiation",
    description:
      "La médiation : une alternative pour résoudre les conflits familiaux.",
    category: "Droit de la famille",
    image: images.moe0384,
    link: "famille",
  },
  {
    title: "Importance des contrats en droit des affaires",
    description:
      "Découvrez comment un contrat bien rédigé peut protéger vos intérêts juridiques et économiques.",
    category: "Droit des affaires",
    image: images.avoc3,
    link: "affaire",
  },
  {
    title: "Vendre ses parts de SARL à un tiers : que vaut le silence de vos associés ?",
    description:
      "En droit OHADA, découvrez les règles d’agrément, le délai de trois mois et les précautions à prendre avant une cession de parts.",
    category: "Droit des affaires",
    image: images.cessionPartsSarl1,
    link: "cession-parts-sarl",
  },
];

const categories = [
  "Tous les thèmes",
  ...new Set(articles.map((article) => article.category)),
];

const englishArticles = {
  penal: {
    title: "Analysis of the recent pardon granted by virtue of the presidential prerogative",
    description:
      "Examination of the legal implications of the presidential pardon granted to Moussa Dadis Camara.",
    category: "Criminal law",
  },
  securite: {
    title: "Social security and employment law",
    description:
      "An in-depth analysis of employee protection in relation to social security.",
    category: "Employment law",
  },
  fiscalite: {
    title: "The impact of taxation on businesses",
    description:
      "Understanding the tax implications for effective business management.",
    category: "Taxation",
  },
  minier: {
    title: "Mining and environmental disputes",
    description: "An overview of legal challenges in the mining sector.",
    category: "Mining law",
  },
  famille: {
    title: "Family rights and mediation",
    description: "Mediation: an alternative way to resolve family disputes.",
    category: "Family law",
  },
  affaire: {
    title: "The importance of contracts in business law",
    description:
      "Discover how a well-drafted contract can protect your legal and commercial interests.",
    category: "Business law",
  },
  "cession-parts-sarl": {
    title: "Selling shares in an SARL to a third party: what does your partners’ silence mean?",
    description:
      "Under OHADA law, learn about approval rules, the three-month deadline and the precautions to take before transferring shares.",
    category: "Business law",
  },
};

const englishCategories = {
  "Tous les thèmes": "All topics",
  "Droit pénal": "Criminal law",
  "Droit social": "Employment law",
  Fiscalité: "Taxation",
  "Droit minier": "Mining law",
  "Droit de la famille": "Family law",
  "Droit des affaires": "Business law",
};

const Page = styled.main`
  background: var(--aod-surface);
  color: var(--aod-ink);
`;

const EditorialSection = styled.section`
  width: min(100%, 78rem);
  margin: 0 auto;
  padding: clamp(3.5rem, 7vw, 6rem) 1.25rem clamp(4rem, 8vw, 7rem);
`;

const ArchiveIntro = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 2rem;
  margin-bottom: 2.5rem;

  h2 {
    max-width: 13ch;
    margin: 0.6rem 0 0.85rem;
    color: var(--aod-navy);
    font-family: var(--aod-font-heading, inherit);
    font-size: clamp(2.2rem, 5vw, 3.8rem);
    font-weight: 700;
    letter-spacing: -0.035em;
    line-height: 1.08;
  }

  p {
    max-width: 58ch;
    margin: 0;
    color: var(--aod-muted);
    font-size: 1rem;
    line-height: 1.75;
  }

  @media (max-width: 680px) {
    align-items: flex-start;
    flex-direction: column;
    gap: 1.25rem;
  }
`;

const Eyebrow = styled.span`
  color: var(--aod-blue);
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.16em;
  text-transform: uppercase;
`;

const ArchiveNote = styled.aside`
  flex: 0 0 auto;
  min-width: 10rem;
  padding: 0.35rem 0 0.35rem 1rem;
  border-left: 2px solid var(--aod-accent);
  color: var(--aod-navy);

  strong,
  span {
    display: block;
  }

  strong {
    font-size: 1.65rem;
    line-height: 1.1;
  }

  span {
    margin-top: 0.35rem;
    color: var(--aod-muted);
    font-size: 0.82rem;
  }
`;

const FeaturedStory = styled.article`
  display: grid;
  min-height: 23rem;
  grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
  overflow: hidden;
  border: 1px solid var(--aod-border);
  border-radius: var(--aod-radius);
  background: #fff;
  box-shadow: 0 1.2rem 3rem rgba(16, 42, 67, 0.08);

  @media (max-width: 720px) {
    grid-template-columns: 1fr;
  }
`;

const FeaturedMedia = styled.div`
  position: relative;
  min-height: 20rem;
  overflow: hidden;
  background: var(--aod-surface-alt);

  &::after {
    position: absolute;
    inset: 45% 0 0;
    background: linear-gradient(transparent, rgba(16, 42, 67, 0.38));
    content: "";
    pointer-events: none;
  }

  img {
    width: 100%;
    height: 100%;
    min-height: inherit;
    object-fit: cover;
    transition: transform 500ms ease;
  }

  ${FeaturedStory}:hover & img {
    transform: scale(1.035);
  }

  @media (max-width: 720px) {
    min-height: 15rem;
    max-height: 22rem;
  }

  @media (prefers-reduced-motion: reduce) {
    img {
      transition: none;
    }
  }
`;

const FeaturedLabel = styled.span`
  position: absolute;
  z-index: 1;
  top: 1rem;
  left: 1rem;
  padding: 0.45rem 0.7rem;
  border-radius: 999px;
  background: var(--aod-accent);
  color: var(--aod-navy);
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
`;

const FeaturedContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  padding: clamp(1.5rem, 4vw, 3rem);

  h3 {
    margin: 1rem 0 0.85rem;
    color: var(--aod-navy);
    font-size: clamp(1.7rem, 3.2vw, 2.45rem);
    letter-spacing: -0.025em;
    line-height: 1.16;
  }

  p {
    max-width: 48ch;
    margin: 0;
    color: var(--aod-muted);
    font-size: 0.98rem;
    line-height: 1.75;
  }
`;

const CategoryLabel = styled.span`
  color: var(--aod-blue);
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
`;

const FeaturedLink = styled(Link)`
  display: inline-flex;
  min-height: 2.8rem;
  align-items: center;
  gap: 0.55rem;
  margin-top: 1.4rem;
  color: var(--aod-navy);
  font-size: 0.92rem;
  font-weight: 800;
  text-decoration: none;

  svg {
    color: var(--aod-blue);
    transition: transform 160ms ease;
  }

  &:hover svg {
    transform: translate(2px, -2px);
  }

  &:focus-visible {
    border-radius: var(--aod-radius);
    outline: 3px solid var(--aod-accent);
    outline-offset: 4px;
  }
`;

const ArchiveToolbar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.25rem;
  margin: clamp(3rem, 6vw, 4.5rem) 0 1.5rem;

  h3 {
    margin: 0;
    color: var(--aod-navy);
    font-size: clamp(1.3rem, 2.5vw, 1.75rem);
  }

  @media (max-width: 620px) {
    align-items: stretch;
    flex-direction: column;
  }
`;

const SearchBox = styled.label`
  display: flex;
  width: min(100%, 20rem);
  min-height: 2.9rem;
  align-items: center;
  gap: 0.65rem;
  padding: 0 0.85rem;
  border: 1px solid var(--aod-border);
  border-radius: var(--aod-radius);
  background: #fff;
  color: var(--aod-muted);

  &:focus-within {
    border-color: var(--aod-blue);
    box-shadow: 0 0 0 3px rgba(114, 164, 189, 0.2);
  }

  svg {
    flex: 0 0 auto;
  }

  input {
    width: 100%;
    min-width: 0;
    border: 0;
    outline: 0;
    background: transparent;
    color: var(--aod-ink);
    font: inherit;
    font-size: 0.9rem;
  }

  input::placeholder {
    color: var(--aod-muted);
    opacity: 0.85;
  }

  @media (max-width: 620px) {
    width: 100%;
  }
`;

const CategoryList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
  margin-bottom: 1.25rem;
`;

const CategoryButton = styled.button`
  min-height: 2.55rem;
  padding: 0.55rem 0.9rem;
  border: 1px solid
    ${({ $active }) => ($active ? "var(--aod-navy)" : "var(--aod-border)")};
  border-radius: var(--aod-radius);
  background: ${({ $active }) => ($active ? "var(--aod-navy)" : "#fff")};
  color: ${({ $active }) => ($active ? "#fff" : "var(--aod-muted)")};
  cursor: pointer;
  font: inherit;
  font-size: 0.82rem;
  font-weight: 700;
  transition: border-color 160ms ease, background-color 160ms ease,
    color 160ms ease;

  &:hover {
    border-color: var(--aod-blue);
    color: ${({ $active }) => ($active ? "#fff" : "var(--aod-navy)")};
  }

  &:focus-visible {
    outline: 3px solid var(--aod-accent);
    outline-offset: 3px;
  }
`;

const ResultCount = styled.p`
  margin: 0 0 1rem;
  color: var(--aod-muted);
  font-size: 0.86rem;
`;

const ArticleGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.2rem;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const ArticleCard = styled(Link)`
  display: flex;
  min-width: 0;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--aod-border);
  border-radius: var(--aod-radius);
  background: #fff;
  color: inherit;
  text-decoration: none;
  transition: box-shadow 180ms ease, transform 180ms ease;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 1rem 2rem rgba(16, 42, 67, 0.1);
  }

  &:focus-visible {
    outline: 3px solid var(--aod-accent);
    outline-offset: 3px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

const CardImage = styled.div`
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background: var(--aod-surface-alt);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 400ms ease;
  }

  ${ArticleCard}:hover & img {
    transform: scale(1.04);
  }

  @media (prefers-reduced-motion: reduce) {
    img {
      transition: none;
    }
  }
`;

const CardContent = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: flex-start;
  padding: 1.2rem;

  h4 {
    margin: 0.65rem 0 0.55rem;
    color: var(--aod-navy);
    font-size: 1.2rem;
    line-height: 1.35;
  }

  p {
    margin: 0;
    color: var(--aod-muted);
    font-size: 0.91rem;
    line-height: 1.7;
  }
`;

const CardReadMore = styled.span`
  border-radius: var(--aod-radius);
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  margin-top: auto;
  padding-top: 1.1rem;
  color: var(--aod-navy);
  font-size: 0.86rem;
  font-weight: 800;

  svg {
    color: var(--aod-blue);
    transition: transform 160ms ease;
  }

  ${ArticleCard}:hover & svg {
    transform: translateX(3px);
  }
`;

const EmptyState = styled.div`
  grid-column: 1 / -1;
  padding: clamp(1.5rem, 5vw, 3rem);
  border: 1px dashed var(--aod-border);
  border-radius: var(--aod-radius);
  background: #fff;
  text-align: center;

  h4 {
    margin: 0 0 0.5rem;
    color: var(--aod-navy);
    font-size: 1.2rem;
  }

  p {
    margin: 0;
    color: var(--aod-muted);
    line-height: 1.7;
  }
`;

const Articles = () => {
  const { language } = useLanguage();
  const en = language === "en";
  const [selectedCategory, setSelectedCategory] = useState(categories[0]);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredArticles = useMemo(() => {
    const query = searchQuery.trim().toLocaleLowerCase(language);

    return articles.filter((article) => {
      const matchesCategory =
        selectedCategory === categories[0] ||
        article.category === selectedCategory;
      const localizedArticle = en
        ? { ...article, ...englishArticles[article.link] }
        : article;
      const searchableText = `${localizedArticle.title} ${localizedArticle.description} ${localizedArticle.category}`.toLocaleLowerCase(language);

      return matchesCategory && (!query || searchableText.includes(query));
    });
  }, [searchQuery, selectedCategory, en, language]);

  const showFeatured =
    selectedCategory === categories[0] && searchQuery.trim().length === 0;
  const featuredArticle = articles.find((article) => article.featured);
  const archiveArticles = showFeatured
    ? filteredArticles.filter((article) => !article.featured)
    : filteredArticles;

  return (
    <>
      <SEO
        title={en
          ? "Legal articles and analysis | AOD Avocats"
          : "Articles et analyses juridiques | AOD Avocats"}
        description={en
          ? "Explore legal articles and guidance from AOD Avocats on business, family, employment, tax and other areas of law."
          : "Retrouvez les articles et repères juridiques du cabinet AOD Avocats sur le droit des affaires, la famille, le travail, la fiscalité et d’autres domaines."}
        keywords={en
          ? "legal articles, Guinean law, analysis, AOD Avocats"
          : "articles juridiques, droit guinéen, analyses, AOD Avocats"}
        url="https://www.aod-avocats.com/article"
        image="https://www.aod-avocats.com/img/aodurl.png"
      />
      <Headerarticl />
      <Page>
        <EditorialSection aria-labelledby="archive-title">
          <ArchiveIntro>
            <div>
              <Eyebrow>{en ? "The firm’s journal" : "Le journal du cabinet"}</Eyebrow>
              <h2 id="archive-title">{en ? "Perspectives on the law" : "Regards sur le droit"}</h2>
              <p>
                {en
                  ? "Articles to clarify legal issues affecting individuals, businesses and their activities."
                  : "Des articles pour éclairer les questions juridiques qui concernent les particuliers, les entreprises et leurs activités."}
              </p>
            </div>
            <ArchiveNote aria-label={`${articles.length} ${en ? "articles available" : "articles disponibles"}`}>
              <strong>{String(articles.length).padStart(2, "0")}</strong>
              <span>{en ? "articles to explore" : "articles à explorer"}</span>
            </ArchiveNote>
          </ArchiveIntro>

          {showFeatured && featuredArticle && (
            <FeaturedStory>
              <FeaturedMedia>
                <img
                  src={featuredArticle.image}
                  alt=""
                  loading="eager"
                  decoding="async"
                />
                <FeaturedLabel>{en ? "Featured" : "À la une"}</FeaturedLabel>
              </FeaturedMedia>
              
              <FeaturedContent>
                <CategoryLabel>
                  {en ? englishArticles[featuredArticle.link].category : featuredArticle.category}
                </CategoryLabel>
                <h3>{en ? englishArticles[featuredArticle.link].title : featuredArticle.title}</h3>
                <p>{en ? englishArticles[featuredArticle.link].description : featuredArticle.description}</p>
                <FeaturedLink to={`/${featuredArticle.link}`}>
                  {en ? "Read article" : "Lire l’article"}
                  <ArrowUpRight size={17} aria-hidden="true" />
                </FeaturedLink>
              </FeaturedContent>
            </FeaturedStory>
          )}

          <ArchiveToolbar>
            <h3>{en ? "Explore our publications" : "Explorer les publications"}</h3>
            <SearchBox>
              <Search size={18} aria-hidden="true" />
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder={en ? "Search for a topic" : "Rechercher un sujet"}
                aria-label={en ? "Search articles" : "Rechercher un article"}
              />
            </SearchBox>
          </ArchiveToolbar>

          <CategoryList aria-label={en ? "Filter articles by topic" : "Filtrer les articles par thème"}>
            {categories.map((category) => (
              <CategoryButton
                key={category}
                type="button"
                $active={selectedCategory === category}
                aria-pressed={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
              >
                {en ? englishCategories[category] : category}
              </CategoryButton>
            ))}
          </CategoryList>

          <ResultCount aria-live="polite">
            {archiveArticles.length}{" "}
            {en
              ? "articles"
              : archiveArticles.length > 1 ? "articles" : "article"}
            {searchQuery.trim() || selectedCategory !== categories[0]
              ? en ? " matching your search" : " correspondant à votre recherche"
              : en ? " to explore" : " à découvrir"}
          </ResultCount>

          <ArticleGrid>
            {archiveArticles.length > 0 ? (
              archiveArticles.map((article) => (
                <ArticleCard
                  key={article.link}
                  to={`/${article.link}`}
                  aria-label={en
                    ? `${englishArticles[article.link].title} — read article`
                    : `${article.title} — lire l’article`}
                >
                  <CardImage>
                    <img
                      src={article.image}
                      alt=""
                      loading="lazy"
                      decoding="async"
                    />
                  </CardImage>
                  <CardContent>
                    <CategoryLabel>
                      {en ? englishArticles[article.link].category : article.category}
                    </CategoryLabel>
                    <h4>{en ? englishArticles[article.link].title : article.title}</h4>
                    <p>{en ? englishArticles[article.link].description : article.description}</p>
                    <CardReadMore>
                      {en ? "Read article" : "Lire l’article"}
                      <ArrowRight size={16} aria-hidden="true" />
                    </CardReadMore>
                  </CardContent>
                </ArticleCard>
              ))
            ) : (
              <EmptyState>
                <h4>{en ? "No articles found" : "Aucun article trouvé"}</h4>
                <p>
                  {en
                    ? "Try another keyword or choose a different topic."
                    : "Essayez un autre mot-clé ou choisissez un thème différent."}
                </p>
              </EmptyState>
            )}
          </ArticleGrid>
        </EditorialSection>
      </Page>
      <Footer />
    </>
  );
};

export default memo(Articles);
