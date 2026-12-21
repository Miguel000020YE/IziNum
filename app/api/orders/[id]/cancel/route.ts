import { NextResponse } from "next/server";
import { requireUser, supabaseAdmin } from "@/lib/supabase";
import { getProvider } from "@/lib/provider";

export async function POST(_: Request, { params }: { params: { id: string } }) {
  const user = await requireUser();
  if (!user) return NextResponse.json({ error: "Non connecté" }, { status: 401 });

  const db = supabaseAdmin();
  const { data: order } = await db.from("orders").select("*").eq("id", params.id).eq("user_id", user.id).single();
  if (!order) return NextResponse.json({ error: "Introuvable" }, { status: 404 });
  if (order.status !== "waiting") return NextResponse.json({ error: "Commande déjà clôturée" }, { status: 409 });

  // Si un SMS est arrivé entre-temps, l'annulation est refusée (pas de remboursement)
  const st = await getProvider().status(order.provider_id);
  if (st.status === "received") {
    await db.from("orders").update({ status: "received", sms_code: st.code, sms_text: st.text }).eq("id", order.id).eq("status", "waiting");
    return NextResponse.json({ error: "Un code est déjà arrivé", code: st.code }, { status: 409 });
  }

  try { await getProvider().cancel(order.provider_id); } catch (e) { console.error("cancel", e); }

  const { data: changed } = await db.from("orders").update({ status: "canceled" }).eq("id", order.id).eq("status", "waiting").select("id");
  if (changed?.length) await db.rpc("credit_balance", { p_user: user.id, p_amount: order.price_xof });
  return NextResponse.json({ status: "canceled" });
}
