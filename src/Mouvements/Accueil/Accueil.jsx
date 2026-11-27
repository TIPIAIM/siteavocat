import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Receipt,
  Scale,
} from "lucide-react";
import { lazy, memo, Suspense } from "react";
import { Link } from "react-router-dom";
import SEO from "../../DynamicSeo";
import { images } from "../../assets/images";
const Footer = lazy(() => import("./Footerr"));
const Horaire = lazy(() => import("./Horaire"));
const Nosservicess = lazy(() => import("./Nosservicess"));
const BardeNavigationpublic = lazy(() =>
  import("../Navigatpublic/BardeNavigationPublic")
);
const SocialLinks = lazy(() => import("../Lienlateral/SocialLinks"));

// Mémorisation des composants
const MemoizedFooter = memo(Footer);
const MemoizedHoraire = memo(Horaire);
const MemoizedNosservicess = memo(Nosservicess);
const MemoizedBardeNavigationpublic = memo(BardeNavigationpublic);
const MemoizedSocialLinks = memo(SocialLinks);

const featuredServices = [
  {
    icon: BriefcaseBusiness,
    title: "Droit des affaires",
    description:
      "Conseil et accompagnement juridique des entreprises et des entrepreneurs.",
    link: "/affairee",
  },
  {
    icon: Scale,
    title: "Contentieux",
    description:
      "Assistance et représentation dans le règlement des différends.",
    link: "/contentieux",
  },
  {
    icon: Receipt,
    title: "Droit fiscal",
    description:
      "Conseil sur les obligations fiscales, les contrôles et les contestations.",
    link: "/fiscalitee",
  },
];

