"use client";

import { useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { MapPin, Phone, Plus, Search } from "lucide-react";
import Shell from "@/components/Shell";
import { Badge, Button, Card, EmptyState, VerifiedBadge } from "@/components/ui";
import { MEDICATIONS, pharmacyById } from "@/lib/demo-data";
import { useApp } from "@/lib/store";
import { naira } from "@/lib/types";

export default function PharmacyDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const pharmacy = pharmacyById(id);
  const addToCart = useApp((s) => s.addToCart);
  const clearCart = useApp((s) => s.clearCart);
  const [query, setQuery] = useState("");
  const [conflict, setConflict] = useState<string | null>(null);
  const [rxBlocked, setRxBlocked] = useState(false);

  const meds = useMemo(
    () =>
      MEDICATIONS.filter(
        (m) =>
          m.pharmacyId === id &&
          (query === "" ||
            m.name.toLowerCase().includes(query.toLowerCase()) ||
            m.category.toLowerCase().includes(query.toLowerCase()))
      ),
    [id, query]
  );

  if (!pharmacy)
    return (
      <Shell role="patient">
        <EmptyState
          title="Pharmacy not found"
          message="This pharmacy may no longer be available."
          action={<Button href="/patient/pharmacies">Back to pharmacies</Button>}
        />
      </Shell>
    );

  const add = (medId: string) => {
    const res = addToCart(medId, pharmacy.id);
    if (!res.ok) {
      if (res.reason === "pharmacy_conflict") setConflict(medId);
      else if (res.reason === "rx_required") setRxBlocked(true);
    }
  };

  return (
    <Shell role="patient">
      <Card className="overflow-hidden mb-4">
        <div className="bg-gradient-to-br from-[#7C3AED] to-[#8B5CF6] p-5 text-white">
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-lg font-bold">{pharmacy.name}</h1>
            <span className="[&>span]:!text-white/90">
              <VerifiedBadge />
            </span>
          </div>
          <p className="flex items-center gap-1.5 text-sm text-white/85 mt-1">
            <MapPin size={14} /> {pharmacy.address}, {pharmacy.city}
          </p>
        </div>
        <div className="p-4 flex gap-2">
          <Button
            variant="secondary"
            onClick={() => alert(`Call ${pharmacy.phone} (demo)`)}
            className="flex-1 !min-h-[40px] text-sm"
          >
            <Phone size={15} /> {pharmacy.phone}
          </Button>
        </div>
      </Card>

      {rxBlocked && (
        <Card className="p-4 mb-4 border-violet-300 bg-violet-50">
          <p className="text-sm font-semibold text-violet-800 mb-1">
            This medication needs a doctor&apos;s prescription
          </p>
          <p className="text-sm text-violet-800/90 mb-3">
            For your safety, prescription-only medicines can&apos;t be bought
            without a valid prescription. Speak to a doctor and they can
            prescribe it for you.
          </p>
          <div className="flex gap-2">
            <Button href="/patient/doctors" className="!min-h-[38px] text-sm">
              See a doctor
            </Button>
            <Button
              variant="ghost"
              onClick={() => setRxBlocked(false)}
              className="!min-h-[38px] text-sm"
            >
              Dismiss
            </Button>
          </div>
        </Card>
      )}

      {conflict && (
        <Card className="p-4 mb-4 border-amber-300 bg-amber-50">
          <p className="text-sm text-amber-800 mb-3">
            Your cart has items from another pharmacy. Each order comes from one
            pharmacy — start a new cart here?
          </p>
          <div className="flex gap-2">
            <Button
              onClick={() => {
                clearCart();
                addToCart(conflict, pharmacy.id);
                setConflict(null);
              }}
              className="!min-h-[38px] text-sm"
            >
              Start new cart
            </Button>
            <Button
              variant="ghost"
              onClick={() => setConflict(null)}
              className="!min-h-[38px] text-sm"
            >
              Keep current cart
            </Button>
          </div>
        </Card>
      )}

      <div className="relative mb-4">
        <Search
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted"
          size={18}
        />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search medications…"
          className="w-full border border-surface-border focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/15 rounded-xl pl-10 pr-4 py-3 text-[16px] outline-none bg-white"
        />
      </div>

      {meds.length === 0 ? (
        <EmptyState
          title="No medications found"
          message="Try a different search term."
        />
      ) : (
        <div className="grid sm:grid-cols-2 gap-3">
          {meds.map((m) => (
            <Card key={m.id} className="p-4 flex flex-col">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-bold text-brand-navy text-sm">
                    {m.name} {m.strength}
                  </p>
                  <p className="text-xs text-text-muted">
                    {m.genericName} · {m.dosageForm}
                  </p>
                </div>
                <Badge tone={m.requiresPrescription ? "purple" : "green"}>
                  {m.requiresPrescription ? "Rx" : "OTC"}
                </Badge>
              </div>
              <p className="text-xs text-text-secondary mt-2 leading-relaxed flex-1">
                {m.description}
              </p>
              <div className="flex items-center justify-between mt-3">
                <span className="font-bold text-brand-navy">{naira(m.price)}</span>
                {m.inStock ? (
                  <Button onClick={() => add(m.id)} className="!min-h-[38px] !px-4 text-sm">
                    <Plus size={15} /> Add
                  </Button>
                ) : (
                  <Badge tone="gray">Out of stock</Badge>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}

      <div className="mt-6 text-center">
        <Button variant="secondary" onClick={() => router.push("/patient/cart")}>
          View cart
        </Button>
      </div>
    </Shell>
  );
}
