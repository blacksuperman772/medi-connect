"use client";

import { useState } from "react";
import { format } from "date-fns";
import Shell, { PageHead } from "@/components/Shell";
import { Badge, Button, Card, EmptyState } from "@/components/ui";
import { MEDICATIONS } from "@/lib/demo-data";
import { useApp } from "@/lib/store";
import { naira, OrderStatus } from "@/lib/types";

const NEXT_LABEL: Partial<Record<OrderStatus, string>> = {
  confirmed: "Start processing",
  processing: "Mark shipped",
  shipped: "Mark delivered",
};

const STATUS_TONE: Record<OrderStatus, "teal" | "yellow" | "blue" | "green" | "red"> = {
  confirmed: "teal",
  processing: "yellow",
  shipped: "blue",
  delivered: "green",
  cancelled: "red",
};

export default function PharmacyDashboard() {
  const state = useApp();
  const [tab, setTab] = useState<"orders" | "inventory">("orders");
  // Demo: this pharmacy sees all orders
  const orders = state.orders;
  const revenue = orders
    .filter((o) => o.status !== "cancelled")
    .reduce((s, o) => s + o.total, 0);
  const inventory = MEDICATIONS.filter((m) => m.pharmacyId === "pha-1");

  return (
    <Shell role="pharmacy">
      <PageHead
        eyebrow="Dispensary"
        title={state.currentUser?.fullName ?? "Pharmacy"}
        lead="Dio routes medication demand straight to your inventory — the patient already knows what they need before the order lands."
      />
      <div className="mb-12 grid grid-cols-3 gap-6 sm:gap-10">
        {[
          { n: orders.length, label: "Orders" },
          { n: inventory.filter((m) => m.inStock).length, label: "In stock" },
          { n: naira(revenue), label: "Revenue" },
        ].map((s) => (
          <div key={s.label} className="border-t border-hair pt-4">
            <p className="text-[clamp(1.4rem,3.6vw,1.9rem)] font-extrabold leading-none tracking-tightest text-blue">
              {s.n}
            </p>
            <p className="mt-2 text-[12px] uppercase tracking-[0.14em] text-ink-mute">
              {s.label}
            </p>
          </div>
        ))}
      </div>

      <div className="mb-6 flex gap-6 border-b border-hair" role="tablist">
        {(["orders", "inventory"] as const).map((t) => (
          <button
            key={t}
            role="tab"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
            className={`-mb-px min-h-[44px] border-b-2 text-[13px] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 ${
              tab === t
                ? "border-ink text-ink"
                : "border-transparent text-ink-mute hover:text-ink"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "orders" &&
        (orders.length === 0 ? (
          <EmptyState
            title="No orders yet"
            message="Patient orders — including ones Dio sourced to you — will appear here."
          />
        ) : (
          <div className="space-y-3">
            {orders.map((o) => (
              <Card key={o.id} className="p-5">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <p className="text-[14.5px] font-semibold text-ink">
                    {o.items.map((i) => `${i.name} ×${i.quantity}`).join(", ")}
                  </p>
                  <Badge tone={STATUS_TONE[o.status]}>{o.status}</Badge>
                </div>
                <p className="mb-4 text-[12.5px] text-ink-mute">
                  {format(new Date(o.createdAt), "d MMM, h:mm a")} ·{" "}
                  {naira(o.total)} · {o.deliveryAddress}
                </p>
                {NEXT_LABEL[o.status] && (
                  <Button size="sm" onClick={() => state.advanceOrder(o.id)}>
                    {NEXT_LABEL[o.status]}
                  </Button>
                )}
                {o.status === "delivered" && (
                  <p className="text-[12.5px] font-medium text-green-dark">
                    Delivered — Dio adherence check-in triggered for the patient.
                  </p>
                )}
              </Card>
            ))}
          </div>
        ))}

      {tab === "inventory" && (
        <div className="grid sm:grid-cols-2 gap-3">
          {inventory.map((m) => (
            <Card key={m.id} className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[14.5px] font-semibold text-ink">
                    {m.name} {m.strength}
                  </p>
                  <p className="mt-1 text-[12.5px] text-ink-mute">
                    {m.category} · {m.dosageForm}
                  </p>
                </div>
                <Badge tone={m.inStock ? "green" : "gray"}>
                  {m.inStock ? `${m.stockQuantity} units` : "Out of stock"}
                </Badge>
              </div>
              <p className="mt-4 text-[15px] font-bold tracking-tightest text-ink">
                {naira(m.price)}
              </p>
            </Card>
          ))}
        </div>
      )}
    </Shell>
  );
}
