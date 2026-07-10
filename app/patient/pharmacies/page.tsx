"use client";

import Link from "next/link";
import { Clock, MapPin, Star } from "lucide-react";
import Shell from "@/components/Shell";
import { Card, VerifiedBadge } from "@/components/ui";
import { MEDICATIONS, PHARMACIES } from "@/lib/demo-data";

export default function PharmaciesPage() {
  return (
    <Shell role="patient" title="Pharmacies">
      <div className="grid sm:grid-cols-2 gap-3">
        {PHARMACIES.filter((p) => p.verified).map((p) => {
          const count = MEDICATIONS.filter(
            (m) => m.pharmacyId === p.id && m.inStock
          ).length;
          return (
            <Link key={p.id} href={`/patient/pharmacies/${p.id}`}>
              <Card hover className="p-4 h-full">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <h2 className="font-bold text-brand-navy">{p.name}</h2>
                  <VerifiedBadge />
                </div>
                <p className="flex items-center gap-1.5 text-xs text-text-secondary">
                  <MapPin size={13} className="text-brand-teal shrink-0" />
                  {p.address}, {p.city}
                </p>
                <p className="flex items-center gap-1.5 text-xs text-text-secondary mt-1">
                  <Clock size={13} className="text-brand-teal shrink-0" />
                  Open {p.hoursOpen} – {p.hoursClose}
                </p>
                <div className="flex items-center justify-between mt-3">
                  <span className="flex items-center gap-1 text-xs text-amber-600 font-semibold">
                    <Star size={13} fill="currentColor" /> {p.rating}
                  </span>
                  <span className="text-xs font-semibold text-brand-teal">
                    {count} items in stock
                  </span>
                </div>
              </Card>
            </Link>
          );
        })}
      </div>
    </Shell>
  );
}
