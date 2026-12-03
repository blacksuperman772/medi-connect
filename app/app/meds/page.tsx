"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { format } from "date-fns";
import { Minus, Plus, Trash2 } from "lucide-react";
import Screen from "@/components/ios/Screen";
import { Group, Row } from "@/components/ios/List";
import { Button, Segmented, useMounted } from "@/components/ios/controls";
import { MEDICATIONS, medicationById, pharmacyById } from "@/lib/demo-data";
import { planPrescriptionOrder } from "@/lib/prescriptions";
import { useApp } from "@/lib/store";
import { OrderStatus, Prescription, naira } from "@/lib/types";

type Tab = "prescriptions" | "orders" | "cart";

const STATUS_COLOR: Record<OrderStatus, string> = {
  confirmed: "var(--tint)",
  processing: "#ff9500",
  shipped: "#0d6efd",
  delivered: "var(--label-secondary)",
  cancelled: "var(--red)",
};

function PrescriptionGroup({ p }: { p: Prescription }) {
  const router = useRouter();
  const addToCart = useApp((s) => s.addToCart);
  const clearCart = useApp((s) => s.clearCart);
  const [conflict, setConflict] = useState(false);

  const plan = planPrescriptionOrder(p.items, MEDICATIONS);
  const pharmacy = plan.pharmacyId ? pharmacyById(plan.pharmacyId) : null;
  const total = plan.lines.reduce((s, l) => s + l.med.price * l.item.quantity, 0);

  const order = (force = false) => {
    if (!plan.pharmacyId) return;
    if (force) clearCart();
    for (const line of plan.lines) {
      const res = addToCart(line.med.id, plan.pharmacyId);
      if (!res.ok && res.reason === "pharmacy_conflict") return setConflict(true);
      if (line.item.quantity > 1)
        useApp.getState().setCartQty(line.med.id, line.item.quantity);
    }
    router.push("/app/meds?tab=cart");
  };

  return (
    <Group
      header={p.diagnosis}
      footer={
        plan.unavailable.length > 0
          ? `No verified pharmacy stocks ${plan.unavailable.join(", ")} right now.`
          : undefined
      }
    >
      <Row
        title={p.doctorName}
        subtitle={`Issued ${format(new Date(p.createdAt), "d MMM yyyy")}`}
        value={p.dispensed ? "Dispensed" : "Active"}
      />
      {p.items.map((i) => (
        <Row
          key={i.name}
          title={`${i.name} ${i.dosage}`}
          subtitle={[i.frequency, i.duration].filter(Boolean).join(" · ")}
          value={i.quantity > 1 ? `×${i.quantity}` : undefined}
        />
      ))}
      {p.notes && <Row subtitle={p.notes} />}
      {plan.pharmacyId && (
        <Row last>
          <span className="block w-full pb-1 pt-1">
            {conflict ? (
              <>
                <span className="block t-footnote text-[var(--label-secondary)]">
                  Your cart has items from another pharmacy. Each order ships from one.
                </span>
                <span className="mt-2.5 flex gap-2">
                  <Button size="sm" variant="tinted" onClick={() => order(true)}>
                    Start new cart
                  </Button>
                  <Button size="sm" variant="gray" onClick={() => setConflict(false)}>
                    Keep current
                  </Button>
                </span>
              </>
            ) : (
              <span className="flex items-center justify-between gap-3">
                <span className="min-w-0">
                  <span className="block t-footnote text-[var(--label-secondary)]">
                    From {pharmacy?.name}
                  </span>
                  <span className="block t-headline">{naira(total)}</span>
                </span>
                <Button size="sm" variant="filled" onClick={() => order()}>
                  Order
                </Button>
              </span>
            )}
          </span>
        </Row>
      )}
    </Group>
  );
}

