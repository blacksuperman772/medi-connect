"use client";

import { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Search, Sparkles, Star } from "lucide-react";
import Shell from "@/components/Shell";
import { Card, EmptyState, VerifiedBadge } from "@/components/ui";
import { DOCTORS, SPECIALTIES } from "@/lib/demo-data";
import { naira } from "@/lib/types";

function DoctorsList() {
  const params = useSearchParams();
  const dioSpecialty = params.get("specialty") ?? "";
  const caseId = params.get("caseId") ?? "";
  const [query, setQuery] = useState("");
  const [specialty, setSpecialty] = useState(dioSpecialty);

  const filtered = useMemo(() => {
    let list = DOCTORS.filter((d) => d.verified);
    if (specialty) {
      const bySpec = list.filter(
        (d) => d.specialty.toLowerCase() === specialty.toLowerCase()
      );
      // Fallback to full list if no matching specialists (per brief §8.2)
      if (bySpec.length > 0) list = bySpec;
    }
    if (query)
      list = list.filter(
        (d) =>
          d.name.toLowerCase().includes(query.toLowerCase()) ||
          d.specialty.toLowerCase().includes(query.toLowerCase())
      );
    return list;
  }, [query, specialty]);

  return (
    <>
      {dioSpecialty && (
        <div className="flex items-center gap-2 bg-surface-light border border-brand-teal/30 rounded-xl p-3 mb-4">
          <Sparkles className="text-brand-teal shrink-0" size={18} />
          <p className="text-sm text-brand-teal2 font-medium">
            Dio matched you with {dioSpecialty} specialists based on your
            symptoms
          </p>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-2 mb-5">
        <div className="relative flex-1">
          <Search
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted"
            size={18}
          />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search doctors or specialties…"
            className="w-full border border-surface-border focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/15 rounded-xl pl-10 pr-4 py-3 text-[16px] outline-none bg-white"
          />
        </div>
        <select
          value={specialty}
          onChange={(e) => setSpecialty(e.target.value)}
          className="border border-surface-border focus:border-brand-teal rounded-xl px-4 py-3 text-[16px] outline-none bg-white text-text-primary"
        >
          <option value="">All specialties</option>
          {SPECIALTIES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No doctors found"
          message="Try a different search or clear the specialty filter."
        />
      ) : (
        <div className="grid sm:grid-cols-2 gap-3">
          {filtered.map((d) => (
            <Link
              key={d.id}
              href={`/patient/doctors/${d.id}${caseId ? `?caseId=${caseId}` : ""}`}
            >
              <Card hover className="p-4 h-full">
                <div className="flex items-start gap-3">
                  <span className="w-12 h-12 rounded-full bg-gradient-to-br from-[#1D4ED8] to-[#4F46E5] text-white font-bold flex items-center justify-center text-lg shrink-0">
                    {d.name.replace("Dr. ", "").charAt(0)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="font-bold text-brand-navy text-sm">{d.name}</p>
                      <VerifiedBadge />
                    </div>
                    <p className="text-xs text-brand-teal font-semibold">
                      {d.specialty}
                    </p>
                    <p className="text-xs text-text-muted mt-0.5">
                      {d.hospital} · {d.yearsExperience} yrs
                    </p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="flex items-center gap-1 text-xs text-amber-600 font-semibold">
                        <Star size={13} fill="currentColor" /> {d.rating}
                      </span>
                      <span className="text-sm font-bold text-brand-navy">
                        {naira(d.fee)}
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}

export default function DoctorsPage() {
  return (
    <Shell role="patient" title="Find a doctor">
      <Suspense>
        <DoctorsList />
      </Suspense>
    </Shell>
  );
}
