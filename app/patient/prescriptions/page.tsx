"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { format } from "date-fns";
import { AlertTriangle, ShoppingCart } from "lucide-react";
import Shell, { PageHead } from "@/components/Shell";
import { Badge, Button, EYEBROW, EmptyState, SectionHead } from "@/components/ui";
import { MEDICATIONS, pharmacyById } from "@/lib/demo-data";
import { planPrescriptionOrder } from "@/lib/prescriptions";
import { useApp } from "@/lib/store";
import { Prescription, naira } from "@/lib/types";

function PrescriptionCard({ p }: { p: Prescription }) {
  const router = useRouter();
  const addToCart = useApp((s) => s.addToCart);
  const clearCart = useApp((s) => s.clearCart);
  const [conflict, setConflict] = useState(false);

  const plan = planPrescriptionOrder(p.items, MEDICATIONS);
  const pharmacy = plan.pharmacyId ? pharmacyById(plan.pharmacyId) : null;
  const total = plan.lines.reduce((s, l) => s + l.med.price * l.item.quantity, 0);

  const order = (force = false) => {
    if (!plan.pharmacyId) return;
    if (force) clearCart();
    for (const line of plan.lines) {
      const res = addToCart(line.med.id, plan.pharmacyId);
      if (!res.ok && res.reason === "pharmacy_conflict") {
        setConflict(true);
        return;
      }
      // Each add puts one unit in; top up to the prescribed quantity.
      if (line.item.quantity > 1)
        useApp.getState().setCartQty(line.med.id, line.item.quantity);
    }
    router.push("/patient/cart");
  };

  return (
    <article className="border border-hair bg-white p-6 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className={EYEBROW}>{p.doctorName}</p>
          <h3 className="mt-2 text-[17px] font-bold tracking-tightest text-ink">
            {p.diagnosis}
          </h3>
          <p className="mt-1.5 text-[12.5px] text-ink-mute">
            Issued {format(new Date(p.createdAt), "d MMM yyyy")}
          </p>
        </div>
        <Badge tone={p.dispensed ? "gray" : "green"}>
          {p.dispensed ? "Dispensed" : "Active"}
        </Badge>
      </div>

      {p.notes && (
        <p className="mt-6 border-l-2 border-green-dark pl-4 text-[13.5px] leading-[1.75] text-ink-soft">
          {p.notes}
        </p>
      )}

      <div className="mt-7 border-t border-hair">
        {p.items.map((i) => (
          <div
            key={i.name}
            className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-hair py-3.5 last:border-0"
          >
            <span className="text-[14px] font-semibold text-ink">
              {i.name} {i.dosage}
            </span>
            <span className="text-[12.5px] text-ink-mute">
              {[i.frequency, i.duration, i.quantity > 1 && `×${i.quantity}`]
                .filter(Boolean)
                .join(" · ")}
            </span>
          </div>
        ))}
      </div>

      {plan.unavailable.length > 0 && (
        <p className="mt-5 flex items-start gap-2 text-[12.5px] leading-[1.7] text-amber-700">
          <AlertTriangle size={14} strokeWidth={1.7} className="mt-0.5 shrink-0" />
          No verified pharmacy has {plan.unavailable.join(", ")} in stock right
          now. You can still order the rest.
        </p>
      )}

      {conflict ? (
        <div className="mt-7 border-t border-hair pt-6">
          <p className="max-w-[56ch] text-[13.5px] leading-[1.7] text-ink-soft">
            Your cart already has items from another pharmacy. Each order comes
            from one pharmacy — start a new cart with this prescription?
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button size="sm" onClick={() => order(true)}>
              Start new cart
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setConflict(false)}>
              Keep current cart
            </Button>
          </div>
        </div>
      ) : (
        plan.pharmacyId && (
          <div className="mt-7 flex flex-wrap items-end justify-between gap-4 border-t border-hair pt-6">
            <div>
              <p className={EYEBROW}>From {pharmacy?.name}</p>
              <p className="mt-1.5 text-[clamp(1.2rem,3vw,1.6rem)] font-extrabold leading-none tracking-tightest text-ink">
                {naira(total)}
              </p>
            </div>
            <Button variant="accent" onClick={() => order()}>
              <ShoppingCart size={15} strokeWidth={1.8} /> Order this prescription
            </Button>
          </div>
        )
      )}
    </article>
  );
}

export default function PrescriptionsPage() {
  const prescriptions = useApp((s) => s.prescriptions);

  return (
    <Shell role="patient">
      <PageHead
        eyebrow="From your doctors"
        title="Prescriptions."
        lead="Everything a doctor has prescribed you, in one place. Prescription-only medicine unlocks here — you can order it straight from a verified pharmacy."
      />

      {prescriptions.length === 0 ? (
        <EmptyState
          title="No prescriptions yet"
          message="After a consultation, whatever your doctor prescribes appears here — and the pharmacy can dispense it without you carrying a piece of paper across town."
          action={<Button href="/patient/doctors">See a doctor</Button>}
        />
      ) : (
        <>
          <SectionHead
            eyebrow={`${prescriptions.length} on record`}
            title="Your prescriptions"
          />
          <div className="space-y-5">
            {prescriptions.map((p) => (
              <PrescriptionCard key={p.id} p={p} />
            ))}
          </div>
        </>
      )}
    </Shell>
  );
}
