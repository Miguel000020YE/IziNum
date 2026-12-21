# CodeNum — SaaS de numéros virtuels (réception de codes SMS)

Stack : Next.js 14 (App Router) · Supabase (auth + Postgres) · FedaPay (Mobile Money) · fournisseur de numéros via API (5sim ou mock).

## Démarrage

1. Créez un projet sur supabase.com, puis exécutez `supabase/schema.sql` dans l'éditeur SQL.
2. `cp .env.example .env.local` et remplissez les clés Supabase.
3. `npm install && npm run dev` → http://localhost:3000

Par défaut `NUMBER_PROVIDER=mock` : les numéros sont factices et un code arrive après 15 s, ce qui permet de tester tout le parcours sans dépenser.

## Passer en production

- **Numéros réels** : créez un compte sur 5sim.net, mettez `NUMBER_PROVIDER=5sim` et `FIVESIM_API_KEY`. Vérifiez les codes pays/services dans `lib/catalog.ts`.
- **Paiement** : créez un compte FedaPay, mettez `FEDAPAY_SECRET_KEY` (`FEDAPAY_ENV=live` en production) et déclarez le webhook `https://votre-domaine/api/payments/webhook` (événement `transaction.approved`).
- **Prix** : ajustez `USD_TO_XOF` et `PRICE_MARGIN` dans `.env`.
- Déployez sur Vercel et renseignez les mêmes variables.

## Logique clé

- Débit atomique du solde (fonction SQL `debit_balance`), remboursement automatique si aucun numéro, annulation ou expiration sans SMS.
- Le crédit de solde ne se fait qu'après relecture de la transaction chez FedaPay (le corps du webhook n'est jamais cru).
- Limite de 5 numéros en attente par utilisateur.

## À ajouter avant de lancer

Pages CGU/confidentialité, limitation de débit (rate limiting) sur l'inscription, interface admin, historique des transactions, vérification de l'e-mail obligatoire.
