import { NextResponse } from "next/server";
import { requireUser, supabaseAdmin } from "@/lib/supabase";
import { createPayment } from "@/lib/fedapay";

export async function POST(req: Request) {
  const user = await requireUser();
  if (!user) return NextResponse.json({ error: "Non connecté" }, { status: 401 });

  const { amount } = await req.json().catch(() => ({}));
  const n = Math.floor(Number(amount));
  if (!Number.isFinite(n) || n < 500 || n > 200000)
    return NextResponse.json({ error: "Montant entre 500 et 200 000 FCFA" }, { status: 400 });

  const db = supabaseAdmin();
  const { data: tx } = await db.from("transactions").insert({ user_id: user.id, amount_xof: n }).select("id").single();

  try {
    const site = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
    const pay = await createPayment(n, user.email!, `${site}/api/payments/webhook`);
    await db.from("transactions").update({ provider_ref: pay.ref }).eq("id", tx!.id);
    return NextResponse.json({ url: pay.url });
  } catch (e) {
    console.error("payment", e);
    await db.from("transactions").update({ status: "failed" }).eq("id", tx!.id);
    return NextResponse.json({ error: "Paiement indisponible, réessayez." }, { status: 502 });
  }
}
