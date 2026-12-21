"use client";
import { useEffect, useState } from "react";
import { useMe } from "./DashContext";
import type { Order } from "./useOrders";

const LABEL: Record<Order["status"], { t: string; c: string }> = {
  waiting: { t: "En attente du code", c: "bg-amber-100 text-amber-700" },
  received: { t: "Code reçu", c: "bg-emerald-100 text-emerald-700" },
  canceled: { t: "Annulé · remboursé", c: "bg-slate-100 text-slate-600" },
  expired: { t: "Expiré · remboursé", c: "bg-slate-100 text-slate-600" },
};

function Countdown({ to }: { to: string }) {
  const [left, setLeft] = useState(() => Math.max(0, Math.floor((new Date(to).getTime() - Date.now()) / 1000)));
  useEffect(() => {
    const t = setInterval(() => setLeft(Math.max(0, Math.floor((new Date(to).getTime() - Date.now()) / 1000))), 1000);
    return () => clearInterval(t);
  }, [to]);
  return <span className="font-mono">{Math.floor(left / 60)}:{String(left % 60).padStart(2, "0")}</span>;
}

export default function OrderCard({ o, onCancel }: { o: Order; onCancel?: (id: string) => void }) {
  const { me } = useMe();
  const [copied, setCopied] = useState("");
  const svc = me?.services.find((s) => s.code === o.service);
  const flag = me?.countries.find((c) => c.code === o.country)?.flag ?? "";
  const st = LABEL[o.status];

  function copy(v: string) { navigator.clipboard.writeText(v); setCopied(v); setTimeout(() => setCopied(""), 1500); }

  return (
    <div className="card flex flex-wrap items-center justify-between gap-4">
      <div className="flex items-center gap-4">
        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-light text-2xl">{svc?.emoji ?? "📱"}</div>
        <div>
          <div className="font-bold">{svc?.name ?? o.service} {flag}</div>
          <button onClick={() => copy(o.phone)} className="font-mono text-lg text-brand hover:underline" title="Copier le numéro">
            {o.phone} {copied === o.phone && <span className="text-xs text-emerald-600">copié ✓</span>}
          </button>
          <div className="mt-1 flex items-center gap-2 text-xs">
            <span className={`rounded-full px-2.5 py-0.5 font-semibold ${st.c}`}>{st.t}</span>
            {o.status === "waiting" && <span className="text-slate-500">expire dans <Countdown to={o.expires_at} /></span>}
          </div>
        </div>
      </div>
      <div className="text-right">
        {o.sms_code && (
          <button onClick={() => copy(o.sms_code!)} title="Copier le code"
            className="animate-pop rounded-xl px-5 py-2 font-mono text-2xl font-extrabold tracking-widest text-white"
            style={{ background: "linear-gradient(135deg,#3b82ff,#1747d6)", boxShadow: "0 10px 30px -6px rgba(37,99,255,.7)" }}>
            {o.sms_code}
          </button>
        )}
        {o.status === "waiting" && (
          <div>
            <div className="mb-2 flex items-center justify-end gap-2 text-sm text-slate-500">
              <span className="h-2 w-2 animate-ping rounded-full bg-brand" /> en écoute…
            </div>
            {onCancel && <button className="btn-ghost !px-4 !py-1.5 text-sm" onClick={() => onCancel(o.id)}>Annuler et rembourser</button>}
          </div>
        )}
        {o.status !== "waiting" && <div className="mt-1 text-xs text-slate-500">{o.price_xof} FCFA · {new Date(o.created_at).toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "short" })}</div>}
      </div>
    </div>
  );
}
