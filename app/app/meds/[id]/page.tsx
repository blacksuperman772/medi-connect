"use client";

import { useParams } from "next/navigation";
import { format } from "date-fns";
import { Check, MapPin } from "lucide-react";
import Screen from "@/components/ios/Screen";
import { Group, Row } from "@/components/ios/List";
import { Button, useMounted } from "@/components/ios/controls";
import { pharmacyById } from "@/lib/demo-data";
import { useApp } from "@/lib/store";
import { OrderStatus, naira } from "@/lib/types";

const STEPS: { key: OrderStatus; label: string }[] = [
  { key: "confirmed", label: "Confirmed" },
  { key: "processing", label: "Preparing" },
  { key: "shipped", label: "On the way" },
  { key: "delivered", label: "Delivered" },
];

export default function OrderScreen() {
  const { id } = useParams<{ id: string }>();
  const mounted = useMounted();
  const order = useApp((s) => s.orders.find((o) => o.id === id));

  if (!mounted)
    return <Screen title="Order" largeTitle={false} back backLabel="Medicine"><div /></Screen>;

  if (!order)
    return (
      <Screen title="Order" largeTitle={false} back backLabel="Medicine">
        <Group>
          <Row last title="Order not found" href="/app/meds?tab=orders" />
        </Group>
      </Screen>
    );

  const pharmacy = pharmacyById(order.pharmacyId);
  const stepIdx = STEPS.findIndex((s) => s.key === order.status);
  const cancelled = order.status === "cancelled";

  return (
    <Screen title="Order" largeTitle={false} back backLabel="Medicine">
      <div className="px-[var(--margin)] pt-1">
        <h1 className="t-title2">{pharmacy?.name}</h1>
        <p className="t-footnote mt-[2px] text-[var(--label-secondary)]">
          Placed {format(new Date(order.createdAt), "d MMM, h:mm a")} · Ref{" "}
          {order.paystackReference}
        </p>
      </div>

      {/* Progress rail */}
      <div
        className="mt-[22px] p-4"
        style={{
          marginInline: "var(--margin)",
          background: "var(--sys-bg-tertiary)",
          borderRadius: "var(--radius-card)",
        }}
      >
        {cancelled ? (
          <p className="t-callout text-[var(--red)]">This order was cancelled.</p>
        ) : (
          <ol className="space-y-0">
            {STEPS.map((s, i) => {
              const done = i <= stepIdx;
              const current = i === stepIdx;
              return (
                <li key={s.key} className="flex gap-3">
                  <span className="flex flex-col items-center">
                    <span
                      className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full"
                      style={{
                        background: done ? "var(--tint)" : "var(--sys-fill-tertiary)",
                        color: done ? "var(--on-tint)" : "var(--label-tertiary)",
                      }}
                    >
                      {done ? (
                        <Check size={12} strokeWidth={3.2} />
                      ) : (
                        <span className="h-[6px] w-[6px] rounded-full bg-current" />
                      )}
                    </span>
                    {i < STEPS.length - 1 && (
                      <span
                        className="w-[2px] flex-1"
                        style={{
                          minHeight: 22,
                          background: i < stepIdx ? "var(--tint)" : "var(--separator)",
                        }}
                      />
                    )}
                  </span>
                  <span className={`pb-4 ${current ? "t-callout font-semibold" : "t-callout"}`}
                        style={{ color: done ? "var(--label)" : "var(--label-secondary)" }}>
                    {s.label}
                  </span>
                </li>
              );
            })}
          </ol>
        )}
        {order.deliveredAt && (
          <p className="t-footnote mt-1 text-[var(--tint)]">
            Delivered {format(new Date(order.deliveredAt), "d MMM, h:mm a")} — Dio has
            started your check-in.
          </p>
        )}
      </div>

      <Group header="Items">
        {order.items.map((i) => (
          <Row
            key={i.medicationId}
            title={`${i.name} ${i.strength}`}
            subtitle={`${i.quantity} × ${naira(i.unitPrice)}`}
            value={naira(i.unitPrice * i.quantity)}
          />
        ))}
        {order.deliveryFee !== undefined && (
          <Row title="Delivery" value={naira(order.deliveryFee)} />
        )}
        <Row
          last
          title={<span className="font-semibold">Total paid</span>}
          value={<span className="font-semibold text-[var(--label)]">{naira(order.total)}</span>}
        />
      </Group>

      <Group header="Delivery">
        <Row
          last
          leading={<MapPin size={16} strokeWidth={2} className="text-[var(--label-secondary)]" />}
          inset={44}
          title={order.deliveryAddress}
        />
      </Group>

      {order.deliveredAt && (
        <div className="mt-[22px]" style={{ marginInline: "var(--margin)" }}>
          <Button variant="filled" className="w-full" href="/app/dio">
            Talk to Dio about your medication
          </Button>
        </div>
      )}
    </Screen>
  );
}
