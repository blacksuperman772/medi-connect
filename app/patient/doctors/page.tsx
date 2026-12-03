"use client";

import { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Search, Sparkles, Star } from "lucide-react";
import Shell, { PageHead } from "@/components/Shell";
import { EYEBROW, EmptyState, VerifiedBadge } from "@/components/ui";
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
        <div className="mb-8 flex items-start gap-3 border-l-2 border-green-dark pl-4">
          <Sparkles className="mt-0.5 shrink-0 text-green-dark" size={16} strokeWidth={1.5} />
          <div>
            <p className={EYEBROW}>Matched by Dio</p>
            <p className="mt-1.5 text-[13.5px] leading-[1.6] text-ink-soft">
              These are {dioSpecialty} specialists, picked from what you
              described.
            </p>
          </div>
        </div>
      )}

      <div className="mb-8 flex flex-col gap-2 sm:flex-row">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-mute"
            size={16}
            strokeWidth={1.6}
          />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search doctors or specialties…"
            aria-label="Search doctors"
            className="w-full border border-hair bg-white py-3 pl-11 pr-4 text-[16px] text-ink outline-none transition-colors duration-200 placeholder:text-ink-mute/70 focus:border-blue"
          />
        </div>
        <select
          value={specialty}
          onChange={(e) => setSpecialty(e.target.value)}
          aria-label="Filter by specialty"
          className="appearance-none border border-hair bg-white px-4 py-3 text-[16px] text-ink outline-none transition-colors duration-200 focus:border-blue"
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
        <div className="grid gap-px bg-hair sm:grid-cols-2">
          {filtered.map((d) => (
            <Link
              key={d.id}
              href={`/patient/doctors/${d.id}${caseId ? `?caseId=${caseId}` : ""}`}
              className="group bg-white p-6 transition-colors duration-300 hover:bg-canvas"
            >
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <p className="text-[15px] font-bold tracking-tightest text-ink">
                  {d.name}
                </p>
                <VerifiedBadge />
              </div>
              <p className="mt-1.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-blue">
                {d.specialty}
              </p>
              <p className="mt-2 text-[13px] text-ink-soft">
                {d.hospital} · {d.yearsExperience} yrs
              </p>
              <div className="mt-5 flex items-center justify-between border-t border-hair pt-4">
                <span className="flex items-center gap-1.5 text-[12.5px] font-semibold text-ink-soft">
                  <Star size={12} fill="currentColor" className="text-amber-500" /> {d.rating}
                </span>
                <span className="text-[15px] font-bold tracking-tightest text-ink">
                  {naira(d.fee)}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}

export default function DoctorsPage() {
  return (
    <Shell role="patient">
      <PageHead
        eyebrow="Consultations"
        title="Find a doctor."
        lead="Every doctor here is verified against the national medical register. You see the fee before you book."
      />
      <Suspense>
        <DoctorsList />
      </Suspense>
    </Shell>
  );
}
