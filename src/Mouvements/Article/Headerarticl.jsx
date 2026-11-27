import { lazy } from "react";

const Accueil = lazy(() => import("./Accueilpourarticle"));
const Accueilpourservice = lazy(() =>
  import("../Navigatpublic/BardeNavigationPublic")
);
export default function Headerarticl() {
  return (
    <header>
      <Accueil /> <Accueilpourservice />
    </header>
  );
}
