# Référencement AOD AVOCATS

Le domaine canonique retenu est https://www.aod-avocats.com, déjà utilisé par les données de l’équipe et robots.txt. Il doit rester le domaine principal du projet Vercel. Configurer dans Vercel la redirection des autres domaines du même site vers celui-ci, après vérification des domaines associés.

## Mise à jour technique

- Titres et descriptions des pages institutionnelles et des domaines d’intervention centralisés dans src/seoConfig.js.
- URLs canoniques sans paramètres de suivi ni fragments. Les articles utilisent désormais le même domaine www que le reste du site.
- Métadonnées Open Graph et Twitter pour les pages du cabinet ; les articles conservent leurs images propres.
- Données structurées LegalService et WebSite pour identifier le cabinet à Conakry, son adresse et ses coordonnées.
- HTML initial avec titre, description et contenu textuel de présentation pour les pages publiques, incluant les profils de l’équipe disposant de données éditoriales. Il s’agit d’un pré-rendu de présentation ; le contenu interactif complet reste rendu par React.
- Sitemap généré à chaque build à partir des routes canoniques ; alias et dates de modification artificielles exclus.
- Redirections permanentes /accueil vers / et /asistance vers /assistance-juridique.
- Règles Vercel servant les fichiers HTML de chaque page avant le fallback de l’application.
- Les pages utilitaires et les routes inconnues reçoivent noindex côté React. Le fallback SPA peut toujours répondre HTTP 200 pour une URL inconnue : une vraie réponse 404 serveur reste un sujet distinct.

## Validation locale

```bash
npm run build
node scripts/check-seo.mjs
```

Le contrôle vérifie les titres, les descriptions, les canoniques uniques, le domaine, les données JSON-LD, la présence de texte, le sitemap et les destinations Vercel.

## Après déploiement

1. Vérifier que le domaine www est bien le domaine principal sur Vercel et que les autres versions redirigent vers lui.
2. Ouvrir /sitemap.xml et /robots.txt en production ; ils doivent retourner leurs contenus XML et texte, pas le HTML de l’accueil.
3. Ajouter ou ouvrir la propriété du domaine dans Google Search Console. La vérification DNS nécessite l’accès au fournisseur du domaine.
4. Soumettre https://www.aod-avocats.com/sitemap.xml dans la rubrique Sitemaps.
5. Inspecter l’accueil, /contact et un domaine d’intervention. Utiliser le test de l’URL publiée, puis demander l’indexation après vérification.
6. Tester les données structurées avec https://search.google.com/test/rich-results.
7. Vérifier les coordonnées et le lien du site dans la fiche Google Business Profile du cabinet.
8. Suivre les impressions, clics, requêtes, pages indexées et performances mobiles après exploration par Google.

Une mise à jour technique facilite l’exploration et la compréhension du site. Elle ne garantit ni l’indexation de chaque URL ni une position particulière. Les publications doivent rester exactes, utiles et mises à jour par le cabinet.

Références officielles :
- https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- https://developers.google.com/search/docs/appearance/structured-data/local-business
