"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { useMe } from "./DashContext";

export type Order = {
  id: string; service: string; country: string; phone: string; price_xof: number;
  status: "waiting" | "received" | "canceled" | "expired"; sms_code: string | null; created_at: string; expires_at: string;
};

// Charge les commandes et interroge celles en attente toutes les 4 s
export function useOrders() {
  const { refresh } = useMe();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loaded, setLoaded] = useState(false);
  const ref = useRef<Order[]>([]);
  ref.current = orders;

  const load = useCallback(async () => {
    const r = await fetch("/api/orders", { cache: "no-store" });
    if (r.ok) setOrders((await r.json()).orders);
    setLoaded(true);
  }, []);

  useEffect(() => { load(); }, [load]);

  useEffect(() => {
    const t = setInterval(async () => {
      const waiting = ref.current.filter((o) => o.status === "waiting");
      if (!waiting.length) return;
      await Promise.all(waiting.map((o) => fetch(`/api/orders/${o.id}`, { cache: "no-store" })));
      await load(); await refresh();
    }, 4000);
    return () => clearInterval(t);
  }, [load, refresh]);

  const buy = useCallback(async (service: string, country: string) => {
    const r = await fetch("/api/orders", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ service, country }) });
    const d = await r.json();
    await load(); await refresh();
    return r.ok ? null : (d.error as string);
  }, [load, refresh]);

  const cancel = useCallback(async (id: string) => {
    const r = await fetch(`/api/orders/${id}/cancel`, { method: "POST" });
    const d = r.ok ? null : ((await r.json()).error as string);
    await load(); await refresh();
    return d;
  }, [load, refresh]);

  return { orders, loaded, buy, cancel };
}
