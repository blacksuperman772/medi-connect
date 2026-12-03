"use client";

import { useState } from "react";
import { CheckCircle2, Lock } from "lucide-react";
import Shell, { PageHead } from "@/components/Shell";
import { Button, EYEBROW, EmptyState, Input, SectionHead } from "@/components/ui";
import { medicationById, pharmacyById } from "@/lib/demo-data";
import { useApp } from "@/lib/store";
import { getCountry } from "@/lib/config/countries";
import { naira, Order } from "@/lib/types";

export default function CheckoutPage() {
  const cart = useApp((s) => s.cart);
  const cartPharmacyId = useApp((s) => s.cartPharmacyId);
  const placeOrder = useApp((s) => s.placeOrder);
  const user = useApp((s) => s.currentUser);
  const countryCode = useApp((s) => s.countryCode);

  const [address, setAddress] = useState("");
  const [paying, setPaying] = useState(false);
  const [placed, setPlaced] = useState<Order | null>(null);
  const [error, setError] = useState("");

  const items = cart
    .map((c) => ({ ...c, med: medicationById(c.medicationId) }))
    .filter((c) => c.med);
  const total = items.reduce((s, i) => s + i.med!.price * i.quantity, 0);
  const delivery = getCountry(countryCode).deliveryFee;
  const pharmacy = cartPharmacyId ? pharmacyById(cartPharmacyId) : null;

  if (placed)
    return (
      <Shell role="patient">
        <div className="mx-auto max-w-[460px] py-20">
          <CheckCircle2 className="text-green-dark" strokeWidth={1.3} size={32} />
          <h2
            className="mt-5 font-extrabold leading-[1.08] tracking-tightest text-ink"
            style={{ fontSize: "clamp(1.6rem, 3.6vw, 2.1rem)" }}
          >
            Payment successful.
          </h2>
          <p className="mt-4 text-[14.5px] leading-[1.75] text-ink-soft">
            {pharmacyById(placed.pharmacyId)?.name} has received your order and
            will start preparing it.
          </p>
          <p className="mt-4 text-[12px] uppercase tracking-[0.14em] text-ink-mute">
            Ref {placed.paystackReference}
          </p>
          <div className="mt-9 flex flex-col gap-3 border-t border-hair pt-7 sm:flex-row">
            <Button href={`/patient/orders/${placed.id}`} variant="accent" className="flex-1">
              Track order
            </Button>
            <Button variant="secondary" href="/patient/dashboard" className="flex-1">
              Dashboard
            </Button>
          </div>
        </div>
      </Shell>
    );

  if (items.length === 0)
    return (
      <Shell role="patient">
        <PageHead eyebrow="Payment" title="Checkout." />
        <EmptyState
          title="Nothing to check out"
          message="Add medications to your cart first."
          action={<Button href="/patient/pharmacies">Browse pharmacies</Button>}
        />
      </Shell>
    );

  const pay = async () => {
    if (!address.trim()) {
      setError("Enter your delivery address.");
      return;
    }
    setError("");
    setPaying(true);
    // Demo: simulate Paystack inline checkout + webhook confirmation
    await new Promise((r) => setTimeout(r, 1400));
    const order = placeOrder(address.trim(), delivery);
    setPaying(false);
    setPlaced(order);
  };

  return (
    <Shell role="patient">
      <PageHead eyebrow="Payment" title="Checkout." />

      <div className="mx-auto max-w-[560px]">
        <SectionHead eyebrow="From" title={pharmacy?.name ?? "Order summary"} />
        <div className="border-t border-hair">
          {items.map(({ med, quantity }) => (
            <div
              key={med!.id}
              className="flex justify-between gap-4 border-b border-hair py-3.5 text-[13.5px]"
            >
              <span className="text-ink-soft">
                {med!.name} {med!.strength} × {quantity}
              </span>
              <span className="shrink-0 font-medium text-ink">
                {naira(med!.price * quantity)}
              </span>
            </div>
          ))}
          <div className="flex justify-between gap-4 border-b border-hair py-3.5 text-[13.5px]">
            <span className="text-ink-soft">Delivery</span>
            <span className="font-medium text-ink">{naira(delivery)}</span>
          </div>
        </div>
        <div className="mt-6 flex items-end justify-between border-t-2 border-ink pt-5">
          <span className="text-[12px] uppercase tracking-[0.14em] text-ink-mute">
            Total
          </span>
          <span className="text-[clamp(1.4rem,3.4vw,1.9rem)] font-extrabold leading-none tracking-tightest text-ink">
            {naira(total + delivery)}
          </span>
        </div>

        <div className="mt-12">
          <SectionHead eyebrow="Delivery" title="Where is it going?" />
          <Input
            label="Delivery address"
            value={address}
            onChange={setAddress}
            placeholder="Street, area, city"
            hint={`Delivering to ${user?.fullName ?? ""}`}
          />
        </div>

        {error && (
          <p className="mt-6 border-l-2 border-red-600 pl-3 text-[13px] text-red-700">
            {error}
          </p>
        )}

        <Button onClick={pay} variant="accent" disabled={paying} className="mt-9 w-full">
          <Lock size={15} strokeWidth={1.8} />
          {paying ? "Processing via Paystack…" : `Pay ${naira(total + delivery)}`}
        </Button>
        <p className={`${EYEBROW} mt-4 text-center`}>Demo mode — payment is simulated</p>
      </div>
    </Shell>
  );
}
