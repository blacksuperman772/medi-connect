"use client";

import { useState } from "react";
import { CheckCircle2, Lock } from "lucide-react";
import Shell from "@/components/Shell";
import { Button, Card, EmptyState, Input } from "@/components/ui";
import { medicationById, pharmacyById } from "@/lib/demo-data";
import { useApp } from "@/lib/store";
import { naira, Order } from "@/lib/types";

export default function CheckoutPage() {
  const cart = useApp((s) => s.cart);
  const cartPharmacyId = useApp((s) => s.cartPharmacyId);
  const placeOrder = useApp((s) => s.placeOrder);
  const user = useApp((s) => s.currentUser);

  const [address, setAddress] = useState("");
  const [paying, setPaying] = useState(false);
  const [placed, setPlaced] = useState<Order | null>(null);
  const [error, setError] = useState("");

  const items = cart
    .map((c) => ({ ...c, med: medicationById(c.medicationId) }))
    .filter((c) => c.med);
  const total = items.reduce((s, i) => s + i.med!.price * i.quantity, 0);
  const delivery = 1500;
  const pharmacy = cartPharmacyId ? pharmacyById(cartPharmacyId) : null;

  if (placed)
    return (
      <Shell role="patient">
        <div className="flex flex-col items-center text-center py-16">
          <CheckCircle2 className="text-brand-green mb-4" size={56} />
          <h2 className="text-xl font-bold text-brand-navy mb-1">
            Payment successful
          </h2>
          <p className="text-sm text-text-secondary max-w-xs mb-1">
            {pharmacyById(placed.pharmacyId)?.name} has received your order.
          </p>
          <p className="text-xs text-text-muted mb-6">
            Ref: {placed.paystackReference}
          </p>
          <div className="flex gap-2">
            <Button href={`/patient/orders/${placed.id}`}>Track order</Button>
            <Button variant="secondary" href="/patient/dashboard">
              Dashboard
            </Button>
          </div>
        </div>
      </Shell>
    );

  if (items.length === 0)
    return (
      <Shell role="patient" title="Checkout">
        <EmptyState
          title="Nothing to check out"
          message="Add medications to your cart first."
          action={<Button href="/patient/pharmacies">Browse pharmacies</Button>}
        />
      </Shell>
    );

  const pay = async () => {
    if (!address.trim()) {
      setError("Enter your delivery address.");
      return;
    }
    setError("");
    setPaying(true);
    // Demo: simulate Paystack inline checkout + webhook confirmation
    await new Promise((r) => setTimeout(r, 1400));
    const order = placeOrder(address.trim());
    setPaying(false);
    setPlaced(order);
  };

  return (
    <Shell role="patient" title="Checkout">
      <Card className="p-4 mb-4">
        <h2 className="font-bold text-brand-navy text-sm mb-3">
          Order summary — {pharmacy?.name}
        </h2>
        <div className="space-y-1.5 text-sm">
          {items.map(({ med, quantity }) => (
            <div key={med!.id} className="flex justify-between text-text-secondary">
              <span>
                {med!.name} {med!.strength} × {quantity}
              </span>
              <span>{naira(med!.price * quantity)}</span>
            </div>
          ))}
          <div className="flex justify-between text-text-secondary">
            <span>Delivery</span>
            <span>{naira(delivery)}</span>
          </div>
          <div className="flex justify-between font-bold text-brand-navy pt-2 border-t border-surface-border">
            <span>Total</span>
            <span>{naira(total + delivery)}</span>
          </div>
        </div>
      </Card>

      <Card className="p-4 mb-4">
        <h2 className="font-bold text-brand-navy text-sm mb-3">Delivery details</h2>
        <div className="space-y-3">
          <Input
            label="Delivery address"
            value={address}
            onChange={setAddress}
            placeholder="Street, area, city"
          />
          <p className="text-xs text-text-muted">
            Delivering to {user?.fullName} · {user?.city}
          </p>
        </div>
      </Card>

      {error && <p className="text-sm text-red-600 mb-3">{error}</p>}

      <Button onClick={pay} disabled={paying} className="w-full">
        <Lock size={16} />
        {paying ? "Processing via Paystack…" : `Pay ${naira(total + delivery)} with Paystack`}
      </Button>
      <p className="text-xs text-text-muted text-center mt-3">
        Demo mode: payment is simulated. In production this opens Paystack
        inline checkout in NGN.
      </p>
    </Shell>
  );
}
