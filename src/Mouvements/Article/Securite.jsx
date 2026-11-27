import { lazy, Suspense } from "react";
import ArticleReadingLayout from "./ArticleReadingLayout";
import { articleShareMetadata } from "./articleShareMetadata";

const ArticleDroitSocial = lazy(() =>
  import("./ArticleAssoc/ArticleDroitSocial")
);

export default function Securite() {
  const metadata = articleShareMetadata.social;

  return (
    <ArticleReadingLayout
      category="Droit social"
      title="Droit social et sécurité sociale"
      summary="Un éclairage sur le règlement intérieur et son rôle dans les relations de travail."
      image={metadata.image}
      imageAlt={metadata.imageAlt}
      seoTitle={metadata.title}
      seoDescription={metadata.description}
      seoKeywords={metadata.keywords}
      url={metadata.url}
      contents={[
        { id: "reglement-interieur", label: "Le règlement intérieur" },
        { id: "complementary-articles", label: "Pour aller plus loin" },
      ]}
    >
      <Suspense fallback={<p>Chargement de l’article…</p>}>
        <ArticleDroitSocial />
      </Suspense>
    </ArticleReadingLayout>
  );
}
