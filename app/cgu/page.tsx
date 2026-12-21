import type { Metadata } from "next";
import LegalLayout from "@/components/LegalLayout";

export const metadata: Metadata = { title: "Conditions générales d'utilisation – CodeNum" };

export default function Page() {
  return (
    <LegalLayout title="Conditions générales d'utilisation (CGU)" updated="21 décembre 2026">
      <section>
        <h2>1. Objet</h2>
        <p>Les présentes conditions régissent l'utilisation de la plateforme CodeNum (le « Service »), éditée par [Nom de la société / de l'exploitant], qui permet d'obtenir des numéros de téléphone virtuels temporaires pour recevoir des SMS de vérification. En créant un compte, vous acceptez sans réserve les présentes CGU.</p>
      </section>
      <section>
        <h2>2. Accès au Service</h2>
        <ul>
          <li>Le Service est réservé aux personnes âgées de 18 ans révolus ou disposant de l'autorisation d'un représentant légal.</li>
          <li>Vous devez fournir une adresse e-mail valide et protéger vos identifiants. Vous êtes responsable de toute activité réalisée depuis votre compte.</li>
          <li>Un seul compte par personne. Les comptes multiples créés pour contourner nos limites peuvent être suspendus.</li>
        </ul>
      </section>
      <section>
        <h2>3. Fonctionnement et solde</h2>
        <p>Le client recharge un solde en francs CFA (XOF) par Mobile Money via notre prestataire de paiement. Chaque numéro commandé est débité du solde au prix affiché au moment de la commande. Un numéro est à usage unique, attribué temporairement et ne peut pas être conservé.</p>
      </section>
      <section>
        <h2>4. Remboursement</h2>
        <ul>
          <li>Si aucun SMS n'est reçu avant l'expiration du numéro, ou si vous annulez la commande avant réception d'un SMS, le montant est automatiquement recrédité sur votre solde.</li>
          <li>Aucun remboursement n'est dû lorsqu'un SMS a été reçu, même si le service tiers refuse ensuite le code ou le numéro.</li>
          <li>Le solde rechargé est remboursable sur demande dans la limite des montants non utilisés, sous [X] jours, via la page Contact. [À adapter]</li>
        </ul>
      </section>
      <section>
        <h2>5. Usages interdits</h2>
        <p>Il est strictement interdit d'utiliser le Service pour :</p>
        <ul>
          <li>toute activité illégale, frauduleuse, d'usurpation d'identité ou d'escroquerie ;</li>
          <li>le harcèlement, les menaces, la diffusion de contenus illicites ou la création de comptes à des fins de spam ou de manipulation à grande échelle ;</li>
          <li>le contournement de mesures de sécurité ou le non-respect des conditions d'utilisation des plateformes tierces ;</li>
          <li>toute tentative de perturber, d'automatiser abusivement ou de compromettre la sécurité du Service.</li>
        </ul>
        <p>Vous êtes seul responsable de l'usage des numéros obtenus et du respect des conditions des services sur lesquels vous les utilisez.</p>
      </section>
      <section>
        <h2>6. Disponibilité et limites de garantie</h2>
        <p>Les numéros et SMS proviennent de fournisseurs tiers. Nous ne garantissons ni la disponibilité permanente d'un service ou d'un pays donné, ni l'acceptation d'un numéro par une plateforme tierce. Le Service est fourni « en l'état » ; notre responsabilité est limitée au montant du solde non remboursé, dans la mesure permise par la loi.</p>
      </section>
      <section>
        <h2>7. Suspension et résiliation</h2>
        <p>Nous pouvons suspendre ou fermer un compte en cas de violation des CGU, de suspicion de fraude ou sur demande des autorités. Vous pouvez demander la clôture de votre compte à tout moment via la page Contact.</p>
      </section>
      <section>
        <h2>8. Données personnelles</h2>
        <p>Le traitement de vos données est décrit dans notre <a href="/confidentialite">politique de confidentialité</a>.</p>
      </section>
      <section>
        <h2>9. Modification des CGU</h2>
        <p>Nous pouvons modifier les présentes CGU. La version en vigueur est celle publiée sur cette page ; la poursuite de l'utilisation du Service vaut acceptation.</p>
      </section>
      <section>
        <h2>10. Droit applicable et litiges</h2>
        <p>Les présentes CGU sont soumises au droit de [pays, ex. : République du Bénin]. En cas de litige, une solution amiable sera recherchée avant toute action devant les tribunaux compétents de [ville].</p>
      </section>
    </LegalLayout>
  );
}
