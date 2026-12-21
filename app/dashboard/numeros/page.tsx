"use client";
import { useEffect, useState } from "react";
import BrandIcon from "@/components/BrandIcon";
import Link from "next/link";
import { fcfa, useMe } from "@/components/dash/DashContext";
import { useOrders } from "@/components/dash/useOrders";
import OrderCard from "@/components/dash/OrderCard";

export default function Numeros() {
  const { me } = useMe();
  const { orders, loaded, buy, cancel } = useOrders();
  const [service, setService] = useState("whatsapp");
  const [country, setCountry] = useState("russia");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  // Présélection depuis l'accueil (?service=telegram)
  useEffect(() => {
    const s = new URLSearchParams(window.location.search).get("service");
    if (s) setService(s);
  }, []);

  if (!me) return <div className="py-20 text-center text-slate-500">Chargement…</div>;
  const svc = me.services.find((s) => s.code === service);
  const price = svc?.price ?? 0;
  const enough = me.balance >= price;

  async function submit() {
    setBusy(true); setMsg("");
    const err = await buy(service, country);
    if (err) setMsg(err);
    setBusy(false);
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold">Mes numéros</h1>

      <section className="card space-y-5">
        <div>
          <div className="mb-2 text-sm font-semibold text-slate-600">1. Choisissez le service</div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {me.services.map((s) => (
              <button key={s.code} onClick={() => setService(s.code)}
                className={`rounded-xl border p-3 text-left transition ${service === s.code ? "border-brand bg-brand-light" : "border-slate-200 bg-white hover:border-brand/40"}`}
                style={service === s.code ? { boxShadow: "0 10px 26px -10px rgba(37,99,255,.7)" } : undefined}>
                <BrandIcon code={s.code} size={30} />
                <div className="text-sm font-bold">{s.name}</div>
                <div className="text-xs text-brand">{s.price} FCFA</div>
              </button>
            ))}
          </div>
        </div>
        <div>
          <div className="mb-2 text-sm font-semibold text-slate-600">2. Choisissez le pays</div>
          <div className="flex flex-wrap gap-2">
            {me.countries.map((c) => (
              <button key={c.code} onClick={() => setCountry(c.code)}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${country === c.code ? "border-brand bg-brand text-white" : "border-slate-200 bg-white hover:border-brand/40"}`}
                style={country === c.code ? { boxShadow: "0 8px 22px -6px rgba(37,99,255,.7)" } : undefined}>
                {c.flag} {c.name}
              </button>
            ))}
          </div>
        </div>
        {msg && <div className="rounded-xl bg-amber-50 p-3 text-sm text-amber-800">{msg}</div>}
        {enough ? (
          <button className="btn btn-lg w-full" onClick={submit} disabled={busy}>
            {busy ? "Recherche d'un numéro…" : `Obtenir un numéro ${svc?.name ?? ""} · ${fcfa(price)}`}
          </button>
        ) : (
          <Link href="/dashboard/recharge" className="btn btn-lg w-full">Solde insuffisant : recharger mon compte</Link>
        )}
        <p className="text-center text-xs text-slate-500">Pas de code reçu ? Vous êtes remboursé automatiquement.</p>
      </section>

      <section className="space-y-3">
        <h2 className="font-bold">Historique</h2>
        {loaded && orders.length === 0 && <div className="card text-center text-slate-500">Aucune commande pour l'instant.</div>}
        {orders.map((o) => <OrderCard key={o.id} o={o} onCancel={cancel} />)}
      </section>
    </div>
  );
}
