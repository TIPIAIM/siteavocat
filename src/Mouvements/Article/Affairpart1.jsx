import { useLanguage } from "../../LanguageContext";

export default function Affairpart1() {
  const { language } = useLanguage();
  return (
    <section id="accompagnement">
      <h2>{language === "en" ? "Business law" : "Le droit des affaires"}</h2>
      <p>
        {language === "en"
          ? "Our firm is made up of lawyers specialising in business law, with several years’ experience in the field. We understand the legal complexities businesses face and keep abreast of legal and regulatory developments. Whether you need contracts drafted, disputes managed or strategic advice, we have the expertise to protect your interests."
          : <>Notre cabinet est composé d’avocats spécialisés en droit des affaires,
        dotés de plusieurs années d’expérience dans le domaine. Nous maîtrisons
        les complexités juridiques des entreprises et sommes à jour sur les
        évolutions légales et réglementaires. Que ce soit pour la rédaction de
        contrats, la gestion de litiges ou des conseils stratégiques, nous avons
        les compétences pour défendre vos intérêts.</>}
      </p>
      <p>
        {language === "en"
          ? "We understand that every business has unique needs. That is why we provide tailored legal solutions suited to your commercial objectives. Our client-focused approach ensures careful attention to your expectations and diligent management of your matter."
          : <>Nous comprenons que chaque entreprise a des besoins uniques. C’est
        pourquoi nous proposons des solutions juridiques sur mesure, adaptées à
        vos objectifs commerciaux. Notre approche centrée sur le client garantit
        une attention particulière à vos attentes et un suivi rigoureux de votre
        dossier.</>}
      </p>
      <p>
        {language === "en"
          ? "In business, time is precious. Our team is committed to responding promptly to your requests and anticipating risks to minimise the unexpected. We are available to support you with your legal matters."
          : <>Dans le monde des affaires, le temps est précieux. Notre équipe s’engage
        à répondre rapidement à vos demandes et à anticiper les risques pour
        minimiser les imprévus. Nous sommes disponibles à tout moment pour vous
        accompagner dans vos démarches juridiques.</>}
      </p>
      <p>
        {language === "en"
          ? "By choosing our firm, you choose a committed, professional partner determined to protect your interests to the highest standard. Rely on our expertise to safeguard your rights and ensure the continuity of your business. Contact us today for a consultation tailored to your needs."
          : <>En choisissant notre cabinet, vous optez pour un partenaire engagé,
        professionnel et déterminé à défendre vos intérêts avec excellence.
        Faites confiance à notre expertise pour protéger vos droits et assurer
        la pérennité de vos affaires. Contactez-nous dès aujourd’hui pour une
        consultation personnalisée.</>}
      </p>
    </section>
  );
}
