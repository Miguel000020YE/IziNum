import { NextResponse } from "next/server";
import { requireUser, supabaseAdmin } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await requireUser();
  if (!user) return NextResponse.json({ error: "Non connecté" }, { status: 401 });
  const { data } = await supabaseAdmin()
    .from("transactions")
    .select("id,amount_xof,status,created_at")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(30);
  return NextResponse.json({ transactions: data ?? [] });
}
