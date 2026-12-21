import Link from "next/link";
import BrandIcon from "@/components/BrandIcon";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Tilt from "@/components/Tilt";
import { SERVICES, COUNTRIES, priceXof } from "@/lib/catalog";

const STEPS = [
  { n: "1", t: "Rechargez votre solde", d: "Payez en FCFA par Mobile Money (MTN, Moov, Celtiis…). Le solde est crédité en quelques secondes." },
  { n: "2", t: "Choisissez service et pays", d: "WhatsApp, Telegram, TikTok… Votre numéro temporaire s'affiche immédiatement." },
  { n: "3", t: "Recevez votre code", d: "Le SMS de confirmation apparaît en direct sur votre tableau de bord. Copiez, validez, c'est fait." },
];

const FEATURES = [
  { i: "⚡", t: "Instantané", d: "Numéro livré en quelques secondes, code affiché en temps réel." },
  { i: "🛡️", t: "Remboursement automatique", d: "Pas de code reçu ? Votre solde est recrédité sans rien faire." },
  { i: "📱", t: "Mobile Money", d: "Rechargez simplement depuis votre téléphone, sans carte bancaire." },
  { i: "🌍", t: "Plusieurs pays", d: "Choisissez le pays du numéro selon vos besoins." },
  { i: "🔒", t: "Données protégées", d: "Connexion sécurisée et paiements traités par un prestataire agréé." },
  { i: "💬", t: "Support réactif", d: "Une question ? Notre équipe répond via la page contact." },
];

