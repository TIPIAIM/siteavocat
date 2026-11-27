import styled from "styled-components";

const PublicationMeta = styled.p`
  color: var(--aod-muted) !important;
  font-size: 0.82rem !important;
`;

export default function ArticleDroitPenl() {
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
