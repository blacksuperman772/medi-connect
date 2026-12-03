"use client";

import { useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { BadgeCheck, Plus, Check } from "lucide-react";
import Screen from "@/components/ios/Screen";
import { Group, Row } from "@/components/ios/List";
import { Button, SearchField } from "@/components/ios/controls";
import { MEDICATIONS, pharmacyById } from "@/lib/demo-data";
import { useApp } from "@/lib/store";
import { naira } from "@/lib/types";

export default function PharmacyScreen() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const pharmacy = pharmacyById(id);
  const addToCart = useApp((s) => s.addToCart);
  const clearCart = useApp((s) => s.clearCart);
  const cart = useApp((s) => s.cart);

  const [query, setQuery] = useState("");
  const [rxBlocked, setRxBlocked] = useState(false);
  const [conflict, setConflict] = useState<string | null>(null);

  const meds = useMemo(
    () =>
      MEDICATIONS.filter(
        (m) =>
          m.pharmacyId === id &&
          (!query || `${m.name} ${m.genericName} ${m.category}`.toLowerCase().includes(query.toLowerCase()))
      ),
    [id, query]
  );

  if (!pharmacy)
    return (
      <Screen title="Pharmacy" largeTitle={false} back backLabel="Care">
        <Group>
          <Row last title="Pharmacy not found" href="/app/care?tab=pharmacy" />
        </Group>
      </Screen>
    );

  const add = (medId: string) => {
    const res = addToCart(medId, pharmacy.id);
    if (!res.ok) {
      if (res.reason === "rx_required") setRxBlocked(true);
      else setConflict(medId);
    }
  };

  const inCart = (medId: string) => cart.some((c) => c.medicationId === medId);
  const cartCount = cart.reduce((n, c) => n + c.quantity, 0);

  return (
    <Screen
      title={pharmacy.name}
      largeTitle={false}
      back
      backLabel="Care"
      trailing={
        cartCount > 0 ? (
          <Button size="sm" variant="plain" href="/app/meds?tab=cart">
            Cart ({cartCount})
          </Button>
        ) : null
      }
    >
      <div className="px-[var(--margin)] pt-1">
        <h1 className="t-title2 flex items-center gap-1.5">
          {pharmacy.name}
          <BadgeCheck
            size={17}
            strokeWidth={2.4}
            aria-label="Licence verified"
            className="shrink-0 text-[var(--tint)]"
          />
        </h1>
        <p className="t-subhead mt-[2px] text-[var(--label-secondary)]">
          {pharmacy.address}, {pharmacy.city} · Open {pharmacy.hoursOpen}–{pharmacy.hoursClose}
        </p>
      </div>

      <div className="px-[var(--margin)] pt-4">
        <SearchField value={query} onChange={setQuery} placeholder="Search medicine" />
      </div>

      {rxBlocked && (
        <Group footer="Prescription-only medicine can't be bought without a valid prescription. A doctor can issue one.">
          <Row title="This needs a prescription" subtitle="For your safety" />
          <Row last>
            <span className="flex gap-2 py-1">
              <Button size="sm" variant="tinted" href="/app/care">
                See a doctor
              </Button>
              <Button size="sm" variant="gray" onClick={() => setRxBlocked(false)}>
                Dismiss
              </Button>
            </span>
          </Row>
        </Group>
      )}

      {conflict && (
        <Group footer="Each order ships from a single pharmacy.">
          <Row title="Your cart has items from another pharmacy" />
          <Row last>
            <span className="flex gap-2 py-1">
              <Button
                size="sm"
                variant="tinted"
                onClick={() => {
                  clearCart();
                  addToCart(conflict, pharmacy.id);
                  setConflict(null);
                }}
              >
                Start new cart
              </Button>
              <Button size="sm" variant="gray" onClick={() => setConflict(null)}>
                Keep current
              </Button>
            </span>
          </Row>
        </Group>
      )}

      <Group header={`${meds.length} item${meds.length === 1 ? "" : "s"}`}>
        {meds.length === 0 ? (
          <Row last title="Nothing matches that search" />
        ) : (
          meds.map((m, i) => (
            <Row
              key={m.id}
              last={i === meds.length - 1}
              title={`${m.name} ${m.strength}`}
              subtitle={
                <>
                  {m.genericName} · {m.dosageForm}
                  {m.requiresPrescription && (
                    <span className="ml-1.5 font-semibold text-[var(--blue)]">Rx</span>
                  )}
                </>
              }
              trailing={
                <span className="flex items-center gap-2.5">
                  <span className="t-subhead tabular-nums">{naira(m.price)}</span>
                  {!m.inStock ? (
                    <span className="t-caption text-[var(--label-tertiary)]">
                      Out of stock
                    </span>
                  ) : (
                    <button
                      onClick={() => add(m.id)}
                      aria-label={`Add ${m.name}`}
                      className="pressable-dim flex h-[30px] w-[30px] items-center justify-center rounded-full"
                      style={{
                        background: inCart(m.id) ? "var(--tint)" : "var(--sys-fill-tertiary)",
                        color: inCart(m.id) ? "var(--on-tint)" : "var(--tint)",
                      }}
                    >
                      {inCart(m.id) ? (
                        <Check size={15} strokeWidth={3} />
                      ) : (
                        <Plus size={16} strokeWidth={2.6} />
                      )}
                    </button>
                  )}
                </span>
              }
            />
          ))
        )}
      </Group>

      {cartCount > 0 && (
        <div className="mt-[22px]" style={{ marginInline: "var(--margin)" }}>
          <Button
            variant="filled"
            className="w-full"
            onClick={() => router.push("/app/meds?tab=cart")}
          >
            View cart ({cartCount})
          </Button>
        </div>
      )}
    </Screen>
  );
}
