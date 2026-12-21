"use client";
import { useEffect, useState } from "react";
import { fcfa, useMe } from "@/components/dash/DashContext";

type Tx = { id: string; amount_xof: number; status: "pending" | "approved" | "failed"; created_at: string };
const PRESETS = [500, 1000, 2000, 5000, 10000, 25000];
const ST = {
  approved: { t: "Payé", c: "bg-emerald-100 text-emerald-700" },
  pending: { t: "En attente", c: "bg-amber-100 text-amber-700" },
  failed: { t: "Échoué", c: "bg-red-100 text-red-700" },
};

export default function Recharge() {
  const { me, refresh } = useMe();
  const [amount, setAmount] = useState(2000);
  const [txs, setTxs] = useState<Tx[]>([]);
  const [msg, setMsg] = useState("");
  const [paid, setPaid] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    setPaid(new URLSearchParams(window.location.search).get("paid") === "1");
    fetch("/api/transactions", { cache: "no-store" }).then((r) => r.json()).then((d) => setTxs(d.transactions ?? []));
    refresh();
  }, [refresh]);

  async function pay() {
    setBusy(true); setMsg("");
    const r = await fetch("/api/payments", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ amount }) });
    const d = await r.json();
    if (r.ok) window.location.href = d.url; else { setMsg(d.error); setBusy(false); }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold">Recharger mon solde</h1>
      {paid && <div className="rounded-xl bg-emerald-50 p-4 text-emerald-800">Merci ! Votre paiement est en cours de vérification, le solde sera crédité dans quelques instants.</div>}

      <div className="grid gap-6 md:grid-cols-5">
        <section className="card space-y-5 md:col-span-3">
          <div>
            <div className="text-sm text-slate-500">Solde actuel</div>
            <div className="text-3xl font-extrabold glow-text">{me ? fcfa(me.balance) : "…"}</div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {PRESETS.map((p) => (
              <button key={p} onClick={() => setAmount(p)}
                className={`rounded-xl border py-3 font-bold transition ${amount === p ? "border-brand bg-brand-light text-brand" : "border-slate-200 bg-white hover:border-brand/40"}`}
                style={amount === p ? { boxShadow: "0 10px 26px -10px rgba(37,99,255,.7)" } : undefined}>
                {p.toLocaleString("fr-FR")}
              </button>
            ))}
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Autre montant (FCFA)</label>
            <input className="input" type="number" min={500} max={200000} step={100} value={amount} onChange={(e) => setAmount(Number(e.target.value))} />
          </div>
          {msg && <p className="text-sm text-red-600">{msg}</p>}
          <button className="btn btn-lg w-full" onClick={pay} disabled={busy || amount < 500}>
            {busy ? "Redirection…" : `Payer ${fcfa(amount || 0)} par Mobile Money`}
          </button>
          <p className="text-center text-xs text-slate-500">Paiement sécurisé par FedaPay · MTN, Moov, Celtiis · minimum 500 FCFA</p>
        </section>

        <section className="card md:col-span-2">
          <h2 className="mb-3 font-bold">Historique des recharges</h2>
          {txs.length === 0 && <p className="text-sm text-slate-500">Aucune recharge pour l'instant.</p>}
          <ul className="divide-y divide-slate-100">
            {txs.map((t) => (
              <li key={t.id} className="flex items-center justify-between py-3">
                <div>
                  <div className="font-bold">{fcfa(t.amount_xof)}</div>
                  <div className="text-xs text-slate-500">{new Date(t.created_at).toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "short" })}</div>
                </div>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${ST[t.status].c}`}>{ST[t.status].t}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
