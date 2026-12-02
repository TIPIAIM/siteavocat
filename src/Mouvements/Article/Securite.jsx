import { lazy, Suspense } from "react";
import ArticleReadingLayout from "./ArticleReadingLayout";
import { getArticleShareMetadata } from "./articleShareMetadata";
import { useLanguage } from "../../LanguageContext";

const ArticleDroitSocial = lazy(() =>
  import("./ArticleAssoc/ArticleDroitSocial")
);

export default function Securite() {
  const { language } = useLanguage();
  const en = language === "en";
  const metadata = getArticleShareMetadata("social", language);

  return (
    <ArticleReadingLayout
      category={en ? "Employment law" : "Droit social"}
      title={en ? "Employment law and social security" : "Droit social et sécurité sociale"}
      summary={en
        ? "An overview of workplace rules and their role in employment relationships."
        : "Un éclairage sur le règlement intérieur et son rôle dans les relations de travail."}
      image={metadata.image}
      imageAlt={metadata.imageAlt}
      seoTitle={metadata.title}
      seoDescription={metadata.description}
      seoKeywords={metadata.keywords}
      url={metadata.url}
      contents={[
        { id: "reglement-interieur", label: en ? "Workplace rules" : "Le règlement intérieur" },
        { id: "complementary-articles", label: en ? "Further reading" : "Pour aller plus loin" },
      ]}
    >
      <Suspense fallback={<p>{en ? "Loading article…" : "Chargement de l’article…"}</p>}>
        <ArticleDroitSocial />
      </Suspense>
    </ArticleReadingLayout>
  );
}
