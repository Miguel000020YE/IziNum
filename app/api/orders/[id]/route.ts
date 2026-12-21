import { NextResponse } from "next/server";
import { requireUser, supabaseAdmin } from "@/lib/supabase";
import { getProvider } from "@/lib/provider";

export const dynamic = "force-dynamic";

// Interrogé toutes les ~4 s par le tableau de bord
export async function GET(_: Request, { params }: { params: { id: string } }) {
  const user = await requireUser();
  if (!user) return NextResponse.json({ error: "Non connecté" }, { status: 401 });

  const db = supabaseAdmin();
  const { data: order } = await db.from("orders").select("*").eq("id", params.id).eq("user_id", user.id).single();
  if (!order) return NextResponse.json({ error: "Introuvable" }, { status: 404 });
  if (order.status !== "waiting") return NextResponse.json({ status: order.status, code: order.sms_code });

  const provider = getProvider();
  let st = await provider.status(order.provider_id);
  if (st.status === "waiting" && new Date(order.expires_at) < new Date()) st = { status: "expired" };
  if (st.status === "waiting") return NextResponse.json({ status: "waiting" });

  // Transition unique (waiting -> final) : garantit un seul remboursement
  const { data: changed } = await db
    .from("orders")
    .update({ status: st.status, sms_code: st.code ?? null, sms_text: st.text ?? null })
    .eq("id", order.id)
    .eq("status", "waiting")
    .select("id");

  if (changed?.length && st.status !== "received") {
    await db.rpc("credit_balance", { p_user: user.id, p_amount: order.price_xof });
  }
  return NextResponse.json({ status: st.status, code: st.code ?? null });
}
