import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PageShell } from "@/components/layout/PageShell";
import { Button } from "@/components/ui/Button";
import { ClearCart } from "@/components/store/ClearCart";
import { formatNaira } from "@/content/store";

export const metadata: Metadata = { title: "Payment", robots: { index: false } };

type Props = { searchParams: Promise<{ reference?: string; trxref?: string }> };

/** Paystack sends the customer here. The payment is confirmed with Paystack, never taken from the URL. */
async function verify(ref: string) {
  const secret = process.env.PAYSTACK_SECRET_KEY;
  if (!secret || !/^[\w-]{4,64}$/.test(ref)) return null;
  const res = await fetch(`https://api.paystack.co/transaction/verify/${encodeURIComponent(ref)}`, {
    headers: { Authorization: `Bearer ${secret}` },
    cache: "no-store",
  });
  const data = (await res.json().catch(() => null)) as { data?: { status?: string; amount?: number } } | null;
  return data?.data ?? null;
}

export default async function CompletePage({ searchParams }: Props) {
  const sp = await searchParams;
  const ref = sp.reference ?? sp.trxref ?? "";
  const result = ref ? await verify(ref) : null;
  const paid = result?.status === "success";

  return (
    <PageShell>
      <section className="section" aria-labelledby="page-title">
        <div className="container" style={{ display: "flex", flexDirection: "column", gap: "var(--space-16)", alignItems: "flex-start", maxWidth: 720 }}>
          <Breadcrumbs items={[{ label: "Store", href: "/store" }]} current="Payment" />
          <h1 id="page-title" className="heading-1">{paid ? "Payment received." : "We couldn’t confirm that payment."}</h1>
          <p className="body-lg" style={{ color: "var(--ink-muted)" }}>
            {paid
              ? `Thank you. ${result?.amount ? `${formatNaira(result.amount / 100)} was paid. ` : ""}Your reference is ${ref}. We’ll contact you to arrange delivery.`
              : "If money left your account, keep your reference and contact us; we’ll check it with Paystack."}
          </p>
          {paid ? <ClearCart /> : null}
          <Button href={paid ? "/store" : "/contact"} variant="secondary" size="lg">{paid ? "Back to the store" : "Contact us"}</Button>
        </div>
      </section>
    </PageShell>
  );
}
