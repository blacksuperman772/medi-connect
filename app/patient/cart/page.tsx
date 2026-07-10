"use client";

import { Minus, Plus, Trash2 } from "lucide-react";
import Shell from "@/components/Shell";
import { Button, Card, EmptyState } from "@/components/ui";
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
    <Shell role="patient" title="Your cart">
      {items.length === 0 ? (
        <EmptyState
          title="Your cart is empty"
          message="Browse a pharmacy or ask Dio what you need — it can point you to the right medication."
          action={<Button href="/patient/pharmacies">Browse pharmacies</Button>}
        />
      ) : (
        <>
          {pharmacy && (
            <p className="text-sm text-text-secondary mb-4">
              Ordering from{" "}
              <span className="font-semibold text-brand-navy">
                {pharmacy.name}
              </span>
              , {pharmacy.city}
            </p>
          )}
          <div className="space-y-2 mb-5">
            {items.map(({ med, quantity }) => (
              <Card key={med!.id} className="p-4 flex items-center gap-3">
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-brand-navy text-sm truncate">
                    {med!.name} {med!.strength}
                  </p>
                  <p className="text-xs text-text-muted">
                    {naira(med!.price)} each
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setCartQty(med!.id, quantity - 1)}
                    className="w-9 h-9 rounded-lg border border-surface-border flex items-center justify-center text-text-secondary hover:border-brand-teal"
                    aria-label="Decrease"
                  >
                    {quantity === 1 ? <Trash2 size={15} /> : <Minus size={15} />}
                  </button>
                  <span className="w-6 text-center font-bold text-sm">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setCartQty(med!.id, quantity + 1)}
                    className="w-9 h-9 rounded-lg border border-surface-border flex items-center justify-center text-text-secondary hover:border-brand-teal"
                    aria-label="Increase"
                  >
                    <Plus size={15} />
                  </button>
                </div>
                <span className="font-bold text-brand-navy text-sm w-20 text-right">
                  {naira(med!.price * quantity)}
                </span>
              </Card>
            ))}
          </div>
          <Card className="p-4 flex items-center justify-between mb-4">
            <span className="text-sm text-text-secondary">Total</span>
            <span className="text-xl font-bold text-brand-navy">
              {naira(total)}
            </span>
          </Card>
          <Button href="/patient/checkout" className="w-full">
            Proceed to checkout
          </Button>
        </>
      )}
    </Shell>
  );
}
