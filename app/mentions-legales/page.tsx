import type { Metadata } from "next";
import LegalLayout from "@/components/LegalLayout";

export const metadata: Metadata = { title: "Mentions légales – CodeNum" };

export default function Page() {
  return (
    <LegalLayout title="Mentions légales" updated="21 décembre 2026">
      <section>
        <h2>Éditeur du site</h2>
        <ul>
          <li>Dénomination / nom : [Nom de la société ou de l'exploitant]</li>
          <li>Forme juridique : [SARL, entreprise individuelle…]</li>
          <li>Numéro d'immatriculation (RCCM / IFU) : [numéro]</li>
          <li>Adresse du siège : [adresse complète]</li>
          <li>E-mail : [adresse e-mail de contact]</li>
          <li>Téléphone : [numéro]</li>
          <li>Directeur de la publication : [nom]</li>
        </ul>
      </section>
      <section>
        <h2>Hébergement</h2>
        <ul>
          <li>Application : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis. [à adapter selon votre hébergeur]</li>
          <li>Base de données et authentification : Supabase Inc. [à adapter selon la région choisie]</li>
        </ul>
      </section>
      <section>
        <h2>Paiements</h2>
        <p>Les paiements par Mobile Money sont opérés par FedaPay, prestataire de paiement tiers.</p>
      </section>
      <section>
        <h2>Propriété intellectuelle</h2>
        <p>La marque CodeNum, le logo, les textes, le design et le code du site sont protégés. Toute reproduction sans autorisation écrite est interdite. Les noms et logos des services cités (WhatsApp, Telegram, Instagram, etc.) appartiennent à leurs propriétaires respectifs ; CodeNum n'est ni affilié ni approuvé par ces sociétés.</p>
      </section>
      <section>
        <h2>Responsabilité</h2>
        <p>Nous nous efforçons de maintenir le site accessible et ses informations exactes, sans garantie d'absence d'erreur ou d'interruption. L'utilisation du Service reste soumise aux <a href="/cgu">CGU</a>.</p>
      </section>
      <section>
        <h2>Données personnelles</h2>
        <p>Consultez notre <a href="/confidentialite">politique de confidentialité</a>.</p>
      </section>
      <section>
        <h2>Contact</h2>
        <p>Pour toute question, utilisez la page <a href="/contact">Contact</a>.</p>
      </section>
    </LegalLayout>
  );
}
