"use client";
import { useState } from "react";

export default function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending"); setError("");
    const f = new FormData(e.currentTarget);
    const r = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(f.entries())),
    });
    if (r.ok) { setState("ok"); (e.target as HTMLFormElement).reset(); }
    else { setError((await r.json()).error ?? "Erreur"); setState("error"); }
  }

  if (state === "ok")
    return (
      <div className="card text-center">
        <div className="text-5xl">✅</div>
        <h3 className="mt-3 text-xl font-bold">Message envoyé</h3>
        <p className="mt-1 text-slate-600">Merci ! Nous vous répondons par e-mail dans les meilleurs délais.</p>
        <button className="btn-ghost mt-5" onClick={() => setState("idle")}>Envoyer un autre message</button>
      </div>
    );

  return (
    <form onSubmit={submit} className="card space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className="mb-1 block text-sm font-medium">Nom</label><input name="name" required maxLength={80} className="input" placeholder="Votre nom" /></div>
        <div><label className="mb-1 block text-sm font-medium">E-mail</label><input name="email" type="email" required maxLength={120} className="input" placeholder="vous@exemple.com" /></div>
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium">Sujet</label>
        <select name="subject" className="input" defaultValue="Question générale">
          <option>Question générale</option><option>Problème de paiement</option><option>Problème de numéro / code</option><option>Demande de remboursement</option><option>Suppression de compte</option><option>Partenariat</option>
        </select>
      </div>
      <div><label className="mb-1 block text-sm font-medium">Message</label><textarea name="message" required minLength={10} maxLength={3000} rows={6} className="input" placeholder="Décrivez votre demande…" /></div>
      {/* Champ piège anti-spam : invisible pour les humains */}
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" />
      {state === "error" && <p className="text-sm text-red-600">{error}</p>}
      <button className="btn btn-lg w-full" disabled={state === "sending"}>{state === "sending" ? "Envoi…" : "Envoyer le message"}</button>
    </form>
  );
}
