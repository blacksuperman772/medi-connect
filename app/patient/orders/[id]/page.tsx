"use client";

import { useParams } from "next/navigation";
import { format } from "date-fns";
import { Check, MapPin } from "lucide-react";
import Shell from "@/components/Shell";
import { Button, Card, EmptyState } from "@/components/ui";
import { pharmacyById } from "@/lib/demo-data";
import { useApp } from "@/lib/store";
import { naira, OrderStatus } from "@/lib/types";

const STEPS: { key: OrderStatus; label: string }[] = [
  { key: "confirmed", label: "Confirmed" },
  { key: "processing", label: "Processing" },
  { key: "shipped", label: "Shipped" },
  { key: "delivered", label: "Delivered" },
];

export default function OrderDetailPage() {
  const { id } = useParams<{ id: string }>();
  const order = useApp((s) => s.orders.find((o) => o.id === id));

  if (!order)
    return (
      <Shell role="patient">
        <EmptyState
          title="Order not found"
          message="This order may have been removed."
          action={<Button href="/patient/orders">Back to orders</Button>}
        />
      </Shell>
    );

  const pharmacy = pharmacyById(order.pharmacyId);
  const stepIdx = STEPS.findIndex((s) => s.key === order.status);

  return (
    <Shell role="patient" title="Order tracking">
      <Card className="p-5 mb-4">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="font-bold text-brand-navy">{pharmacy?.name}</p>
            <p className="text-xs text-text-muted">
              Placed {format(new Date(order.createdAt), "d MMM, h:mm a")} · Ref{" "}
              {order.paystackReference}
            </p>
          </div>
        </div>

        <div className="flex items-center">
          {STEPS.map((s, i) => {
            const done = i <= stepIdx && order.status !== "cancelled";
            return (
              <div key={s.key} className="flex-1 flex items-center last:flex-none">
                <div className="flex flex-col items-center">
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                      done
                        ? "bg-brand-teal text-white"
                        : "bg-surface-light text-text-muted"
                    }`}
                  >
                    {done ? <Check size={15} /> : i + 1}
                  </span>
                  <span
                    className={`text-[10px] mt-1.5 font-medium ${
                      done ? "text-brand-teal" : "text-text-muted"
                    }`}
                  >
                    {s.label}
                  </span>
                </div>
                {i < STEPS.length - 1 && (
                  <div
                    className={`flex-1 h-0.5 mx-1 mb-4 ${
                      i < stepIdx ? "bg-brand-teal" : "bg-surface-border"
                    }`}
                  />
                )}
              </div>
            );
          })}
        </div>

        {order.status === "cancelled" && (
          <p className="text-sm text-red-600 font-semibold mt-4 text-center">
            This order was cancelled.
          </p>
        )}
        {order.deliveredAt && (
          <p className="text-sm text-brand-green font-medium mt-4 text-center">
            Delivered {format(new Date(order.deliveredAt), "d MMM, h:mm a")} —
            Dio has started your adherence check-in.
          </p>
        )}
      </Card>

      <Card className="p-4 mb-4">
        <h2 className="font-bold text-brand-navy text-sm mb-3">Items</h2>
        <div className="space-y-1.5 text-sm">
          {order.items.map((i) => (
            <div key={i.medicationId} className="flex justify-between text-text-secondary">
              <span>
                {i.name} {i.strength} × {i.quantity}
              </span>
              <span>{naira(i.unitPrice * i.quantity)}</span>
            </div>
          ))}
          <div className="flex justify-between font-bold text-brand-navy pt-2 border-t border-surface-border">
            <span>Total</span>
            <span>{naira(order.total)}</span>
          </div>
        </div>
      </Card>

      <Card className="p-4">
        <p className="flex items-center gap-2 text-sm text-text-secondary">
          <MapPin size={15} className="text-brand-teal shrink-0" />
          {order.deliveryAddress}
        </p>
      </Card>

      {order.deliveredAt && (
        <div className="mt-4 text-center">
          <Button href="/patient/dio">Talk to Dio about your medication</Button>
        </div>
      )}
    </Shell>
  );
}
