import Link from "next/link";
import Logo from "./Logo";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/60 bg-white/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Logo />
        <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
          <Link href="/#services" className="hover:text-brand">Services</Link>
          <Link href="/#comment" className="hover:text-brand">Comment ça marche</Link>
          <Link href="/#tarifs" className="hover:text-brand">Tarifs</Link>
          <Link href="/#faq" className="hover:text-brand">FAQ</Link>
          <Link href="/contact" className="hover:text-brand">Contact</Link>
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/login" className="btn-ghost !px-4 !py-2">Connexion</Link>
          <Link href="/signup" className="btn !px-4 !py-2 hidden sm:inline-flex">Créer un compte</Link>
        </div>
      </div>
    </header>
  );
}
