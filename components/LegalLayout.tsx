import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";

export default function LegalLayout({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main className="relative">
        <div className="pointer-events-none absolute left-0 top-0 h-64 w-64 rounded-full bg-brand/15 blur-3xl" />
        <div className="relative mx-auto max-w-3xl px-4 py-14">
          <span className="chip">Informations légales</span>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight">{title}</h1>
          <p className="mt-2 text-sm text-slate-500">Dernière mise à jour : {updated}</p>
          <div className="card mt-8 space-y-6 !p-8 text-slate-700 [&_h2]:mb-2 [&_h2]:mt-2 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-ink [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-1 [&_a]:text-brand [&_a]:underline">
            {children}
          </div>
          <p className="mt-4 text-xs text-slate-500">
            Les champs entre [crochets] doivent être complétés avant la mise en ligne. Faites relire ces textes par un juriste.
          </p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