export default function Accueil() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div>
      <SEO
        title="Cabinet d’avocats à Conakry | AOD AVOCATS"
        description="Fondé à Conakry en 2022, AOD AVOCATS conseille et accompagne particuliers et entreprises en conseil et en contentieux."
        keywords="AOD AVOCATS, cabinet d’avocats Conakry, avocat Guinée, conseil juridique"
      />

      {/* Hero Section */}
      <header className="relative isolate h-[min(82svh,760px)] min-h-[560px] overflow-hidden bg-aod-navy">
        <Suspense fallback={<div className="page-loading" role="status">Chargement…</div>}>
          <MemoizedBardeNavigationpublic />
        </Suspense>

        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 bg-gradient-to-r from-aod-navy/95 via-aod-navy/75 to-aod-navy/45"
        />
        <motion.img
          src={images.photoAccueil}
          alt="Statue de la Justice"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 z-0 h-full w-full object-cover"
          initial={prefersReducedMotion ? false : { scale: 1.04, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.8 }}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-36 top-12 z-[11] hidden h-[34rem] w-[34rem] rounded-full border border-white/15 lg:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 top-36 z-[11] hidden h-[25rem] w-[25rem] rounded-full border border-aod-gold/30 lg:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-[54%] z-[11] hidden w-44 border-t border-dashed border-aod-gold/70 lg:block before:absolute before:-left-1 before:-top-[5px] before:h-2 before:w-2 before:rounded-full before:bg-aod-gold"
        />

        <motion.div
          className="relative z-20 mx-auto flex h-full w-full max-w-6xl flex-col items-start justify-center px-6 pb-12 pt-28 text-left sm:px-10 lg:px-12"
          initial={prefersReducedMotion ? false : { y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            delay: prefersReducedMotion ? 0 : 0.12,
            duration: prefersReducedMotion ? 0 : 0.55,
          }}
        >
          <span className="mb-5 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-aod-gold sm:text-sm">
            <span aria-hidden="true" className="h-px w-9 bg-aod-gold" />
            Cabinet d’avocats · Conakry
          </span>
          <h1 className="mb-5 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Vos intérêts méritent
            <br className="hidden sm:block" />{" "}
            <span className="text-aod-gold">une défense rigoureuse.</span>
          </h1>
          <p className="mb-8 max-w-xl text-base leading-7 text-white/85 sm:text-lg sm:leading-8">
            À Conakry, AOD AVOCATS conseille et accompagne les particuliers et
            les entreprises, en conseil comme en contentieux.
          </p>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link
              to="/contact"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm border border-aod-gold bg-aod-gold px-5 py-3 font-semibold text-aod-navy no-underline shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-white hover:bg-white"
            >
              Contacter le cabinet
              <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
            </Link>
            <Link
              to="/savoir-faire"
              className="inline-flex min-h-12 items-center gap-2 font-semibold text-white transition-colors hover:text-aod-gold"
            >
              Découvrir nos expertises
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-7 gap-y-3 text-sm font-semibold text-white/75">
            <span className="inline-flex items-center gap-2">
              <span aria-hidden="true" className="h-px w-5 bg-aod-gold" />
              Conakry, Guinée
            </span>
            <span className="inline-flex items-center gap-2">
              <span aria-hidden="true" className="h-px w-5 bg-aod-gold" />
              Conseil · Contentieux
            </span>
          </div>
        </motion.div>
      </header>

      {/* Services Section */}
      <section className="relative isolate overflow-hidden bg-aod-surface py-16 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-28 -z-10 h-80 w-80 rounded-full border border-aod-gold/20"
        />
        <motion.div
          className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-12"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.5 }}
        >
          <div className="mb-10 text-center sm:mb-14">
            <span className="aod-eyebrow">Nos domaines d’intervention</span>
            <h2 className="aod-section-title mt-4">
              Du conseil au contentieux
            </h2>
            <p className="aod-lead mx-auto">
              AOD AVOCATS accompagne les particuliers et les entreprises, de
              l’analyse de leur situation à la défense de leurs intérêts.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredServices.map((service) => (
              <motion.div
                key={service.title}
                className="group relative flex min-h-56 flex-col items-start rounded-sm border border-aod-border bg-white p-6 shadow-[0_8px_24px_rgba(16,42,67,0.04)] transition duration-200 hover:border-aod-gold/70 hover:shadow-[0_16px_34px_rgba(16,42,67,0.1)] sm:p-7"
                whileHover={prefersReducedMotion ? undefined : { y: -3 }}
              >
                <span className="mb-5 grid h-12 w-12 place-items-center rounded-full border border-aod-gold/60 bg-aod-surface text-aod-blue transition-colors group-hover:bg-aod-gold">
                  <service.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mb-2 text-lg font-semibold sm:text-xl">
                  <Link
                    className="inline-flex items-center gap-2 text-aod-navy no-underline transition-colors hover:text-aod-blue"
                    to={service.link}
                  >
                    {service.title}
                    <ArrowUpRight
                      className="h-4 w-4 text-aod-blue-soft transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </h3>
                <p className="m-0 text-sm leading-7 text-aod-muted sm:text-base">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      <Suspense fallback={<div className="page-loading" role="status">Chargement…</div>}>
        <MemoizedNosservicess />
      </Suspense>

      {/* About Section */}
      <section className="relative isolate overflow-hidden bg-white py-16 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-36 -left-40 -z-10 h-[26rem] w-[26rem] rounded-full border border-aod-gold/20"
        />
        <motion.div
          className="mx-auto grid max-w-6xl items-center gap-10 px-6 sm:px-10 md:grid-cols-2 md:gap-14 lg:px-12"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.5 }}
        >
          <div>
            <span className="aod-eyebrow">Le cabinet</span>
            <h2 className="aod-section-title mb-5 mt-4">
              Une présence juridique ancrée à Conakry
            </h2>
            <p className="mb-5 max-w-xl text-base leading-8 text-aod-muted">
              Fondé en juillet 2022 par Maître Amadou Oury Diallo, AOD AVOCATS
              accompagne particuliers et entreprises en conseil et en
              contentieux.
            </p>
            <p className="mb-7 max-w-xl text-base leading-8 text-aod-muted">
              Chaque dossier commence par l’écoute de votre situation et la
              définition d’une démarche adaptée à vos intérêts.
            </p>
            <Link
              to="/apropos"
              className="inline-flex min-h-11 items-center gap-2 font-semibold text-aod-blue no-underline transition-colors hover:text-aod-navy"
            >
              En savoir plus sur le cabinet
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="relative mx-auto w-full max-w-xl md:ml-auto">
            <div className="relative z-10 border border-aod-border bg-aod-surface p-2">
              <img
                src={images.maitre13}
                alt="Maître Amadou Oury Diallo, fondateur d’AOD AVOCATS"
                loading="lazy"
                decoding="async"
                width="720"
                height="880"
                className="aspect-[4/3] w-full rounded-sm object-cover object-[center_28%]"
              />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-3 -top-3 h-24 w-24 rounded-full border border-aod-gold/60"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-4 left-8 hidden w-28 border-t border-dashed border-aod-gold/80 sm:block before:absolute before:-left-1 before:-top-[5px] before:h-2 before:w-2 before:rounded-full before:bg-aod-gold"
            />
            <div className="absolute bottom-5 left-5 z-20 border-l-2 border-aod-gold bg-aod-navy/95 px-4 py-3 text-white shadow-lg sm:bottom-7 sm:left-7">
              <span className="block text-[0.65rem] font-bold uppercase tracking-[0.14em] text-aod-gold">
                Fondateur
              </span>
              <strong className="font-display text-base font-semibold sm:text-lg">
                Maître Amadou Oury Diallo
              </strong>
            </div>
          </div>
        </motion.div>
        <Suspense fallback={<div className="page-loading" role="status">Chargement…</div>}>
          <MemoizedHoraire />
        </Suspense>
      </section>

      {/* Social Links */}
      <motion.section
        className="bg-aod-surface-alt py-16 sm:py-20"
        initial={prefersReducedMotion ? false : { opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.8 }}
      >
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-6 px-6 sm:flex-row sm:gap-12 sm:px-10 lg:px-12">
          <Suspense fallback={<div className="page-loading" role="status">Chargement…</div>}>
            <MemoizedSocialLinks />
          </Suspense>
        </div>
      </motion.section>

      <Suspense fallback={<div className="page-loading" role="status">Chargement…</div>}>
        <MemoizedFooter />
      </Suspense>
    </div>
  );
}
