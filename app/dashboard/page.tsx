"use client";
import Link from "next/link";
import BrandIcon from "@/components/BrandIcon";
import { fcfa, displayName, useMe } from "@/components/dash/DashContext";
import { useOrders } from "@/components/dash/useOrders";
import OrderCard from "@/components/dash/OrderCard";
import Tilt from "@/components/Tilt";

function greeting() {
  const h = new Date().getHours();
  return h < 12 ? "Bonjour" : h < 18 ? "Bon après-midi" : "Bonsoir";
}

export default function Home() {
  const { me } = useMe();
  const { orders, loaded, cancel } = useOrders();
  if (!me) return <div className="py-20 text-center text-slate-500">Chargement…</div>;

  const waiting = orders.filter((o) => o.status === "waiting");
  const recent = orders.filter((o) => o.status !== "waiting").slice(0, 4);
  const top = me.services.find((s) => s.code === me.stats.topService);

  const stats = [
    { l: "Numéros commandés", v: me.stats.total, i: "📱" },
    { l: "Codes reçus", v: me.stats.received, i: "✅" },
    { l: "Taux de réussite", v: me.stats.successRate === null ? "—" : `${me.stats.successRate} %`, i: "🎯" },
    { l: "Total dépensé", v: fcfa(me.stats.spent), i: "💸" },
  ];

  return (
    <div className="space-y-6">
      {/* Bandeau personnalisé */}
      <section className="relative overflow-hidden rounded-3xl p-6 text-white sm:p-8"
        style={{ background: "linear-gradient(135deg,#3b82ff,#1747d6)", boxShadow: "0 30px 60px -28px rgba(37,99,255,.85)" }}>
        <div className="pointer-events-none absolute -right-10 -top-16 h-56 w-56 animate-orb rounded-full bg-white/20 blur-2xl" />
        <div className="relative flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-white/80">{greeting()},</p>
            <h1 className="text-3xl font-extrabold capitalize">{displayName(me)} 👋</h1>
            <p className="mt-1 text-sm text-white/80">
              {top ? `Votre service préféré : ${top.name}` : "Prêt à recevoir votre premier code ?"}
            </p>
          </div>
          <div className="text-right">
            <div className="text-xs text-white/80">Solde disponible</div>
            <div className="text-3xl font-extrabold">{fcfa(me.balance)}</div>
            <Link href="/dashboard/recharge" className="mt-2 inline-flex rounded-xl bg-white px-4 py-2 text-sm font-bold text-brand"
              style={{ boxShadow: "0 0 30px rgba(255,255,255,.5)" }}>+ Recharger</Link>
          </div>
        </div>
      </section>

      {/* Statistiques */}
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <Tilt key={s.l} className="card !p-4">
            <div className="text-2xl">{s.i}</div>
            <div className="mt-2 text-2xl font-extrabold">{s.v}</div>
            <div className="text-xs text-slate-500">{s.l}</div>
          </Tilt>
        ))}
      </section>

      {/* Accès rapide */}
      <section>
        <h2 className="mb-3 font-bold">Obtenir un numéro</h2>
        <div className="grid grid-cols-4 gap-3 sm:grid-cols-8">
          {me.services.map((s) => (
            <Link key={s.code} href={`/dashboard/numeros?service=${s.code}`}
              className="card flex flex-col items-center !p-3 text-center transition hover:-translate-y-1"
              title={`${s.name} — ${s.price} FCFA`}>
              <BrandIcon code={s.code} size={32} />
              <span className="mt-1 w-full truncate text-[11px] font-semibold">{s.name}</span>
              <span className="text-[10px] text-brand">{s.price} F</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Numéros actifs */}
      {waiting.length > 0 && (
        <section className="space-y-3">
          <h2 className="font-bold">En cours</h2>
          {waiting.map((o) => <OrderCard key={o.id} o={o} onCancel={cancel} />)}
        </section>
      )}

      {/* Activité récente */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-bold">Activité récente</h2>
          <Link href="/dashboard/numeros" className="text-sm font-semibold text-brand">Tout voir →</Link>
        </div>
        {loaded && recent.length === 0 && waiting.length === 0 && (
          <div className="card text-center text-slate-500">Aucune activité pour l'instant. Choisissez un service ci-dessus pour commencer.</div>
        )}
        {recent.map((o) => <OrderCard key={o.id} o={o} />)}
      </section>
    </div>
  );
}
