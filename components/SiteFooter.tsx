import Link from "next/link";
import Logo from "./Logo";

export default function SiteFooter() {
  return (
    <footer className="mt-10 border-t border-brand/10 bg-white/70 backdrop-blur">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-3 max-w-sm text-sm text-slate-600">
            Des numéros virtuels temporaires pour recevoir vos codes de confirmation SMS, rapidement et simplement. Paiement par Mobile Money.
          </p>
        </div>
        <div>
          <h4 className="mb-3 font-bold">Plateforme</h4>
          <ul className="space-y-2 text-sm text-slate-600">
            <li><Link className="hover:text-brand" href="/#services">Services</Link></li>
            <li><Link className="hover:text-brand" href="/#tarifs">Tarifs</Link></li>
            <li><Link className="hover:text-brand" href="/#faq">FAQ</Link></li>
            <li><Link className="hover:text-brand" href="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 font-bold">Informations légales</h4>
          <ul className="space-y-2 text-sm text-slate-600">
            <li><Link className="hover:text-brand" href="/cgu">Conditions générales (CGU)</Link></li>
            <li><Link className="hover:text-brand" href="/confidentialite">Politique de confidentialité</Link></li>
            <li><Link className="hover:text-brand" href="/mentions-legales">Mentions légales</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-brand/10 py-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} CodeNum. Tous droits réservés.
      </div>
    </footer>
  );
}
