import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Accueil from "./Mouvements/Accueil/Accueil";
import GlobalStyle from "./Styles/Globalstylehelve";
import StructuredData from "./Donnestructure";
import RouteSeo from "./RouteSeo";
import { useLanguage } from "./LanguageContext";
import { LanguageProvider } from "./LanguageProvider";

const Contact = lazy(() => import("./Mouvements/Contact/Contact"));
const Apropos = lazy(() => import("./Mouvements/Apropos/Apropos"));
const Articles = lazy(() => import("./Mouvements/Article/Article"));
const Affaires = lazy(() => import("./Mouvements/Article/Affaires"));
const Securite = lazy(() => import("./Mouvements/Article/Securite"));
const Penal = lazy(() => import("./Mouvements/Article/Penal"));
const Fiscalite = lazy(() => import("./Mouvements/Article/Fiscalite"));
const Minier = lazy(() => import("./Mouvements/Article/MinierEnviron"));
const Famille = lazy(() => import("./Mouvements/Article/Famille"));
const CessionPartsSarl = lazy(() =>
  import("./Mouvements/Article/CessionPartsSarl")
);
const Nosexpertise = lazy(() => import("./Mouvements/Savoirfaire/Nos-Domaines"));
const Fiscalitee = lazy(() => import("./Mouvements/Savoirfaire/Fiscalitee"));
const MinierEnvironn = lazy(() =>
  import("./Mouvements/Savoirfaire/MinierEnvironn")
);
const Securitee = lazy(() => import("./Mouvements/Savoirfaire/Securitee"));
const Travail = lazy(() => import("./Mouvements/Savoirfaire/Travaill"));
const Penall = lazy(() => import("./Mouvements/Savoirfaire/Penall"));
const Sport = lazy(() => import("./Mouvements/Savoirfaire/Sport"));
const Arbitrage = lazy(() => import("./Mouvements/Savoirfaire/Arbitrage"));
const Contentieux = lazy(() =>
  import("./Mouvements/Savoirfaire/Savoir-faire/Contentieux")
);
const AuditJuridique = lazy(() =>
  import("./Mouvements/Savoirfaire/Savoir-faire/Auditjurique")
);
const Conseiljuri = lazy(() =>
  import("./Mouvements/Savoirfaire/Savoir-faire/Conseiljuri")
);
const Assistance = lazy(() =>
  import("./Mouvements/Savoirfaire/Savoir-faire/Assistance")
);
const SavoirFaire = lazy(() =>
  import("./Mouvements/Savoirfaire/SavoirFaireHub")
);
const Affairee = lazy(() => import("./Mouvements/Savoirfaire/Affairee"));
const Famillee = lazy(() => import("./Mouvements/Savoirfaire/Famillee"));
const Petitecrandeux = lazy(() => import("./Mouvements/Erreur/Erreur"));
const Assistant = lazy(() => import("./Mouvements/Assistant/Assistant"));
const FloatingButton = lazy(() =>
  import("./Mouvements/Assistant/assistboutom")
);
const MonQRCode = lazy(() => import("./MonQRCode"));
const MonQRCodedocumentekip = lazy(() => import("./MonQRCodedocumentekip"));
const EquipeCabinet = lazy(() => import("./Mouvements/Equipe/Equipe"));
const EquipeCabinetProfilePage = lazy(() =>
  import("./Mouvements/Equipe/EquipeCabinetProfilePage")
);
const AccesTerminalPage = lazy(() =>
  import("./Mouvements/màpping/AccesTerminalPage")
);

function PageLoading() {
  const { t } = useLanguage();

  return (
    <main className="page-loading" role="status" aria-live="polite">
      <img
        className="page-loading__logo"
        src="/img/logoAODnoir.avif"
        alt=""
      />
      <p className="page-loading__text">
        {t("Chargement des publications…", "Loading publications…")}
      </p>
    </main>
  );
}

function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <LanguageProvider>
          <GlobalStyle />
          <StructuredData />
          
         {/*<Suspense fallback={null}><FloatingButton /></Suspense>*/}

          <Suspense fallback={<PageLoading />}>
            <Routes>
            <Route
              path="/equipe-cabinet/:slug"
              element={<EquipeCabinetProfilePage />}
            />
            <Route path="/acces-cabinet" element={<AccesTerminalPage />} />
            <Route path="/" element={<Accueil />} />
            <Route path="/assistance" element={<Assistant />} />
            <Route path="/accueil" element={<Accueil />} />
            <Route path="/apropos" element={<Apropos />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/article" element={<Articles />} />
            <Route path="/affaire" element={<Affaires />} />
            <Route path="/securite" element={<Securite />} />
            <Route path="/penal" element={<Penal />} />
            <Route path="/fiscalite" element={<Fiscalite />} />
            <Route path="/minier" element={<Minier />} />
            <Route path="/famille" element={<Famille />} />
            <Route
              path="/cession-parts-sarl"
              element={<CessionPartsSarl />}
            />
            <Route path="/nosexpertises" element={<Nosexpertise />} />
            <Route path="/affairee" element={<Affairee />} />
            <Route path="/famillee" element={<Famillee />} />
            <Route path="/fiscalitee" element={<Fiscalitee />} />
            <Route path="/minierr" element={<MinierEnvironn />} />
            <Route path="/securitee" element={<Securitee />} />
            <Route path="/travail" element={<Travail />} />
            <Route path="/penall" element={<Penall />} />
            <Route path="/sport" element={<Sport />} />
            <Route path="/arbitrage" element={<Arbitrage />} />
            <Route path="/savoir-faire" element={<SavoirFaire />} />
            <Route path="/contentieux" element={<Contentieux />} />
            <Route path="/audit" element={<AuditJuridique />} />
            <Route path="/conseil" element={<Conseiljuri />} />
            <Route
              path="/assistance-juridique"
              element={<Assistance />}
            />
            <Route path="/asistance" element={<Assistance />} />
            <Route path="/equipe-cabinet" element={<EquipeCabinet />} />
            <Route path="/monQRCode" element={<MonQRCode />} />
            <Route path="/monQRCodedoc" element={<MonQRCodedocumentekip />} />
            <Route path="*" element={<Petitecrandeux />} />
            </Routes>
            <RouteSeo />
          </Suspense>
        </LanguageProvider>
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;
