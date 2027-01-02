/**
 * Store checkout. Prices come from the catalogue on the server, never from the browser.
 *  - Every item priced and PAYSTACK_SECRET_KEY set: initialise a Paystack transaction and return its
 *    authorization URL. Paystack sends the customer back to /store/complete, which verifies it.
 *  - Otherwise (any "Price on request" item, or Paystack not configured): store an order request
 *    (ORDER_WEBHOOK_URL, or orders.json under next dev) and return its reference.
 * Set the key with `wrangler secret put PAYSTACK_SECRET_KEY` (use an sk_test_ key until go-live).
 */
import { z } from "zod";
import { getStoreProduct } from "@/content/store";
import { storeOpen } from "@/content/store-status";
import { reference, storeSubmission } from "@/lib/submissions";

const schema = z.object({
  lines: z.array(z.object({ slug: z.string().max(80), qty: z.number().int().min(1).max(99) })).min(1).max(50),
  customer: z.object({
    name: z.string().trim().min(2).max(120),
    email: z.string().trim().email().max(200),
    phone: z.string().trim().min(7).max(30),
    address: z.string().trim().min(5).max(500),
  }),
});

export async function POST(request: Request) {
  if (!storeOpen) return Response.json({ error: "The store isn’t open yet. Request a quote or message us on WhatsApp." }, { status: 503 });
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return Response.json({ error: "We couldn’t read that." }, { status: 400 });
  }
  const parsed = schema.safeParse(raw);
  if (!parsed.success) return Response.json({ error: "Check your details and try again." }, { status: 400 });
  const { lines, customer } = parsed.data;

  const items = [];
  for (const line of lines) {
    const product = getStoreProduct(line.slug);
    if (!product) return Response.json({ error: "An item in your cart is no longer available." }, { status: 400 });
    items.push({ slug: product.slug, name: product.name, qty: line.qty, unitPrice: product.price });
  }

  const allPriced = items.every((i) => i.unitPrice !== null);
  const secret = process.env.PAYSTACK_SECRET_KEY;
  const ref = reference("SO");

  if (allPriced && secret) {
    const total = items.reduce((sum, i) => sum + (i.unitPrice as number) * i.qty, 0);
    const origin = new URL(request.url).origin;
    const res = await fetch("https://api.paystack.co/transaction/initialize", {
      method: "POST",
      headers: { Authorization: `Bearer ${secret}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        email: customer.email,
        amount: Math.round(total * 100), // kobo
        currency: "NGN",
        reference: ref,
        callback_url: `${origin}/store/complete`,
        metadata: { customer, items },
      }),
    });
    const data = (await res.json().catch(() => null)) as { status?: boolean; data?: { authorization_url?: string } } | null;
    if (!res.ok || !data?.status || !data.data?.authorization_url) {
      return Response.json({ error: "We couldn’t start the payment. Try again, or send it as an order request." }, { status: 502 });
    }
    return Response.json({ reference: ref, authorizationUrl: data.data.authorization_url });
  }

  const record = { reference: ref, kind: "order-request", receivedAt: new Date().toISOString(), customer, items };
  const result = await storeSubmission("orders", process.env.ORDER_WEBHOOK_URL, record, null);
  if (!result.ok) return Response.json({ error: result.error }, { status: result.status });
  return Response.json({ reference: ref }, { status: 201 });
}
