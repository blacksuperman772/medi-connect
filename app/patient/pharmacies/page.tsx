"use client";

import Link from "next/link";
import { Clock, MapPin, Star } from "lucide-react";
import Shell, { PageHead } from "@/components/Shell";
import { VerifiedBadge } from "@/components/ui";
import { MEDICATIONS, PHARMACIES } from "@/lib/demo-data";

export default function PharmaciesPage() {
  return (
    <Shell role="patient">
      <PageHead
        eyebrow="Medication"
        title="Verified pharmacies."
        lead="Licensed premises only — the counterfeit problem is the reason this list is short and checked."
      />
      <div className="grid gap-px bg-hair sm:grid-cols-2">
        {PHARMACIES.filter((p) => p.verified).map((p) => {
          const count = MEDICATIONS.filter(
            (m) => m.pharmacyId === p.id && m.inStock
          ).length;
          return (
            <Link
              key={p.id}
              href={`/patient/pharmacies/${p.id}`}
              className="group bg-white p-6 transition-colors duration-300 hover:bg-canvas"
            >
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <h2 className="text-[15px] font-bold tracking-tightest text-ink">{p.name}</h2>
                <VerifiedBadge />
              </div>
              <p className="mt-3 flex items-center gap-2 text-[13px] text-ink-soft">
                <MapPin size={13} strokeWidth={1.6} className="shrink-0 text-ink-mute" />
                {p.address}, {p.city}
              </p>
              <p className="mt-1.5 flex items-center gap-2 text-[13px] text-ink-soft">
                <Clock size={13} strokeWidth={1.6} className="shrink-0 text-ink-mute" />
                Open {p.hoursOpen} – {p.hoursClose}
              </p>
              <div className="mt-5 flex items-center justify-between border-t border-hair pt-4">
                <span className="flex items-center gap-1.5 text-[12.5px] font-semibold text-ink-soft">
                  <Star size={12} fill="currentColor" className="text-amber-500" /> {p.rating}
                </span>
                <span className="text-[12.5px] font-semibold text-green-dark">
                  {count} in stock
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </Shell>
  );
}
