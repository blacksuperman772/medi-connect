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
      <header className="mb-10 border-b border-hair pb-7">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <h1
            className="font-extrabold leading-[1.05] tracking-tightest text-ink"
            style={{ fontSize: "clamp(1.6rem, 3.4vw, 2.3rem)" }}
          >
            {pharmacy.name}
          </h1>
          <VerifiedBadge />
        </div>
        <p className="mt-3 flex items-center gap-2 text-[13.5px] text-ink-soft">
          <MapPin size={14} strokeWidth={1.6} className="shrink-0 text-ink-mute" />
          {pharmacy.address}, {pharmacy.city}
        </p>
        <Button
          size="sm"
          variant="secondary"
          onClick={() => alert(`Call ${pharmacy.phone} (demo)`)}
          className="mt-5"
        >
          <Phone size={14} strokeWidth={1.8} /> {pharmacy.phone}
        </Button>
      </header>

      {rxBlocked && (
        <Card className="mb-8 border-l-2 border-l-blue p-5">
          <p className="text-[14px] font-bold tracking-tightest text-ink">
            This medication needs a doctor&apos;s prescription
          </p>
          <p className="mb-5 mt-2 max-w-[56ch] text-[13.5px] leading-[1.7] text-ink-soft">
            For your safety, prescription-only medicines can&apos;t be bought
            without a valid prescription. Speak to a doctor and they can
            prescribe it for you.
          </p>
          <div className="flex gap-2">
            <Button size="sm" href="/patient/doctors">
              See a doctor
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setRxBlocked(false)}>
              Dismiss
            </Button>
          </div>
        </Card>
      )}

      {conflict && (
        <Card className="mb-8 border-l-2 border-l-amber-600 p-5">
          <p className="mb-5 max-w-[56ch] text-[13.5px] leading-[1.7] text-ink-soft">
            Your cart has items from another pharmacy. Each order comes from one
            pharmacy — start a new cart here?
          </p>
          <div className="flex gap-2">
            <Button
              size="sm"
              onClick={() => {
                clearCart();
                addToCart(conflict, pharmacy.id);
                setConflict(null);
              }}
            >
              Start new cart
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setConflict(null)}>
              Keep current cart
            </Button>
          </div>
        </Card>
      )}

      <div className="relative mb-8">
        <Search
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-mute"
          size={16}
          strokeWidth={1.6}
        />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search medications…"
          aria-label="Search medications"
          className="w-full border border-hair bg-white py-3 pl-11 pr-4 text-[16px] text-ink outline-none transition-colors duration-200 placeholder:text-ink-mute/70 focus:border-blue"
        />
      </div>

      {meds.length === 0 ? (
        <EmptyState
          title="No medications found"
          message="Try a different search term."
        />
      ) : (
        <div className="grid gap-px bg-hair sm:grid-cols-2">
          {meds.map((m) => (
            <div key={m.id} className="flex flex-col bg-white p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[14.5px] font-bold tracking-tightest text-ink">
                    {m.name} {m.strength}
                  </p>
                  <p className="mt-1 text-[12.5px] text-ink-mute">
                    {m.genericName} · {m.dosageForm}
                  </p>
                </div>
                <Badge tone={m.requiresPrescription ? "blue" : "green"}>
                  {m.requiresPrescription ? "Rx" : "OTC"}
                </Badge>
              </div>
              <p className="mt-3 flex-1 text-[13px] leading-[1.7] text-ink-soft">
                {m.description}
              </p>
              <div className="mt-5 flex items-center justify-between border-t border-hair pt-4">
                <span className="text-[15px] font-bold tracking-tightest text-ink">
                  {naira(m.price)}
                </span>
                {m.inStock ? (
                  <Button size="sm" onClick={() => add(m.id)}>
                    <Plus size={14} strokeWidth={1.8} /> Add
                  </Button>
                ) : (
                  <Badge tone="gray">Out of stock</Badge>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-10 border-t border-hair pt-7">
        <Button variant="secondary" onClick={() => router.push("/patient/cart")}>
          View cart
        </Button>
      </div>
    </Shell>
  );
}
