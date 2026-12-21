import type { Metadata } from "next";
import LegalLayout from "@/components/LegalLayout";

export const metadata: Metadata = { title: "Politique de confidentialité – CodeNum" };

export default function Page() {
  return (
    <LegalLayout title="Politique de confidentialité" updated="21 décembre 2026">
      <section>
        <h2>1. Responsable du traitement</h2>
        <p>[Nom de la société / de l'exploitant], [adresse], contact : [e-mail de contact]. Nous traitons vos données personnelles conformément à la réglementation applicable, notamment le Code du numérique de la République du Bénin. [À vérifier selon votre pays d'exploitation]</p>
      </section>
      <section>
        <h2>2. Données collectées</h2>
        <ul>
          <li><strong>Compte :</strong> adresse e-mail, mot de passe (stocké sous forme chiffrée), nom et numéro de téléphone si vous les renseignez dans votre profil.</li>
          <li><strong>Utilisation :</strong> commandes de numéros (service, pays, numéro attribué, statut, code reçu, date), historique de solde.</li>
          <li><strong>Paiement :</strong> montant et identifiant de transaction. Les données de paiement Mobile Money sont traitées par notre prestataire (FedaPay) ; nous ne conservons pas vos identifiants de paiement.</li>
          <li><strong>Contact :</strong> les informations que vous saisissez dans le formulaire de contact.</li>
          <li><strong>Techniques :</strong> journaux de connexion et données strictement nécessaires à la sécurité du Service.</li>
        </ul>
      </section>
      <section>
        <h2>3. Finalités et bases légales</h2>
        <ul>
          <li>Fournir le Service et gérer votre compte (exécution du contrat).</li>
          <li>Traiter les paiements et prévenir la fraude (intérêt légitime, obligations légales).</li>
          <li>Répondre à vos demandes de support.</li>
          <li>Assurer la sécurité et le bon fonctionnement de la plateforme.</li>
        </ul>
      </section>
      <section>
        <h2>4. Destinataires et sous-traitants</h2>
        <p>Vos données peuvent être traitées par des prestataires techniques strictement nécessaires : hébergement et base de données (Supabase, Vercel), paiement (FedaPay) et fournisseurs de numéros virtuels (qui reçoivent uniquement les informations nécessaires à l'attribution d'un numéro). Nous ne vendons pas vos données.</p>
      </section>
      <section>
        <h2>5. Durée de conservation</h2>
        <p>Les données du compte sont conservées tant que le compte est actif, puis supprimées ou anonymisées dans un délai de [X] mois après sa clôture. Les données de transaction sont conservées pendant la durée imposée par les obligations comptables et légales.</p>
      </section>
      <section>
        <h2>6. Vos droits</h2>
        <p>Vous disposez d'un droit d'accès, de rectification, d'effacement, d'opposition et de limitation du traitement de vos données. Pour les exercer, écrivez-nous via la page <a href="/contact">Contact</a>. Vous pouvez aussi saisir l'autorité de protection des données de votre pays (au Bénin : l'APDP).</p>
      </section>
      <section>
        <h2>7. Sécurité</h2>
        <p>Nous appliquons des mesures raisonnables : connexions chiffrées (HTTPS), mots de passe hachés, accès restreints aux données. Aucun système n'étant infaillible, nous vous invitons à choisir un mot de passe robuste et unique.</p>
      </section>
      <section>
        <h2>8. Cookies</h2>
        <p>Nous utilisons uniquement des cookies strictement nécessaires (session de connexion). Aucun cookie publicitaire n'est déposé.</p>
      </section>
      <section>
        <h2>9. Modifications</h2>
        <p>Cette politique peut évoluer ; la date de mise à jour figure en haut de page.</p>
      </section>
    </LegalLayout>
  );
}
