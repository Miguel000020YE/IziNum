import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

const hits = new Map<string, number[]>(); // limitation simple : 3 messages / heure / IP (par instance)

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  if (body.website) return NextResponse.json({ ok: true }); // robot détecté

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 3_600_000);
  if (recent.length >= 3) return NextResponse.json({ error: "Trop de messages, réessayez plus tard." }, { status: 429 });
  hits.set(ip, [...recent, now]);

  const name = String(body.name ?? "").trim().slice(0, 80);
  const email = String(body.email ?? "").trim().slice(0, 120);
  const subject = String(body.subject ?? "").trim().slice(0, 80);
  const message = String(body.message ?? "").trim().slice(0, 3000);
  if (!name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || message.length < 10)
    return NextResponse.json({ error: "Veuillez remplir correctement tous les champs." }, { status: 400 });

  const { error } = await supabaseAdmin().from("contact_messages").insert({ name, email, subject, message });
  if (error) return NextResponse.json({ error: "Envoi impossible, réessayez." }, { status: 500 });
  return NextResponse.json({ ok: true });
}
