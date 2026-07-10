"use client";

import { useState } from "react";
import { format } from "date-fns";
import { Package, Pill, TrendingUp } from "lucide-react";
import Shell from "@/components/Shell";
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
    <Shell role="pharmacy" title="Pharmacy dashboard">
      <section className="rounded-2xl bg-gradient-to-br from-[#7C3AED] to-[#8B5CF6] text-white p-6 mb-6">
        <h2 className="text-lg font-bold">{state.currentUser?.fullName}</h2>
        <p className="text-white/85 text-sm mt-1">
          Dio routes medication demand straight to your inventory.
        </p>
      </section>

      <div className="grid grid-cols-3 gap-2 mb-6">
        {[
          { icon: Package, n: orders.length, label: "Orders" },
          { icon: Pill, n: inventory.filter((m) => m.inStock).length, label: "In stock" },
          { icon: TrendingUp, n: naira(revenue), label: "Revenue" },
        ].map((s) => (
          <Card key={s.label} className="p-4 text-center">
            <s.icon className="mx-auto text-violet-600 mb-1" size={18} />
            <p className="text-lg font-bold text-brand-navy">{s.n}</p>
            <p className="text-xs text-text-muted">{s.label}</p>
          </Card>
        ))}
      </div>

      <div className="flex gap-2 mb-4">
        {(["orders", "inventory"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold min-h-[40px] capitalize ${
              tab === t
                ? "bg-brand-teal text-white"
                : "bg-white border border-surface-border text-text-secondary"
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
              <Card key={o.id} className="p-4">
                <div className="flex items-center justify-between gap-2 flex-wrap mb-1">
                  <p className="font-semibold text-brand-navy text-sm">
                    {o.items.map((i) => `${i.name} ×${i.quantity}`).join(", ")}
                  </p>
                  <Badge tone={STATUS_TONE[o.status]}>{o.status}</Badge>
                </div>
                <p className="text-xs text-text-muted mb-3">
                  {format(new Date(o.createdAt), "d MMM, h:mm a")} ·{" "}
                  {naira(o.total)} · {o.deliveryAddress}
                </p>
                {NEXT_LABEL[o.status] && (
                  <Button
                    onClick={() => state.advanceOrder(o.id)}
                    className="!min-h-[38px] text-sm"
                  >
                    {NEXT_LABEL[o.status]}
                  </Button>
                )}
                {o.status === "delivered" && (
                  <p className="text-xs text-brand-green font-medium">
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
            <Card key={m.id} className="p-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-semibold text-brand-navy text-sm">
                    {m.name} {m.strength}
                  </p>
                  <p className="text-xs text-text-muted">
                    {m.category} · {m.dosageForm}
                  </p>
                </div>
                <Badge tone={m.inStock ? "green" : "gray"}>
                  {m.inStock ? `${m.stockQuantity} units` : "Out of stock"}
                </Badge>
              </div>
              <p className="text-sm font-bold text-brand-navy mt-2">
                {naira(m.price)}
              </p>
            </Card>
          ))}
        </div>
      )}
    </Shell>
  );
}