function Cart() {
  const cart = useApp((s) => s.cart);
  const cartPharmacyId = useApp((s) => s.cartPharmacyId);
  const setCartQty = useApp((s) => s.setCartQty);

  const items = cart
    .map((c) => ({ ...c, med: medicationById(c.medicationId) }))
    .filter((c) => c.med);
  const subtotal = items.reduce((s, i) => s + i.med!.price * i.quantity, 0);
  const pharmacy = cartPharmacyId ? pharmacyById(cartPharmacyId) : null;

  if (items.length === 0)
    return (
      <Group footer="Ask Dio what you need, or browse a verified pharmacy.">
        <Row last title="Your cart is empty" href="/app/care?tab=pharmacy" />
      </Group>
    );

  return (
    <>
      <Group header={pharmacy ? `From ${pharmacy.name}` : "Cart"}>
        {items.map(({ med, quantity }, i) => (
          <Row
            key={med!.id}
            last={i === items.length - 1}
            title={`${med!.name} ${med!.strength}`}
            subtitle={`${naira(med!.price)} each`}
            trailing={
              <span className="flex items-center gap-2">
                <span className="t-subhead tabular-nums">{naira(med!.price * quantity)}</span>
                <span
                  className="flex items-center overflow-hidden"
                  style={{ background: "var(--sys-fill-tertiary)", borderRadius: 999 }}
                >
                  <button
                    onClick={() => setCartQty(med!.id, quantity - 1)}
                    aria-label={quantity === 1 ? "Remove" : "Decrease quantity"}
                    className="pressable flex h-[32px] w-[32px] items-center justify-center"
                  >
                    {quantity === 1 ? <Trash2 size={13} strokeWidth={2.2} /> : <Minus size={13} strokeWidth={2.6} />}
                  </button>
                  <span className="w-[22px] text-center t-subhead font-semibold tabular-nums">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setCartQty(med!.id, quantity + 1)}
                    aria-label="Increase quantity"
                    className="pressable flex h-[32px] w-[32px] items-center justify-center"
                  >
                    <Plus size={13} strokeWidth={2.6} />
                  </button>
                </span>
              </span>
            }
          />
        ))}
      </Group>
      <Group>
        <Row title="Subtotal" value={naira(subtotal)} last />
      </Group>
      <div className="mt-[22px]" style={{ marginInline: "var(--margin)" }}>
        <Button variant="filled" className="w-full" href="/app/meds/checkout">
          Checkout
        </Button>
      </div>
    </>
  );
}

function Meds() {
  const params = useSearchParams();
  const mounted = useMounted();
  const paramTab = params.get("tab") as Tab | null;
  const [tab, setTab] = useState<Tab>(paramTab ?? "prescriptions");
  // useState only reads the param once. Deep links arriving by client-side
  // navigation (Dio's "Order", the prescription action) change the query
  // without remounting, so the tab has to follow it.
  useEffect(() => {
    if (paramTab) setTab(paramTab);
  }, [paramTab]);
  const prescriptions = useApp((s) => s.prescriptions);
  const orders = useApp((s) => s.orders);
  const cartCount = useApp((s) => s.cart.reduce((n, c) => n + c.quantity, 0));

  return (
    <>
      <div className="px-[var(--margin)] pb-1 pt-2">
        <Segmented<Tab>
          value={tab}
          onChange={setTab}
          options={[
            { value: "prescriptions", label: "Scripts" },
            { value: "orders", label: "Orders" },
            { value: "cart", label: cartCount ? `Cart (${cartCount})` : "Cart" },
          ]}
        />
      </div>

      {!mounted ? null : tab === "prescriptions" ? (
        prescriptions.length === 0 ? (
          <Group footer="After a consultation, whatever your doctor prescribes appears here — and unlocks prescription-only medicine at the pharmacy.">
            <Row last title="No prescriptions yet" href="/app/care" subtitle="See a doctor" />
          </Group>
        ) : (
          prescriptions.map((p) => <PrescriptionGroup key={p.id} p={p} />)
        )
      ) : tab === "orders" ? (
        orders.length === 0 ? (
          <Group footer="Orders are tracked from the pharmacy counter to your door.">
            <Row last title="No orders yet" href="/app/care?tab=pharmacy" subtitle="Browse pharmacies" />
          </Group>
        ) : (
          <Group header={`${orders.length} order${orders.length > 1 ? "s" : ""}`}>
            {orders.map((o, i) => (
              <Row
                key={o.id}
                href={`/app/meds/${o.id}`}
                last={i === orders.length - 1}
                title={pharmacyById(o.pharmacyId)?.name ?? "Order"}
                subtitle={`${format(new Date(o.createdAt), "d MMM, h:mm a")} · ${naira(o.total)}`}
                trailing={
                  <span
                    className="t-footnote font-semibold capitalize"
                    style={{ color: STATUS_COLOR[o.status] }}
                  >
                    {o.status}
                  </span>
                }
              />
            ))}
          </Group>
        )
      ) : (
        <Cart />
      )}
    </>
  );
}

export default function MedsScreen() {
  return (
    <Screen title="Medicine">
      <Suspense fallback={<div className="h-40" />}>
        <Meds />
      </Suspense>
    </Screen>
  );
}
