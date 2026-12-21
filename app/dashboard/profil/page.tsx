"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useMe } from "@/components/dash/DashContext";
import { supabaseBrowser } from "@/lib/supabase-browser";

export default function Profil() {
  const { me, refresh } = useMe();
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [pwd, setPwd] = useState("");
  const [msg, setMsg] = useState<{ ok: boolean; t: string } | null>(null);
  const [pmsg, setPmsg] = useState<{ ok: boolean; t: string } | null>(null);

  useEffect(() => { if (me) { setFullName(me.fullName); setPhone(me.phone); } }, [me]);
  if (!me) return <div className="py-20 text-center text-slate-500">Chargement…</div>;

  async function save(e: React.FormEvent) {
    e.preventDefault(); setMsg(null);
    const r = await fetch("/api/profile", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ fullName, phone }) });
    const d = await r.json();
    setMsg(r.ok ? { ok: true, t: "Profil enregistré ✓" } : { ok: false, t: d.error });
    if (r.ok) refresh();
  }

  async function changePwd(e: React.FormEvent) {
    e.preventDefault(); setPmsg(null);
    const { error } = await supabaseBrowser().auth.updateUser({ password: pwd });
    setPmsg(error ? { ok: false, t: error.message } : { ok: true, t: "Mot de passe modifié ✓" });
    if (!error) setPwd("");
  }

  async function logout() { await supabaseBrowser().auth.signOut(); router.push("/"); router.refresh(); }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold">Mon profil</h1>

      <form onSubmit={save} className="card space-y-4">
        <h2 className="font-bold">Informations personnelles</h2>
        <div><label className="mb-1 block text-sm font-medium">E-mail</label><input className="input bg-slate-50" value={me.email} disabled /></div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div><label className="mb-1 block text-sm font-medium">Nom complet</label><input className="input" value={fullName} onChange={(e) => setFullName(e.target.value)} maxLength={80} placeholder="Votre nom" /></div>
          <div><label className="mb-1 block text-sm font-medium">Téléphone</label><input className="input" value={phone} onChange={(e) => setPhone(e.target.value)} maxLength={25} placeholder="+229 …" /></div>
        </div>
        {msg && <p className={`text-sm ${msg.ok ? "text-emerald-600" : "text-red-600"}`}>{msg.t}</p>}
        <button className="btn">Enregistrer</button>
      </form>

      <form onSubmit={changePwd} className="card space-y-4">
        <h2 className="font-bold">Mot de passe</h2>
        <input className="input" type="password" minLength={8} required value={pwd} onChange={(e) => setPwd(e.target.value)} placeholder="Nouveau mot de passe (8+ caractères)" />
        {pmsg && <p className={`text-sm ${pmsg.ok ? "text-emerald-600" : "text-red-600"}`}>{pmsg.t}</p>}
        <button className="btn-ghost">Modifier le mot de passe</button>
      </form>

      <section className="card flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="font-bold">Membre depuis</div>
          <div className="text-sm text-slate-500">{new Date(me.createdAt).toLocaleDateString("fr-FR", { dateStyle: "long" })}</div>
        </div>
        <button onClick={logout} className="btn-ghost !border-red-200 !text-red-600">Se déconnecter</button>
      </section>
    </div>
  );
}
