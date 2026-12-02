import styled from "styled-components";
import { useLanguage } from "../../../LanguageContext";

const PublicationMeta = styled.p`
  color: var(--aod-muted) !important;
  font-size: 0.82rem !important;
`;

export default function ArticleDroitPenl() {
  const { language } = useLanguage();
  if (language === "en") {
    return (
      <section id="analyse-grace">
        <h2>Analysis of the recent pardon granted under the presidential prerogative</h2>
        <PublicationMeta>
          17 April 2025: Maître Amadou Oury, lawyer at AOD-AVOCATS
        </PublicationMeta>
        <p>
          The presidential pardon granted by President Mamadi Doumbouya to
          Moussa Dadis Camara, pursuant to Article 170 of the Guinean Criminal
          Code, while his lawyers have lodged an appeal, raises several legal
          questions as to its effect on the appeal proceedings.
        </p>

        <section id="effet-condamnation">
          <h3>1. Effect of the pardon on the conviction</h3>
          <p>
            A presidential pardon is an act of clemency that does not call the
            convicted person’s guilt into question. It removes or reduces the
            sentence but does not quash the conviction. Accordingly, as a
            matter of law, Moussa Dadis Camara’s conviction remains on his
            criminal record, even if his sentence is reduced or remitted.
          </p>
        </section>

        <section id="proces-appel">
          <h3>2. Effect on the appeal proceedings</h3>
          <p>
            An appeal is intended to challenge a conviction handed down at
            first instance. In principle, an appeal by either party, in
            accordance with Article 577 of the Code of Criminal Procedure of
            the Republic of Guinea, suspends execution of the sentence until
            the decision becomes final. However, the pardon is granted after a
            first-instance conviction and applies to the sentence imposed.
          </p>
          <p><strong>Two scenarios are possible:</strong></p>
          <ul>
            <li>
              If the pardon concerns only the sentence, the appeal proceedings
              may continue because the appeal also concerns the finding of
              guilt and any procedural defects. The Criminal Appeals Chamber
              could uphold or overturn the judgment.
            </li>
            <li>
              If the pardon is interpreted as extinguishing the sentence and
              preventing any appeal hearing, this could give rise to legal
              debate. In principle, a pardon does not erase the conviction or
              deprive the appellate court, including the Criminal Appeals
              Chamber, of its power to examine the case on its facts and the
              law.
            </li>
          </ul>
        </section>

        <section id="controverse-judiciaire">
          <h3>3. Risk of a legal vacuum or judicial controversy</h3>
          <p>
            Granting a pardon while appeal proceedings are under way may create
            a situation in which the defendant receives presidential clemency
            before the decision is final. This could be interpreted as
            interference with the judicial process. In this respect, the
            Criminal Appeals Chamber of the Conakry Court of Appeal must rule
            on the admissibility of the appeal following the pardon.
          </p>
          <p>
            The implications are significant given that point 4 of the
            preliminary article of the Code of Criminal Procedure provides
            that persons in similar circumstances and prosecuted for the same
            offences must be tried under the same rules. This principle raises
            a difficulty because Mr Dadis Camara is prosecuted alongside
            Colonel Pivi, Marcel and others for the same offences.
          </p>
          <p>
            Can this be said to result in preferential treatment? Nevertheless,
            the President is not required to justify the decision to grant a
            pardon covering the entire sentence.
          </p>
          <p>
            Finally, the appeal lodged is in principle valid, since the pardon
            does not quash the conviction, even though in this case it affects
            proceedings founded on the principle of a two-tier system of
            justice. If the appeal has a devolutive effect, how will the
            appellate judges assess the pardon granted in Mr Camara’s favour?
          </p>
          <p>
            However, how the Criminal Appeals Chamber of the Conakry Court of
            Appeal interprets this situation will depend on the parties’
            submissions and the judges’ position. The case may also take on a
            highly political and legal dimension, depending on the
            interpretations and responses of the various stakeholders.
          </p>
        </section>
      </section>
    );
  }
  return (
    <section id="analyse-grace">
      <h2>Analyse sur le récent privilège accordé, par l’effet de la Grâce</h2>
      <PublicationMeta>
        17 avril 2025 : Me Amadou Oury, avocat chez AOD-AVOCATS
      </PublicationMeta>
      <p>
        La grâce présidentielle accordée par le président Mamadi Doumbouya à
        Moussa Dadis Camara, en vertu de l’article 170 du Code pénal guinéen,
        alors que ses avocats ont interjeté appel, soulève plusieurs questions
        juridiques quant à son impact sur le procès en appel.
      </p>

      <section id="effet-condamnation">
        <h3>1. Effet de la grâce sur la condamnation</h3>
        <p>
          La grâce présidentielle est une mesure de clémence qui ne remet pas en
          cause la culpabilité du condamné. Elle supprime ou réduit la peine,
          mais ne l’annule pas. Ainsi, sur le plan strictement juridique, la
          condamnation de Moussa Dadis Camara demeure inscrite à son casier
          judiciaire, même s’il bénéficie d’une réduction ou d’une suppression
          de peine.
        </p>
      </section>

      <section id="proces-appel">
        <h3>2. Conséquence sur le procès en appel</h3>
        <p>
          Le recours en appel vise à contester la condamnation rendue en
          première instance. En principe, l’exercice du droit d’appel par l’une
          des parties, conformément aux dispositions de l’article 577 du Code de
          procédure pénale de la République de Guinée, suspend l’exécution de la
          peine tant que la décision n’est pas définitive. Toutefois, la grâce
          intervient après une condamnation en première instance et s’applique à
          la peine prononcée.
        </p>
        <p>
          <strong>Deux scénarios sont possibles :</strong>
        </p>
        <ul>
          <li>
            Si la grâce concerne uniquement la peine : Le procès en appel peut
            se poursuivre car l’appel porte également sur la déclaration de
            culpabilité et les éventuels vices de procédure. La Chambre des
            appels correctionnels pourrait confirmer ou infirmer le jugement.
          </li>
          <li>
            Si la grâce est interprétée comme une extinction de la peine
            empêchant tout procès en appel : Cela pourrait soulever un débat
            juridique. En théorie, la grâce ne fait pas disparaître la
            condamnation et ne prive pas la juridiction d’appel, notamment la
            Chambre des appels correctionnels, de son pouvoir d’examiner
            l’affaire en fait et en droit.
          </li>
        </ul>
      </section>

      <section id="controverse-judiciaire">
        <h3>3. Risque d’un vide juridique ou d’une controverse judiciaire</h3>
        <p>
          L’application de la grâce en pleine procédure d’appel peut créer une
          situation où l’accusé bénéficie de la clémence présidentielle avant
          même que la décision ne soit définitive. Cela pourrait être interprété
          comme une ingérence dans le processus judiciaire. A cet égard la
          Chambre des appels correctionnels de la Cour d’Appel de Conakry doit
          se prononcer sur la recevabilité de l’appel après l’intervention de la
          grâce.
        </p>
        <p>
          L’incidence est majeure quand on sait que l’article préliminaire du
          Code de procédure pénale dispose, en son point 4, que les personnes se
          trouvant dans des conditions semblables et poursuivies pour les mêmes
          infractions doivent être jugées selon les mêmes règles. Cette règle
          connaît un incident quand on sait que monsieur Dadis Camara est
          poursuivi au même titre que le colonel Pivi, Marcel et autres pour les
          mêmes infractions.
        </p>
        <p>
          Peut-on dire qu’il en découle un traitement de faveur ? Néanmoins, le
          président n’a pas besoin de justifier sa décision d’accorder la grâce
          pour la totalité de la peine.
        </p>
        <p>
          Pour finir, l’appel interjeté est en principe valable, car la grâce ne
          supprime pas la condamnation même si elle provoque, en l’espèce, une
          incidence sur le procès fondé sur le principe du double degré de
          juridiction. Notons que, si l’appel a un effet dévolutif, comment les
          juges d’appel apprécieront-ils la grâce intervenue en faveur de
          monsieur Camara ?
        </p>
        <p>
          Cependant, la manière dont la Chambre des appels correctionnels de la
          cour d’appel de Conakry interprétera cette situation dépendra de
          l’argumentation des parties et de la position des juges. Par ailleurs,
          et il faut dire l’affaire pourrait prendre une tournure hautement
          politique et juridique en fonction des interprétations et des
          réactions des différentes parties prenantes.
        </p>
      </section>
    </section>
  );
}
