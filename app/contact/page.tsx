import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ContactForm from "@/components/ContactForm";
import Tilt from "@/components/Tilt";

export const metadata: Metadata = { title: "Contact – CodeNum" };

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main className="relative overflow-hidden">
        <div className="pointer-events-none absolute -right-20 top-10 h-72 w-72 animate-orb rounded-full bg-brand-sky/25 blur-3xl" />
        <div className="relative mx-auto grid max-w-5xl gap-8 px-4 py-14 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <span className="chip">Contact</span>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight">Une question ? <span className="glow-text">Écrivez-nous</span></h1>
            <p className="mt-3 text-slate-600">Paiement, numéro, remboursement… Nous répondons par e-mail, généralement sous 24 h.</p>
            <div className="mt-6 space-y-3">
              <Tilt className="card !p-4"><div className="font-semibold">📧 E-mail</div><div className="text-sm text-slate-600">[contact@votre-domaine.com]</div></Tilt>
              <Tilt className="card !p-4"><div className="font-semibold">💬 WhatsApp</div><div className="text-sm text-slate-600">[+229 00 00 00 00]</div></Tilt>
              <Tilt className="card !p-4"><div className="font-semibold">🕘 Horaires</div><div className="text-sm text-slate-600">Lundi – Samedi, 8h – 20h (heure du Bénin)</div></Tilt>
            </div>
          </div>
          <div className="lg:col-span-3"><ContactForm /></div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
