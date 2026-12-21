"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Logo from "@/components/Logo";
import { supabaseBrowser } from "@/lib/supabase-browser";
import { fcfa, useMe, displayName } from "./DashContext";

const NAV = [
  { href: "/dashboard", label: "Accueil", icon: "🏠" },
  { href: "/dashboard/numeros", label: "Mes numéros", icon: "📱" },
  { href: "/dashboard/recharge", label: "Recharge", icon: "💳" },
  { href: "/dashboard/profil", label: "Profil", icon: "👤" },
];

export default function DashShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const router = useRouter();
  const { me } = useMe();

  async function logout() {
    await supabaseBrowser().auth.signOut();
    router.push("/"); router.refresh();
  }

  const initial = (displayName(me)[0] ?? "?").toUpperCase();

  return (
    <div className="min-h-screen lg:flex">
      {/* Sidebar (bureau) */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-white bg-white/70 p-5 backdrop-blur-xl lg:flex"
        style={{ boxShadow: "20px 0 60px -30px rgba(37,99,255,.35)" }}>
        <Logo href="/dashboard" />
        <nav className="mt-8 space-y-1.5">
          {NAV.map((n) => {
            const active = n.href === "/dashboard" ? path === n.href : path.startsWith(n.href);
            return (
              <Link key={n.href} href={n.href}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 font-semibold transition ${active ? "text-white" : "text-slate-600 hover:bg-brand-light hover:text-brand"}`}
                style={active ? { background: "linear-gradient(135deg,#3b82ff,#1747d6)", boxShadow: "0 10px 26px -6px rgba(37,99,255,.7)" } : undefined}>
                <span>{n.icon}</span>{n.label}
              </Link>
            );
          })}
        </nav>
        <div className="mt-auto space-y-3">
          <div className="rounded-2xl p-4 text-white" style={{ background: "linear-gradient(135deg,#3b82ff,#1747d6)", boxShadow: "0 16px 40px -12px rgba(37,99,255,.8)" }}>
            <div className="text-xs opacity-80">Solde disponible</div>
            <div className="text-xl font-extrabold">{me ? fcfa(me.balance) : "…"}</div>
            <Link href="/dashboard/recharge" className="mt-2 inline-block rounded-lg bg-white/20 px-3 py-1 text-xs font-semibold hover:bg-white/30">+ Recharger</Link>
          </div>
          <Link href="/contact" className="block px-2 text-sm text-slate-500 hover:text-brand">Besoin d'aide ?</Link>
          <button onClick={logout} className="w-full px-2 text-left text-sm text-slate-500 hover:text-red-600">Déconnexion</button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Barre supérieure */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-white bg-white/70 px-4 py-3 backdrop-blur-xl">
          <div className="lg:hidden"><Logo href="/dashboard" /></div>
          <div className="hidden text-sm text-slate-500 lg:block">{me?.email}</div>
          <div className="flex items-center gap-3">
            <Link href="/dashboard/recharge" className="rounded-full bg-brand-light px-3 py-1.5 text-sm font-bold text-brand lg:hidden">{me ? fcfa(me.balance) : "…"}</Link>
            <Link href="/dashboard/profil" className="grid h-10 w-10 place-items-center rounded-full font-bold text-white"
              style={{ background: "linear-gradient(135deg,#3b82ff,#1747d6)", boxShadow: "0 8px 20px -4px rgba(37,99,255,.7)" }}>{initial}</Link>
          </div>
        </header>

        <main className="mx-auto w-full max-w-5xl flex-1 px-4 pb-28 pt-6 lg:pb-10">{children}</main>

        {/* Navigation mobile en bas */}
        <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-white bg-white/85 backdrop-blur-xl lg:hidden">
          {NAV.map((n) => {
            const active = n.href === "/dashboard" ? path === n.href : path.startsWith(n.href);
            return (
              <Link key={n.href} href={n.href} className={`flex flex-col items-center gap-0.5 py-2.5 text-xs font-semibold ${active ? "text-brand" : "text-slate-500"}`}>
                <span className="text-xl">{n.icon}</span>{n.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
