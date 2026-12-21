import { NextResponse } from "next/server";
import { requireUser, supabaseAdmin } from "@/lib/supabase";

export async function PATCH(req: Request) {
  const user = await requireUser();
  if (!user) return NextResponse.json({ error: "Non connecté" }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  const full_name = String(body.fullName ?? "").trim().slice(0, 80);
  const phone = String(body.phone ?? "").trim().slice(0, 25);
  if (phone && !/^[+0-9 ()-]{6,25}$/.test(phone))
    return NextResponse.json({ error: "Numéro de téléphone invalide" }, { status: 400 });

  const { error } = await supabaseAdmin().from("profiles").update({ full_name, phone }).eq("id", user.id);
  if (error) return NextResponse.json({ error: "Enregistrement impossible" }, { status: 500 });
  return NextResponse.json({ ok: true });
}
