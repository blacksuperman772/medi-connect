"use client";

import Link from "next/link";
import { format } from "date-fns";
import { Package } from "lucide-react";
import Shell from "@/components/Shell";
import { Badge, Button, Card, EmptyState } from "@/components/ui";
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
    <Shell role="patient" title="My orders">
      {orders.length === 0 ? (
        <EmptyState
          title="No orders yet"
          message="When you order medication, you'll track it here from pharmacy to your door."
          action={<Button href="/patient/pharmacies">Browse pharmacies</Button>}
        />
      ) : (
        <div className="space-y-3">
          {orders.map((o) => (
            <Link key={o.id} href={`/patient/orders/${o.id}`} className="block">
              <Card hover className="p-4 flex items-center gap-3">
                <span className="w-11 h-11 rounded-xl bg-surface-light flex items-center justify-center shrink-0">
                  <Package className="text-brand-teal" size={20} />
                </span>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-brand-navy text-sm truncate">
                    {pharmacyById(o.pharmacyId)?.name} ·{" "}
                    {o.items.reduce((s, i) => s + i.quantity, 0)} item(s)
                  </p>
                  <p className="text-xs text-text-muted">
                    {format(new Date(o.createdAt), "d MMM yyyy, h:mm a")} ·{" "}
                    {naira(o.total)}
                  </p>
                </div>
                <Badge tone={STATUS_TONE[o.status]}>{o.status}</Badge>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </Shell>
  );
}
