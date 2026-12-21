import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CodeNum – Numéros virtuels pour recevoir vos codes SMS",
  description: "Obtenez un numéro temporaire en quelques secondes et recevez vos codes de confirmation. Paiement Mobile Money.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
