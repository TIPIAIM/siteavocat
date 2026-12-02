import { Helmet } from "react-helmet-async";
import { businessSchema } from "./seoConfig";
export default function StructuredData() {
  return <Helmet><script type="application/ld+json">{JSON.stringify(businessSchema)}</script></Helmet>;
}
