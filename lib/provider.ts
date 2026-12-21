// Couche d'abstraction du fournisseur de numéros temporaires.
export type Bought = { providerId: string; phone: string; expiresAt: Date };
export type Status = { status: "waiting" | "received" | "canceled" | "expired"; code?: string; text?: string };

export interface NumberProvider {
  buy(service: string, country: string): Promise<Bought>;
  status(providerId: string): Promise<Status>;
  cancel(providerId: string): Promise<void>;
}

/* ---------- Mock : pour tester sans fournisseur (le code arrive après ~15 s) ---------- */
const mockStore = new Map<string, number>();
const mock: NumberProvider = {
  async buy() {
    const id = "mock_" + Math.random().toString(36).slice(2, 10);
    mockStore.set(id, Date.now());
    const phone = "+1555" + Math.floor(1000000 + Math.random() * 8999999);
    return { providerId: id, phone, expiresAt: new Date(Date.now() + 15 * 60_000) };
  },
  async status(id) {
    const t = mockStore.get(id);
    if (t && Date.now() - t > 15_000) {
      const code = String(Math.floor(100000 + Math.random() * 899999));
      return { status: "received", code, text: `Votre code de vérification est ${code}` };
    }
    return { status: "waiting" };
  },
  async cancel(id) {
    mockStore.delete(id);
  },
};

/* ---------- 5sim (https://5sim.net/docs) ---------- */
const FIVESIM = "https://5sim.net/v1/user";
async function fs(path: string) {
  const res = await fetch(FIVESIM + path, {
    headers: { Authorization: `Bearer ${process.env.FIVESIM_API_KEY}`, Accept: "application/json" },
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`5sim ${res.status}: ${await res.text()}`);
  return res.json();
}
const fivesim: NumberProvider = {
  async buy(service, country) {
    const d = await fs(`/buy/activation/${country}/any/${service}`);
    return { providerId: String(d.id), phone: d.phone, expiresAt: new Date(d.expires) };
  },
  async status(id) {
    const d = await fs(`/check/${id}`);
    const sms = d.sms?.[0];
    if (sms) return { status: "received", code: sms.code, text: sms.text };
    if (d.status === "CANCELED") return { status: "canceled" };
    if (d.status === "TIMEOUT" || d.status === "BANNED") return { status: "expired" };
    return { status: "waiting" };
  },
  async cancel(id) {
    await fs(`/cancel/${id}`);
  },
};

export function getProvider(): NumberProvider {
  return process.env.NUMBER_PROVIDER === "5sim" ? fivesim : mock;
}
