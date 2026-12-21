import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";
import { fetchTransaction } from "@/lib/fedapay";

export const dynamic = "force-dynamic";

// Crédite le solde une seule fois, après vérification directe auprès de FedaPay.
async function settle(ref: string) {
  const db = supabaseAdmin();
  const { data: tx } = await db.from("transactions").select("*").eq("provider_ref", ref).single();
  if (!tx || tx.status !== "pending") return;

  const remote = await fetchTransaction(ref);
  if (remote.status === "approved" && remote.amount === tx.amount_xof) {
    const { data: changed } = await db
      .from("transactions").update({ status: "approved" })
      .eq("id", tx.id).eq("status", "pending").select("id");
    if (changed?.length) await db.rpc("credit_balance", { p_user: tx.user_id, p_amount: tx.amount_xof });
  } else if (["declined", "canceled", "refunded"].includes(remote.status)) {
    await db.from("transactions").update({ status: "failed" }).eq("id", tx.id).eq("status", "pending");
  }
}

// Webhook serveur à serveur configuré dans le tableau de bord FedaPay
export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const ref = body?.entity?.id ?? body?.id;
  if (ref) await settle(String(ref)).catch((e) => console.error("webhook", e));
  return NextResponse.json({ ok: true });
}

// Retour du client après paiement (callback_url)
export async function GET(req: Request) {
  const url = new URL(req.url);
  const ref = url.searchParams.get("id");
  if (ref) await settle(ref).catch((e) => console.error("callback", e));
  return NextResponse.redirect(new URL("/dashboard/recharge?paid=1", url.origin));
}
