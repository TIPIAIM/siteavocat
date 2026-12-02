import { useLanguage } from "../../LanguageContext";

export default function Affairpart2() {
  const { language } = useLanguage();
  return (
    <section id="domaines">
      <h2>{language === "en" ? "Essential expertise to secure your commercial transactions" : "Une expertise indispensable pour sécuriser vos transactions commerciales"}</h2>
      <p>
        {language === "en"
          ? "Key components of business law include commercial law, which governs commercial transactions and the status of traders, and company law, which regulates the formation, management and dissolution of legal entities such as SARLs, SAs and SASs. These areas enable entrepreneurs to structure their activities lawfully while protecting their financial interests."
          : <>Parmi les composantes essentielles du droit des affaires, on retrouve le
        droit commercial, qui encadre les actes de commerce et le statut des
        commerçants, ainsi que le droit des sociétés, qui régule la création, la
        gestion et la dissolution des entités juridiques telles que les SARL, SA
        ou SAS. Ces disciplines permettent aux entrepreneurs de structurer
        légalement leurs activités tout en protégeant leurs intérêts financiers.</>}
      </p>
      <p>
        {language === "en"
          ? "Business law also extends to tax law, commercial contracts, intellectual property and competition. For example, it ensures fair competition between businesses while protecting inventions and registered trade marks. It also plays a crucial role in mediation and resolving disputes between commercial partners, thereby providing swift and effective solutions."
          : <>En outre, le droit des affaires s’étend au droit fiscal, aux contrats
        commerciaux, à la propriété intellectuelle, et à la concurrence. Par
        exemple, il garantit une concurrence loyale entre les entreprises tout
        en protégeant les inventions et marques déposées. Il joue également un
        rôle crucial dans les processus de médiation et de règlement des litiges
        entre les partenaires commerciaux, offrant ainsi des solutions rapides
        et efficaces.</>}
      </p>
      <p>
        {language === "en"
          ? "Finally, business law is not merely protection for businesses; it is also a strategic tool. By anticipating legal risks and complying with regulations, entrepreneurs can strengthen their reputation, attract investors and ensure the continuity of their projects. Business law is therefore an essential driver of sustainable economic growth and development."
          : <>Enfin, le droit des affaires n’est pas seulement une protection pour les
        entreprises, mais aussi un outil stratégique. En anticipant les risques
        juridiques et en respectant les réglementations, les entrepreneurs
        peuvent consolider leur réputation, attirer des investisseurs, et
        garantir la pérennité de leurs projets. Ainsi, le droit des affaires est
        un levier essentiel pour la croissance et le développement économique
        durable.</>}
      </p>
      <p>
        <a
          href="https://fr.wikipedia.org/wiki/Droit_des_affaires"
          target="_blank"
          rel="noopener noreferrer"
        >
          {language === "en" ? "Read more" : "Voir +"}
        </a>
      </p>
    </section>
  );
}
