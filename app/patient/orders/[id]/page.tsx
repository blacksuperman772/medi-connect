"use client";

import { useParams } from "next/navigation";
import { format } from "date-fns";
import { Check, MapPin } from "lucide-react";
import Shell, { PageHead } from "@/components/Shell";
import { Button, EYEBROW, EmptyState, SectionHead } from "@/components/ui";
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
    <Shell role="patient">
      <PageHead
        eyebrow={`Ref ${order.paystackReference}`}
        title={pharmacy?.name ?? "Your order"}
        lead={`Placed ${format(new Date(order.createdAt), "d MMM, h:mm a")}`}
      />

      <div className="mx-auto max-w-[620px]">
        <ol className="flex gap-2" aria-label="Order progress">
          {STEPS.map((s, i) => {
            const done = i <= stepIdx && order.status !== "cancelled";
            return (
              <li key={s.key} className="flex-1" aria-current={i === stepIdx ? "step" : undefined}>
                <span
                  className={`block h-0.5 transition-colors duration-500 ease-expo ${
                    done ? "bg-green-dark" : "bg-hair"
                  }`}
                />
                <span
                  className={`mt-2.5 flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.14em] ${
                    done ? "text-ink" : "text-ink-mute/60"
                  }`}
                >
                  {done && <Check size={11} strokeWidth={2.4} className="text-green-dark" />}
                  {s.label}
                </span>
              </li>
            );
          })}
        </ol>

        {order.status === "cancelled" && (
          <p className="mt-7 border-l-2 border-red-600 pl-4 text-[13.5px] font-semibold text-red-700">
            This order was cancelled.
          </p>
        )}
        {order.deliveredAt && (
          <p className="mt-7 border-l-2 border-green-dark pl-4 text-[13.5px] leading-[1.7] text-green-dark">
            Delivered {format(new Date(order.deliveredAt), "d MMM, h:mm a")} — Dio
            has started your adherence check-in.
          </p>
        )}

        <div className="mt-12">
          <SectionHead eyebrow="Contents" title="Items" />
          <div className="border-t border-hair">
            {order.items.map((i) => (
              <div
                key={i.medicationId}
                className="flex justify-between gap-4 border-b border-hair py-3.5 text-[13.5px]"
              >
                <span className="text-ink-soft">
                  {i.name} {i.strength} × {i.quantity}
                </span>
                <span className="shrink-0 font-medium text-ink">
                  {naira(i.unitPrice * i.quantity)}
                </span>
              </div>
            ))}
          </div>
          {order.deliveryFee !== undefined && (
            <div className="flex justify-between gap-4 border-b border-hair py-3.5 text-[13.5px]">
              <span className="text-ink-soft">Delivery</span>
              <span className="shrink-0 font-medium text-ink">
                {naira(order.deliveryFee)}
              </span>
            </div>
          )}
          <div className="mt-6 flex items-end justify-between border-t-2 border-ink pt-5">
            <span className="text-[12px] uppercase tracking-[0.14em] text-ink-mute">
              Total paid
            </span>
            <span className="text-[clamp(1.4rem,3.4vw,1.9rem)] font-extrabold leading-none tracking-tightest text-ink">
              {naira(order.total)}
            </span>
          </div>
        </div>

        <div className="mt-12 border-t border-hair pt-6">
          <p className={EYEBROW}>Delivering to</p>
          <p className="mt-2 flex items-start gap-2 text-[13.5px] leading-[1.6] text-ink-soft">
            <MapPin size={14} strokeWidth={1.6} className="mt-0.5 shrink-0 text-ink-mute" />
            {order.deliveryAddress}
          </p>
        </div>

        {order.deliveredAt && (
          <Button href="/patient/dio" variant="accent" className="mt-9 w-full">
            Talk to Dio about your medication
          </Button>
        )}
      </div>
    </Shell>
  );
}
