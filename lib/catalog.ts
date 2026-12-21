// Catalogue affiché aux clients. "code" = identifiant chez le fournisseur (5sim).
export const SERVICES = [
  { code: "whatsapp", name: "WhatsApp", emoji: "💬", baseUsd: 0.35 },
  { code: "telegram", name: "Telegram", emoji: "✈️", baseUsd: 0.3 },
  { code: "instagram", name: "Instagram", emoji: "📸", baseUsd: 0.25 },
  { code: "facebook", name: "Facebook", emoji: "📘", baseUsd: 0.2 },
  { code: "tiktok", name: "TikTok", emoji: "🎵", baseUsd: 0.25 },
  { code: "snapchat", name: "Snapchat", emoji: "👻", baseUsd: 0.25 },
  { code: "twitter", name: "X (Twitter)", emoji: "𝕏", baseUsd: 0.3 },
  { code: "google", name: "Google / Gmail", emoji: "🔎", baseUsd: 0.25 },
] as const;

export const COUNTRIES = [
  { code: "russia", name: "Russie", flag: "🇷🇺" },
  { code: "england", name: "Royaume-Uni", flag: "🇬🇧" },
  { code: "usa", name: "États-Unis", flag: "🇺🇸" },
  { code: "france", name: "France", flag: "🇫🇷" },
  { code: "indonesia", name: "Indonésie", flag: "🇮🇩" },
] as const;

export function priceXof(serviceCode: string): number | null {
  const s = SERVICES.find((x) => x.code === serviceCode);
  if (!s) return null;
  const rate = Number(process.env.USD_TO_XOF ?? 620);
  const margin = Number(process.env.PRICE_MARGIN ?? 1.5);
  // arrondi au multiple de 25 FCFA supérieur
  return Math.ceil((s.baseUsd * rate * margin) / 25) * 25;
}

export const isValidCombo = (service: string, country: string) =>
  SERVICES.some((s) => s.code === service) && COUNTRIES.some((c) => c.code === country);
