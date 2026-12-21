const base = () =>
  process.env.FEDAPAY_ENV === "live" ? "https://api.fedapay.com/v1" : "https://sandbox-api.fedapay.com/v1";

async function call(path: string, init?: RequestInit) {
  const res = await fetch(base() + path, {
    ...init,
    headers: {
      Authorization: `Bearer ${process.env.FEDAPAY_SECRET_KEY}`,
      "Content-Type": "application/json",
    },
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`FedaPay ${res.status}: ${await res.text()}`);
  return res.json();
}

export async function createPayment(amount: number, email: string, callbackUrl: string) {
  const created = await call("/transactions", {
    method: "POST",
    body: JSON.stringify({
      description: "Recharge de solde",
      amount,
      currency: { iso: "XOF" },
      callback_url: callbackUrl,
      customer: { email },
    }),
  });
  const tx = created["v1/transaction"] ?? created.transaction ?? created;
  const tok = await call(`/transactions/${tx.id}/token`, { method: "POST" });
  return { ref: String(tx.id), url: tok.url as string };
}

// On ne fait jamais confiance au corps du webhook : on relit la transaction chez FedaPay.
export async function fetchTransaction(ref: string) {
  const d = await call(`/transactions/${ref}`);
  const tx = d["v1/transaction"] ?? d.transaction ?? d;
  return { status: tx.status as string, amount: Number(tx.amount) };
}
