"use client";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export type Service = { code: string; name: string; emoji: string; price: number };
export type Country = { code: string; name: string; flag: string };
export type Me = {
  email: string; fullName: string; phone: string; createdAt: string; balance: number;
  stats: { total: number; received: number; spent: number; successRate: number | null; topService: string | null };
  services: Service[]; countries: Country[];
};

const Ctx = createContext<{ me: Me | null; refresh: () => Promise<void> }>({ me: null, refresh: async () => {} });
export const useMe = () => useContext(Ctx);

export function DashProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [me, setMe] = useState<Me | null>(null);

  const refresh = useCallback(async () => {
    const r = await fetch("/api/me", { cache: "no-store" });
    if (r.status === 401) return router.push("/login");
    if (r.ok) setMe(await r.json());
  }, [router]);

  useEffect(() => { refresh(); }, [refresh]);
  return <Ctx.Provider value={{ me, refresh }}>{children}</Ctx.Provider>;
}

export const fcfa = (n: number) => `${n.toLocaleString("fr-FR")} FCFA`;
export const displayName = (me: Me | null) => me?.fullName?.split(" ")[0] || me?.email?.split("@")[0] || "";
