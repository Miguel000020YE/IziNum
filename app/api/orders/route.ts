import { NextResponse } from "next/server";
import { requireUser, supabaseAdmin } from "@/lib/supabase";
import { getProvider } from "@/lib/provider";
import { isValidCombo, priceXof } from "@/lib/catalog";

export const dynamic = "force-dynamic";

// Liste des commandes de l'utilisateur
export async function GET() {
  const user = await requireUser();
  if (!user) return NextResponse.json({ error: "Non connecté" }, { status: 401 });
  const { data } = await supabaseAdmin()
    .from("orders")
    .select("id,service,country,phone,price_xof,status,sms_code,sms_text,created_at,expires_at")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(30);
  return NextResponse.json({ orders: data ?? [] });
}

// Achat d'un numéro
export async function POST(req: Request) {
  const user = await requireUser();
  if (!user) return NextResponse.json({ error: "Non connecté" }, { status: 401 });

  const { service, country } = await req.json().catch(() => ({}));
  if (!isValidCombo(service, country)) return NextResponse.json({ error: "Service ou pays invalide" }, { status: 400 });
  const price = priceXof(service)!;

  const db = supabaseAdmin();

  // Limite anti-abus : 5 numéros en attente maximum à la fois
  const { count } = await db
    .from("orders")
    .select("id", { count: "exact", head: true })
    .eq("user_id", user.id)
    .eq("status", "waiting");
  if ((count ?? 0) >= 5) return NextResponse.json({ error: "Trop de numéros en attente. Attendez ou annulez-en un." }, { status: 429 });

  // Débit atomique
  const { data: ok } = await db.rpc("debit_balance", { p_user: user.id, p_amount: price });
  if (!ok) return NextResponse.json({ error: "Solde insuffisant" }, { status: 402 });

  try {
    const bought = await getProvider().buy(service, country);
    const { data: order, error } = await db
      .from("orders")
      .insert({
        user_id: user.id,
        service,
        country,
        phone: bought.phone,
        provider_id: bought.providerId,
        price_xof: price,
        expires_at: bought.expiresAt.toISOString(),
      })
      .select("id,service,country,phone,price_xof,status,sms_code,expires_at,created_at")
      .single();
    if (error) throw error;
    return NextResponse.json({ order });
  } catch (e) {
    // Remboursement si le fournisseur n'a pas pu fournir de numéro
    await db.rpc("credit_balance", { p_user: user.id, p_amount: price });
    console.error("buy failed", e);
    return NextResponse.json({ error: "Aucun numéro disponible pour le moment. Vous n'avez pas été débité." }, { status: 502 });
  }
}
