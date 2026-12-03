"use client";

import Link from "next/link";
import { format } from "date-fns";
import Shell, { PageHead } from "@/components/Shell";
import { Badge, Button, EmptyState } from "@/components/ui";
import { pharmacyById } from "@/lib/demo-data";
import { useApp } from "@/lib/store";
import { naira, OrderStatus } from "@/lib/types";

const STATUS_TONE: Record<OrderStatus, "teal" | "yellow" | "blue" | "green" | "red"> = {
  confirmed: "teal",
  processing: "yellow",
  shipped: "blue",
  delivered: "green",
  cancelled: "red",
};

export default function OrdersPage() {
  const orders = useApp((s) => s.orders);

  return (
    <Shell role="patient">
      <PageHead
        eyebrow="Deliveries"
        title="Your orders."
        lead="Tracked from the pharmacy counter to your door."
      />
      {orders.length === 0 ? (
        <EmptyState
          title="No orders yet"
          message="When you order medication, you'll track it here from pharmacy to your door."
          action={<Button href="/patient/pharmacies">Browse pharmacies</Button>}
        />
      ) : (
        <div className="border-t border-hair">
          {orders.map((o) => (
            <Link
              key={o.id}
              href={`/patient/orders/${o.id}`}
              className="flex flex-wrap items-center gap-4 border-b border-hair py-5 transition-colors duration-300 hover:bg-canvas"
            >
              <div className="min-w-0 flex-1">
                <p className="truncate text-[14.5px] font-semibold text-ink">
                  {pharmacyById(o.pharmacyId)?.name} ·{" "}
                  {o.items.reduce((s, i) => s + i.quantity, 0)} item(s)
                </p>
                <p className="mt-1 text-[12.5px] text-ink-mute">
                  {format(new Date(o.createdAt), "d MMM yyyy, h:mm a")} ·{" "}
                  {naira(o.total)}
                </p>
              </div>
              <Badge tone={STATUS_TONE[o.status]}>{o.status}</Badge>
            </Link>
          ))}
        </div>
      )}
    </Shell>
  );
}
