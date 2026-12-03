"use client";

import { Minus, Plus, Trash2 } from "lucide-react";
import Shell, { PageHead } from "@/components/Shell";
import { Button, EmptyState } from "@/components/ui";
import { medicationById, pharmacyById } from "@/lib/demo-data";
import { useApp } from "@/lib/store";
import { naira } from "@/lib/types";

export default function CartPage() {
  const cart = useApp((s) => s.cart);
  const cartPharmacyId = useApp((s) => s.cartPharmacyId);
  const setCartQty = useApp((s) => s.setCartQty);

  const items = cart
    .map((c) => ({ ...c, med: medicationById(c.medicationId) }))
    .filter((c) => c.med);
  const total = items.reduce((s, i) => s + i.med!.price * i.quantity, 0);
  const pharmacy = cartPharmacyId ? pharmacyById(cartPharmacyId) : null;

  return (
    <Shell role="patient">
      <PageHead eyebrow="Order" title="Your cart." />
      {items.length === 0 ? (
        <EmptyState
          title="Your cart is empty"
          message="Browse a pharmacy or ask Dio what you need — it can point you to the right medication."
          action={<Button href="/patient/pharmacies">Browse pharmacies</Button>}
        />
      ) : (
        <>
          {pharmacy && (
            <p className="mb-6 text-[13.5px] text-ink-soft">
              Ordering from{" "}
              <span className="font-semibold text-ink">{pharmacy.name}</span>,{" "}
              {pharmacy.city}
            </p>
          )}
          <div className="border-t border-hair">
            {items.map(({ med, quantity }) => (
              <div
                key={med!.id}
                className="flex flex-wrap items-center gap-4 border-b border-hair py-5"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[14.5px] font-semibold text-ink">
                    {med!.name} {med!.strength}
                  </p>
                  <p className="mt-1 text-[12.5px] text-ink-mute">
                    {naira(med!.price)} each
                  </p>
                </div>
                <div className="flex items-center border border-hair">
                  <button
                    onClick={() => setCartQty(med!.id, quantity - 1)}
                    className="flex h-10 w-10 items-center justify-center text-ink-mute transition-colors hover:bg-canvas hover:text-ink"
                    aria-label={quantity === 1 ? "Remove" : "Decrease quantity"}
                  >
                    {quantity === 1 ? <Trash2 size={14} strokeWidth={1.7} /> : <Minus size={14} strokeWidth={1.7} />}
                  </button>
                  <span className="w-9 text-center text-[14px] font-bold text-ink">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setCartQty(med!.id, quantity + 1)}
                    className="flex h-10 w-10 items-center justify-center text-ink-mute transition-colors hover:bg-canvas hover:text-ink"
                    aria-label="Increase quantity"
                  >
                    <Plus size={14} strokeWidth={1.7} />
                  </button>
                </div>
                <span className="w-24 text-right text-[14.5px] font-bold tracking-tightest text-ink">
                  {naira(med!.price * quantity)}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-8 flex items-end justify-between border-t-2 border-ink pt-5">
            <span className="text-[12px] uppercase tracking-[0.14em] text-ink-mute">
              Subtotal
            </span>
            <span className="text-[clamp(1.4rem,3.4vw,1.9rem)] font-extrabold leading-none tracking-tightest text-ink">
              {naira(total)}
            </span>
          </div>
          <Button href="/patient/checkout" variant="accent" className="mt-8 w-full">
            Proceed to checkout
          </Button>
        </>
      )}
    </Shell>
  );
}