const FAQ = [
  ["Comment fonctionne un numéro virtuel ?", "Vous obtenez un numéro temporaire, vous l'utilisez pour recevoir un SMS de vérification, puis le code s'affiche dans votre tableau de bord. Le numéro n'est pas conservé après usage."],
  ["Que se passe-t-il si je ne reçois pas de code ?", "Si aucun SMS n'arrive avant l'expiration, ou si vous annulez avant réception, votre solde est automatiquement recrédité."],
  ["Quels moyens de paiement acceptez-vous ?", "Le Mobile Money via FedaPay (MTN, Moov, Celtiis et autres opérateurs pris en charge). Montant minimum : 500 FCFA."],
  ["Puis-je utiliser le numéro plusieurs fois ?", "Non, chaque numéro est à usage unique pour une seule vérification."],
  ["Quelles sont les règles d'utilisation ?", "Le service doit être utilisé dans le respect de la loi et des conditions des plateformes concernées. Consultez nos CGU pour le détail."],
];

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="overflow-hidden">
        {/* HERO */}
        <section className="relative">
          <div className="grid-bg pointer-events-none absolute inset-0" />
          <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 animate-orb rounded-full bg-brand/25 blur-3xl" />
          <div className="pointer-events-none absolute right-0 top-40 h-80 w-80 animate-orb rounded-full bg-brand-sky/30 blur-3xl" style={{ animationDelay: "-6s" }} />

          <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 pb-20 pt-14 lg:grid-cols-2 lg:pt-20">
            <div>
              <span className="chip reveal">✨ Numéros virtuels instantanés</span>
              <h1 className="reveal delay-1 mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-6xl">
                Recevez vos codes SMS en <span className="glow-text">quelques secondes</span>
              </h1>
              <p className="reveal delay-2 mt-5 max-w-xl text-lg text-slate-600">
                Un numéro temporaire pour WhatsApp, Telegram, Instagram, Facebook, TikTok, Snapchat et plus encore. Rechargez par Mobile Money, recevez votre code, c'est tout.
              </p>
              <div className="reveal delay-3 mt-8 flex flex-wrap items-center gap-4">
                <Link href="/signup" className="btn btn-lg">Commencer maintenant →</Link>
                <Link href="#comment" className="btn-ghost !py-3.5 text-lg">Comment ça marche</Link>
              </div>
              <div className="reveal delay-3 mt-8 flex flex-wrap gap-6 text-sm text-slate-600">
                <span>✅ Sans abonnement</span><span>✅ Remboursé si pas de code</span><span>✅ Dès 500 FCFA</span>
              </div>
            </div>

            {/* Téléphone 3D */}
            <div className="scene relative mx-auto h-[520px] w-full max-w-md">
              <div className="absolute inset-0 m-auto h-72 w-72 rounded-full bg-brand/30 blur-3xl" />
              <div className="preserve3d absolute inset-0 m-auto h-[460px] w-[240px] animate-spin3d">
                <div className="preserve3d h-full w-full animate-float rounded-[2.4rem] border-[10px] border-ink bg-white"
                  style={{ boxShadow: "0 50px 90px -20px rgba(37,99,255,.65), 0 0 60px rgba(56,189,248,.35)" }}>
                  <div className="absolute left-1/2 top-2 h-5 w-20 -translate-x-1/2 rounded-full bg-ink" />
                  <div className="flex h-full flex-col gap-3 rounded-[1.8rem] bg-gradient-to-b from-brand-light to-white p-4 pt-10">
                    <div className="text-xs font-semibold text-slate-500">Nouveau numéro</div>
                    <div className="rounded-xl bg-white p-3 shadow">
                      <div className="flex items-center gap-1.5 text-[11px] text-slate-500"><BrandIcon code="whatsapp" size={16} /> WhatsApp · 🇺🇸</div>
                      <div className="font-mono text-sm font-bold">+1 555 482 9136</div>
                    </div>
                    <div className="animate-pop rounded-xl p-3 text-white" style={{ background: "linear-gradient(135deg,#3b82ff,#1747d6)", animationDelay: "1s" }}>
                      <div className="text-[11px] opacity-80">Code reçu</div>
                      <div className="font-mono text-2xl font-extrabold tracking-widest">482 915</div>
                    </div>
                    <div className="mt-auto rounded-xl bg-white p-3 text-center text-xs font-semibold text-brand shadow">Copier le code</div>
                  </div>
                </div>
              </div>

              <div className="absolute -left-2 top-16 animate-float-slow rounded-2xl bg-white px-4 py-3 text-sm font-semibold shadow-xl" style={{ boxShadow: "0 20px 40px -12px rgba(37,99,255,.45)" }}><BrandIcon code="instagram" size={24} className="mr-2 inline-block align-middle" />Instagram</div>
              <div className="absolute -right-2 top-40 animate-float rounded-2xl bg-white px-4 py-3 text-sm font-semibold" style={{ boxShadow: "0 20px 40px -12px rgba(37,99,255,.45)" }}><BrandIcon code="telegram" size={24} className="mr-2 inline-block align-middle" />Telegram</div>
              <div className="absolute bottom-24 left-0 animate-float rounded-2xl bg-white px-4 py-3 text-sm font-semibold" style={{ boxShadow: "0 20px 40px -12px rgba(37,99,255,.45)", animationDelay: "-3s" }}><BrandIcon code="tiktok" size={24} className="mr-2 inline-block align-middle" />TikTok</div>
              <div className="absolute bottom-10 right-4 animate-float-slow rounded-2xl bg-white px-4 py-3 text-sm font-semibold" style={{ boxShadow: "0 20px 40px -12px rgba(37,99,255,.45)", animationDelay: "-2s" }}>⚡ Livraison instantanée</div>
            </div>
          </div>
        </section>

        {/* BANDEAU DÉFILANT */}
        <section className="border-y border-brand/10 bg-white/70 py-4 backdrop-blur">
          <div className="flex w-max animate-marquee gap-10 whitespace-nowrap text-lg font-semibold text-slate-500">
            {[...SERVICES, ...SERVICES, ...SERVICES, ...SERVICES].map((s, i) => (
              <span key={i} className="flex items-center gap-2"><BrandIcon code={s.code} size={26} />{s.name}</span>
            ))}
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="mx-auto max-w-6xl px-4 py-20">
          <div className="text-center">
            <span className="chip">Services</span>
            <h2 className="section-title mt-3">Tous vos réseaux, <span className="glow-text">un seul endroit</span></h2>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {SERVICES.map((s) => (
              <Tilt key={s.code} className="card text-center">
                <BrandIcon code={s.code} size={56} className="mx-auto drop-shadow-md" />
                <div className="mt-3 font-bold">{s.name}</div>
                <div className="mt-1 text-sm text-slate-500">dès <span className="font-bold text-brand">{priceXof(s.code)} FCFA</span></div>
              </Tilt>
            ))}
          </div>
        </section>

        {/* COMMENT ÇA MARCHE */}
        <section id="comment" className="bg-gradient-to-b from-transparent via-brand-light/60 to-transparent py-20">
          <div className="mx-auto max-w-6xl px-4">
            <div className="text-center">
              <span className="chip">Simple</span>
              <h2 className="section-title mt-3">Trois étapes, <span className="glow-text">c'est tout</span></h2>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {STEPS.map((s) => (
                <Tilt key={s.n} className="card">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl text-xl font-extrabold text-white" style={{ background: "linear-gradient(135deg,#3b82ff,#1747d6)", boxShadow: "0 12px 28px -6px rgba(37,99,255,.7)" }}>{s.n}</div>
                  <h3 className="mt-4 text-lg font-bold">{s.t}</h3>
                  <p className="mt-2 text-slate-600">{s.d}</p>
                </Tilt>
              ))}
            </div>
          </div>
        </section>

        {/* AVANTAGES */}
        <section className="mx-auto max-w-6xl px-4 py-20">
          <div className="text-center">
            <span className="chip">Pourquoi CodeNum</span>
            <h2 className="section-title mt-3">Pensé pour <span className="glow-text">aller vite</span></h2>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <Tilt key={f.t} className="card">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-light text-2xl">{f.i}</div>
                <h3 className="mt-4 font-bold">{f.t}</h3>
                <p className="mt-1 text-sm text-slate-600">{f.d}</p>
              </Tilt>
            ))}
          </div>
        </section>

        {/* TARIFS */}
        <section id="tarifs" className="mx-auto max-w-4xl px-4 py-16">
          <div className="text-center">
            <span className="chip">Tarifs</span>
            <h2 className="section-title mt-3">Payez uniquement <span className="glow-text">ce que vous utilisez</span></h2>
            <p className="mt-3 text-slate-600">Pas d'abonnement. Pays disponibles : {COUNTRIES.map((c) => `${c.flag} ${c.name}`).join(" · ")}</p>
          </div>
          <div className="card mt-8 overflow-hidden !p-0">
            {SERVICES.map((s, i) => (
              <div key={s.code} className={`flex items-center justify-between px-6 py-4 ${i % 2 ? "bg-brand-light/40" : ""}`}>
                <span className="flex items-center gap-3 font-semibold"><BrandIcon code={s.code} size={28} />{s.name}</span>
                <span className="font-extrabold text-brand">{priceXof(s.code)} FCFA</span>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto max-w-3xl px-4 py-16">
          <div className="text-center">
            <span className="chip">FAQ</span>
            <h2 className="section-title mt-3">Questions fréquentes</h2>
          </div>
          <div className="mt-8 space-y-3">
            {FAQ.map(([q, a]) => (
              <details key={q} className="card group cursor-pointer !py-4">
                <summary className="flex list-none items-center justify-between font-semibold">
                  {q}<span className="ml-4 text-brand transition group-open:rotate-45">＋</span>
                </summary>
                <p className="mt-3 text-slate-600">{a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-5xl px-4 pb-10">
          <div className="relative overflow-hidden rounded-3xl p-10 text-center text-white sm:p-14"
            style={{ background: "linear-gradient(135deg,#3b82ff,#1747d6)", boxShadow: "0 40px 80px -30px rgba(37,99,255,.8)" }}>
            <div className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 animate-orb rounded-full bg-white/20 blur-2xl" />
            <h2 className="relative text-3xl font-extrabold sm:text-4xl">Prêt à recevoir votre premier code ?</h2>
            <p className="relative mx-auto mt-3 max-w-xl text-white/85">Créez votre compte gratuitement et rechargez à partir de 500 FCFA.</p>
            <Link href="/signup" className="relative mt-7 inline-flex rounded-xl bg-white px-8 py-3.5 text-lg font-bold text-brand transition hover:-translate-y-0.5"
              style={{ boxShadow: "0 0 40px rgba(255,255,255,.55), 0 16px 40px -10px rgba(0,0,0,.35)" }}>Créer mon compte</Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
