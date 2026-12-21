import { NextResponse } from "next/server";
import { requireUser, supabaseAdmin } from "@/lib/supabase";
import { SERVICES, COUNTRIES, priceXof } from "@/lib/catalog";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await requireUser();
  if (!user) return NextResponse.json({ error: "Non connecté" }, { status: 401 });
  const db = supabaseAdmin();

  const [{ data: p }, { data: orders }] = await Promise.all([
    db.from("profiles").select("email,full_name,phone,balance_xof,created_at").eq("id", user.id).single(),
    db.from("orders").select("service,status,price_xof").eq("user_id", user.id),
  ]);

  const list = orders ?? [];
  const received = list.filter((o) => o.status === "received");
  const counts: Record<string, number> = {};
  received.forEach((o) => (counts[o.service] = (counts[o.service] ?? 0) + 1));
  const top = Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;

  return NextResponse.json({
    email: p?.email,
    fullName: p?.full_name ?? "",
    phone: p?.phone ?? "",
    createdAt: p?.created_at,
    balance: p?.balance_xof ?? 0,
    stats: {
      total: list.length,
      received: received.length,
      spent: received.reduce((s, o) => s + o.price_xof, 0),
      successRate: list.filter((o) => o.status !== "waiting").length
        ? Math.round((received.length / list.filter((o) => o.status !== "waiting").length) * 100)
        : null,
      topService: top,
    },
    services: SERVICES.map((s) => ({ ...s, price: priceXof(s.code) })),
    countries: COUNTRIES,
  });
}
