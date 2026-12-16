import ArticleReadingLayout from "./ArticleReadingLayout";
import { getArticleShareMetadata } from "./articleShareMetadata";
import { useLanguage } from "../../LanguageContext";

export default function CessionPartsSarl() {
  const { language } = useLanguage();
  const en = language === "en";
  const metadata = getArticleShareMetadata("cession-parts-sarl", language);
  const contents = en
    ? [
        { id: "agrement", label: "The rule: a third party needs approval" },
        { id: "silence", label: "Three months without a response means approval" },
        { id: "notification", label: "Silence cannot cure a missed notification" },
        { id: "refus", label: "Refusal comes at a cost" },
        { id: "precautions", label: "Precautions to take" },
        { id: "a-retenir", label: "In practice: three key points" },
      ]
    : [
        { id: "agrement", label: "La règle : un tiers n’entre pas sans agrément" },
        { id: "silence", label: "Le piège : trois mois sans réponse valent accord" },
        { id: "notification", label: "Le silence ne sauve pas une notification manquée" },
        { id: "refus", label: "Le refus a un prix" },
        { id: "precautions", label: "Les précautions à prendre" },
        { id: "a-retenir", label: "En pratique : trois points à retenir" },
      ];

  return (
    <ArticleReadingLayout
      category={en ? "Business law and OHADA" : "Droit des affaires et OHADA"}
      title={en
        ? "Selling shares in an SARL to a third party: what does your partners’ silence mean?"
        : "Vendre ses parts de SARL à un tiers : que vaut le silence de vos associés ?"}
      summary={en
        ? "You have found a buyer for your SARL shares, notified your partners, and no one has replied. Depending on how you proceeded, their silence may amount to approval—or put the transfer at risk of being void."
        : "Vous avez trouvé un acquéreur pour vos parts de SARL, vous avez informé vos associés, et personne ne répond. Selon la manière dont vous avez procédé, ce silence vaut accord, ou il expose la vente à la nullité."}
      image={metadata.image}
      imageAlt={metadata.imageAlt}
      seoTitle={metadata.title}
      seoDescription={metadata.description}
      seoKeywords={metadata.keywords}
      url={metadata.url}
      contents={contents}
    >
      <section id="agrement">
        <h2>
          {en
            ? "The rule: a third party cannot join without approval"
            : "La règle : un tiers n’entre pas sans agrément"}
        </h2>
        <p>
          {en
            ? "An SARL is built on the choice of its members as well as their capital contributions. That is why the OHADA Uniform Act on Commercial Companies and Economic Interest Groups (AUSCGIE), in its 2014 revised version, distinguishes transfers according to who the buyer is. Shares may generally be transferred freely between members, spouses, ascendants and descendants, unless the articles of association provide otherwise (Article 318). Where the buyer is an outsider to the company, Article 319 applies."
            : "La SARL repose sur le choix des personnes autant que sur l’apport des capitaux. C’est pourquoi l’Acte uniforme OHADA relatif au droit des sociétés commerciales (AUSCGIE), dans sa version révisée de 2014, traite différemment la cession selon la qualité de l’acquéreur. Entre associés, de même qu’entre conjoints, ascendants et descendants, les parts circulent librement, sauf clause contraire des statuts (article 318). Lorsque l’acquéreur est étranger à la société, l’article 319 prend le relais."}
        </p>
        <p>
          {en
            ? "Article 319 first defers to the articles of association, which may set the rules for transfers to third parties for consideration. The statutory default applies only if the articles are silent, and it is demanding: approval must be given by a majority of the non-transferring members, representing three-quarters of the shares after the seller’s shares have been excluded."
            : "Ce texte renvoie d’abord aux statuts, qui organisent librement la cession à titre onéreux à des tiers. Ce n’est que dans leur silence que s’applique le régime légal, et celui-ci est exigeant : il faut le consentement de la majorité des associés non cédants, représentant les trois quarts des parts sociales, une fois déduites celles du vendeur."}
        </p>
        <p>
          {en
            ? "Consider an SARL with 100 shares, where one member wants to sell their 20 shares. The other two hold 50 and 30 shares. The calculation is based on the 80 remaining shares, three-quarters of which is 60. The member holding 50 shares therefore cannot approve the buyer alone."
            : "Prenons une SARL de 100 parts dont un associé veut vendre les 20 siennes. Les deux autres en détiennent 50 et 30. Le calcul se fait sur les 80 parts restantes, dont les trois quarts font 60. L’associé qui en possède 50 ne peut donc agréer seul l’acquéreur."}
        </p>
      </section>

      <section id="silence">
        <h2>
          {en
            ? "The trap: no response for three months means approval"
            : "Le piège : trois mois sans réponse valent accord"}
        </h2>
        <p>
          {en
            ? "The seller must notify the company and each of the other members of the proposed transfer. The company has three months from the last notification to communicate its decision. After that deadline, approval is deemed to have been given. A member who stays silent in the hope of blocking the sale may therefore end up authorising it."
            : "Le vendeur doit notifier son projet à la société et à chacun des autres associés. À compter de la dernière de ces notifications, la société dispose de trois mois pour faire connaître sa décision. Passé ce délai, le consentement est réputé acquis. L’associé hostile qui se tait, pensant bloquer la vente, finit ainsi par l’autoriser."}
        </p>
        <p>
          {en
            ? "This deadline is shorter than it may seem. Members must be called to a general meeting at least fifteen days in advance (Article 338). If the articles allow a written consultation, each member must be given at least fifteen days from receipt of the proposed resolutions to vote (Article 340). If a manager lets two and a half months pass, there is practically no time left to collect votes properly."
            : "Ce délai est plus court qu’il n’y paraît. Les associés sont convoqués quinze jours au moins avant l’assemblée (article 338) ; si les statuts permettent la consultation écrite, chacun dispose d’au moins quinze jours, à compter de la réception des projets de résolutions, pour voter (article 340). Un gérant qui laisse passer deux mois et demi n’a pratiquement plus le temps de recueillir un vote régulier."}
        </p>
      </section>

      <section id="notification">
        <h2>
          {en
            ? "Silence cannot cure a missed notification"
            : "Le silence ne sauve pas une notification manquée"}
        </h2>
        <p>
          {en
            ? "The seller should not assume they are protected simply because everyone knows about the proposed transfer. The deadline runs only from the last notification. If the company itself, or even one member, was missed, the deadline has not started and silence has no effect."
            : "Le vendeur aurait tort, cependant, de se croire à l’abri parce que tout le monde est au courant. Le délai ne court qu’à partir de la dernière notification. Si la société elle-même, ou un seul associé, a été oublié, il n’a pas commencé, et l’absence de réponse ne signifie rien."}
        </p>
        <p>
          {en
            ? "The consequence is serious: Article 319 provides for the nullity of a transfer made in breach of the articles of association or, where they are silent, the statutory procedure."
            : "La sanction est lourde. L’article 319 frappe de nullité la cession conclue en violation des statuts ou, à défaut, de la procédure légale."}
        </p>
      </section>

      <section id="refus">
        <h2>{en ? "Refusal comes at a cost" : "Le refus a un prix"}</h2>
        <p>
          {en
            ? "The company may refuse the proposed buyer, but it cannot indefinitely prevent a member from leaving. Within three months of notification of the refusal, the other members are required, without limit and jointly and severally, to acquire the shares. If they cannot agree on the price, an expert is appointed by the competent court at the request of the most diligent party. The court may extend this period once, for no more than 120 days. With the seller’s consent, the company may also buy back the shares by reducing its capital."
            : "La société peut refuser l’acquéreur, mais elle ne peut pas retenir indéfiniment celui qui veut partir. Dans les trois mois de la notification du refus, les associés sont tenus, indéfiniment et solidairement, d’acquérir les parts. À défaut d’accord sur le prix, un expert est nommé par la juridiction compétente à la demande de la partie la plus diligente. Le juge peut proroger ce délai une seule fois, sans dépasser cent vingt jours. Avec l’accord du vendeur, la société peut aussi racheter elle-même les parts en réduisant son capital."}
        </p>
        <p>
          {en
            ? "If none of these solutions is completed within the applicable deadlines, Article 320 frees the seller to proceed with the originally proposed transfer or keep the shares. Before voting to refuse, the members should therefore know who will buy the shares and how the purchase will be funded."
            : "Si aucune de ces solutions n’aboutit dans les délais, l’article 320 rend sa liberté au vendeur : il peut réaliser la cession initialement prévue ou conserver ses parts. Refuser suppose donc de savoir, avant le vote, qui achètera et avec quels fonds."}
        </p>
      </section>

      <section id="precautions">
        <h2>{en ? "Precautions to take" : "Les précautions à prendre"}</h2>
        <p>
          {en
            ? "First, review the articles of association: they take priority and may set a different majority, deadline or procedure."
            : "Le premier réflexe est de relire les statuts, puisque ce sont eux qui s’appliquent en priorité. Ils peuvent prévoir une autre majorité, un autre délai ou une procédure particulière."}
        </p>
        <p>
          {en
            ? "The seller should then notify a complete proposal, including the buyer’s identity, the number of shares, the price and the payment terms. Article 319 does not prescribe a specific form, but anyone relying on silence must be able to prove the notifications. Service by a bailiff on the company and each member remains the safest way to establish the date on which the deadline starts."
            : "Le vendeur notifie ensuite un projet complet : identité de l’acquéreur, nombre de parts, prix et conditions de paiement. L’article 319 n’impose pas de forme, mais la preuve pèse sur celui qui invoque le silence. L’exploit d’huissier, adressé à la société et à chaque associé, reste le moyen le plus sûr de dater le point de départ."}
        </p>
        <p>
          {en
            ? "The manager should record the deadline as soon as the notification is received. If the last notification is received on 12 January 2027, the decision must be made and communicated to the seller before 12 April 2027. Aiming to decide by the end of the second month leaves a useful margin."
            : "Le gérant, de son côté, inscrit l’échéance à son agenda dès réception. Pour une dernière notification reçue le 12 janvier 2027, la décision doit être prise et portée à la connaissance du vendeur avant le 12 avril 2027. Viser la fin du deuxième mois laisse une marge utile."}
        </p>
        <p>
          {en
            ? "Obtaining express or deemed approval does not complete the transaction. The transfer must be recorded in writing. To be enforceable against the company, it must be served on or notified to the company, accepted by it in an authentic instrument, or an original must be deposited at its registered office against an acknowledgement from the manager. It becomes enforceable against third parties only after one of these formalities, amendment of the articles of association and publication in the Trade and Personal Property Credit Register (Article 317)."
            : "Une fois l’agrément obtenu, exprès ou tacite, l’opération n’est pas achevée. La cession est constatée par écrit. Pour être opposable à la société, elle doit lui être signifiée ou notifiée, être acceptée par elle dans un acte authentique, ou faire l’objet du dépôt d’un original au siège contre attestation du gérant. Elle n’est opposable aux tiers qu’après l’une de ces formalités, la modification des statuts et la publicité au registre du commerce et du crédit mobilier (article 317)."}
        </p>
      </section>

      <section id="a-retenir">
        <h2>
          {en
            ? "In practice: three key points"
            : "En pratique : trois points à retenir"}
        </h2>
        <ol>
          <li>
            {en
              ? "Read the articles of association before negotiating. The three-quarters majority and the three-month silence rule apply only if the articles do not provide otherwise."
              : "Lisez vos statuts avant de négocier. La majorité des trois quarts et le silence de trois mois ne s’appliquent que si les statuts n’ont rien organisé."}
          </li>
          <li>
            {en
              ? "Seller: notify everyone and keep proof. One missing notification prevents the deadline from running and puts the transfer at risk."
              : "Vendeur, notifiez à tous et gardez la preuve. Une seule notification manquante empêche le délai de courir et fragilise la vente."}
          </li>
          <li>
            {en
              ? "Member or manager: respond within three months. Silence means approval; refusal means committing to buy the shares."
              : "Associé ou gérant, répondez dans les trois mois. Se taire, c’est accepter ; refuser, c’est s’engager à racheter."}
          </li>
        </ol>
        <p>
          <strong>
            {en
              ? "AOD AVOCATS – Business Law and OHADA Department"
              : "AOD AVOCATS – Pôle Droit des affaires et OHADA"}
          </strong>
        </p>
      </section>
    </ArticleReadingLayout>
  );
}
