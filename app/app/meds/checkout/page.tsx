"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Lock } from "lucide-react";
import Screen from "@/components/ios/Screen";
import { Group, Row } from "@/components/ios/List";
import { Button } from "@/components/ios/controls";
import { medicationById, pharmacyById } from "@/lib/demo-data";
import { getCountry } from "@/lib/config/countries";
import { useApp } from "@/lib/store";
import { Order, naira } from "@/lib/types";

export default function CheckoutScreen() {
  const router = useRouter();
  const cart = useApp((s) => s.cart);
  const cartPharmacyId = useApp((s) => s.cartPharmacyId);
  const placeOrder = useApp((s) => s.placeOrder);
  const user = useApp((s) => s.currentUser);
  const profile = useApp((s) => s.patientProfile);
  const country = getCountry(useApp((s) => s.countryCode));

  const [address, setAddress] = useState("");
  const [paying, setPaying] = useState(false);
  const [placed, setPlaced] = useState<Order | null>(null);
  const [error, setError] = useState("");

  const items = cart
    .map((c) => ({ ...c, med: medicationById(c.medicationId) }))
    .filter((c) => c.med);
  const subtotal = items.reduce((s, i) => s + i.med!.price * i.quantity, 0);
  const delivery = country.deliveryFee;
  const pharmacy = cartPharmacyId ? pharmacyById(cartPharmacyId) : null;

  const pay = async () => {
    if (!address.trim()) return setError("Enter where it should be delivered.");
    setError("");
    setPaying(true);
    await new Promise((r) => setTimeout(r, 1400)); // simulated Paystack
    setPlaced(placeOrder(address.trim(), delivery));
    setPaying(false);
  };

  if (placed)
    return (
      <Screen title="Done" largeTitle={false} back={false}>
        <div className="px-[var(--margin)] pt-10 text-center">
          <CheckCircle2
            size={54}
            strokeWidth={1.5}
            className="mx-auto text-[var(--tint)]"
            aria-hidden
          />
          <h2 className="t-title2 mt-5">Payment successful</h2>
          <p className="t-body mt-2 text-[var(--label-secondary)]">
            {pharmacyById(placed.pharmacyId)?.name} has your order and will start
            preparing it.
          </p>
          <p className="t-footnote mt-3 text-[var(--label-tertiary)]">
            Ref {placed.paystackReference}
          </p>
          <div className="mt-8 space-y-2.5">
            <Button
              variant="filled"
              className="w-full"
              onClick={() => router.replace(`/app/meds/${placed.id}`)}
            >
              Track order
            </Button>
            <Button variant="plain" className="w-full" onClick={() => router.replace("/app")}>
              Done
            </Button>
          </div>
        </div>
      </Screen>
    );

  if (items.length === 0)
    return (
      <Screen title="Checkout" largeTitle={false} back backLabel="Medicine">
        <Group footer="Add something from a verified pharmacy first.">
          <Row last title="Nothing to check out" href="/app/care?tab=pharmacy" />
        </Group>
      </Screen>
    );

  return (
    <Screen title="Checkout" largeTitle={false} back backLabel="Medicine">
      <Group header={pharmacy ? `From ${pharmacy.name}` : "Order"}>
        {items.map(({ med, quantity }) => (
          <Row
            key={med!.id}
            title={`${med!.name} ${med!.strength}`}
            subtitle={`${quantity} × ${naira(med!.price)}`}
            value={naira(med!.price * quantity)}
          />
        ))}
        <Row title="Delivery" value={naira(delivery)} />
        <Row last title={<span className="font-semibold">Total</span>} value={
          <span className="font-semibold text-[var(--label)]">{naira(subtotal + delivery)}</span>
        } />
      </Group>

      <Group header="Deliver to" footer={`For ${user?.fullName ?? ""}${profile?.phone ? ` · ${profile.phone}` : ""}`}>
        <Row last>
          <input
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Street, area, city"
            aria-label="Delivery address"
            className="w-full bg-transparent py-[2px] t-body outline-none placeholder:text-[var(--label-tertiary)]"
          />
        </Row>
      </Group>

      {error && (
        <p className="mt-3 px-[calc(var(--margin)+16px)] t-footnote text-[var(--red)]">
          {error}
        </p>
      )}

      <div className="mt-[22px]" style={{ marginInline: "var(--margin)" }}>
        <Button variant="filled" className="w-full" onClick={pay} disabled={paying}>
          <Lock size={15} strokeWidth={2.2} />
          {paying ? "Processing…" : `Pay ${naira(subtotal + delivery)}`}
        </Button>
        <p className="t-caption mt-3 text-center text-[var(--label-secondary)]">
          Demo mode — Paystack payment is simulated.
        </p>
      </div>
    </Screen>
  );
}
