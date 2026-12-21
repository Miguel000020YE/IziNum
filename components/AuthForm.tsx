"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase-browser";
import Logo from "./Logo";

export default function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [accept, setAccept] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true); setError(""); setInfo("");
    const sb = supabaseBrowser();
    if (mode === "signup") {
      const { data, error } = await sb.auth.signUp({ email, password });
      if (error) setError(error.message);
      else if (!data.session) setInfo("Compte créé ! Vérifiez votre e-mail pour confirmer, puis connectez-vous.");
      else router.push("/dashboard");
    } else {
      const { error } = await sb.auth.signInWithPassword({ email, password });
      if (error) setError("E-mail ou mot de passe incorrect.");
      else { router.push("/dashboard"); router.refresh(); }
    }
    setLoading(false);
  }

  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden px-4 py-10">
      <div className="grid-bg pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -left-20 top-10 h-72 w-72 animate-orb rounded-full bg-brand/25 blur-3xl" />
      <div className="pointer-events-none absolute -right-10 bottom-0 h-80 w-80 animate-orb rounded-full bg-brand-sky/30 blur-3xl" style={{ animationDelay: "-5s" }} />

      <div className="relative w-full max-w-md">
        <div className="mb-6 flex justify-center"><Logo /></div>
        <form onSubmit={submit} className="card space-y-4 !p-8">
          <div>
            <h1 className="text-2xl font-extrabold">{mode === "signup" ? "Créer votre compte" : "Bon retour 👋"}</h1>
            <p className="mt-1 text-sm text-slate-500">{mode === "signup" ? "Gratuit, sans abonnement." : "Connectez-vous à votre tableau de bord."}</p>
          </div>
          <input className="input" type="email" required placeholder="Adresse e-mail" value={email} onChange={(e) => setEmail(e.target.value)} />
          <input className="input" type="password" required minLength={8} placeholder="Mot de passe (8+ caractères)" value={password} onChange={(e) => setPassword(e.target.value)} />
          {mode === "signup" && (
            <label className="flex items-start gap-2 text-sm text-slate-600">
              <input type="checkbox" required checked={accept} onChange={(e) => setAccept(e.target.checked)} className="mt-1" />
              <span>J'ai 18 ans ou plus et j'accepte les <Link href="/cgu" className="text-brand underline">CGU</Link> et la <Link href="/confidentialite" className="text-brand underline">politique de confidentialité</Link>.</span>
            </label>
          )}
          {error && <p className="text-sm text-red-600">{error}</p>}
          {info && <p className="text-sm text-emerald-600">{info}</p>}
          <button className="btn btn-lg w-full" disabled={loading}>{loading ? "…" : mode === "signup" ? "Créer mon compte" : "Se connecter"}</button>
          <p className="text-center text-sm text-slate-600">
            {mode === "signup" ? <>Déjà inscrit ? <Link className="font-semibold text-brand" href="/login">Connexion</Link></> : <>Pas encore de compte ? <Link className="font-semibold text-brand" href="/signup">Inscription</Link></>}
          </p>
        </form>
      </div>
    </main>
  );
}
