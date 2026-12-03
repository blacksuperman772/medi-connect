"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Star, BadgeCheck, MapPin, Clock, Sparkles } from "lucide-react";
import Screen from "@/components/ios/Screen";
import { Group, Row } from "@/components/ios/List";
import { SearchField, Segmented } from "@/components/ios/controls";
import { DOCTORS, MEDICATIONS, NURSES, PHARMACIES } from "@/lib/demo-data";
import { naira } from "@/lib/types";

type Tab = "doctors" | "nurses" | "pharmacy";

/** Verified tick — the trust signal this product is built on. */
function Verified() {
  return (
    <BadgeCheck
      size={14}
      strokeWidth={2.4}
      aria-label="Licence verified"
      className="inline-block shrink-0 align-[-2px] text-[var(--tint)]"
    />
  );
}

function Rating({ value }: { value: number }) {
  return (
    <span className="inline-flex items-center gap-[3px] t-caption text-[var(--label-secondary)]">
      <Star size={11} fill="currentColor" className="text-[#ff9500]" aria-hidden />
      {value}
    </span>
  );
}

function CareList() {
  const params = useSearchParams();
  const dioSpecialty = params.get("specialty") ?? "";
  const caseId = params.get("caseId") ?? "";
  const paramTab = params.get("tab") as Tab | null;

  const [tab, setTab] = useState<Tab>(paramTab ?? "doctors");
  // Follow the query on client-side navigations, which do not remount.
  useEffect(() => {
    if (paramTab) setTab(paramTab);
  }, [paramTab]);
  const [query, setQuery] = useState("");

  const doctors = useMemo(() => {
    let list = DOCTORS.filter((d) => d.verified);
    if (dioSpecialty) {
      const bySpec = list.filter(
        (d) => d.specialty.toLowerCase() === dioSpecialty.toLowerCase()
      );
      if (bySpec.length > 0) list = bySpec;
    }
    if (query)
      list = list.filter((d) =>
        `${d.name} ${d.specialty} ${d.hospital}`.toLowerCase().includes(query.toLowerCase())
      );
    return list;
  }, [query, dioSpecialty]);

  const nurses = useMemo(
    () =>
      NURSES.filter(
        (n) =>
          n.verified &&
          (!query || `${n.name} ${n.qualification}`.toLowerCase().includes(query.toLowerCase()))
      ),
    [query]
  );

  const pharmacies = useMemo(
    () =>
      PHARMACIES.filter(
        (p) =>
          p.verified &&
          (!query || `${p.name} ${p.city}`.toLowerCase().includes(query.toLowerCase()))
      ),
    [query]
  );

  return (
    <>
      <div className="px-[var(--margin)] pb-2 pt-2">
        <SearchField value={query} onChange={setQuery} placeholder="Search care" />
      </div>
      <div className="px-[var(--margin)] pb-1">
        <Segmented<Tab>
          value={tab}
          onChange={setTab}
          options={[
            { value: "doctors", label: "Doctors" },
            { value: "nurses", label: "Nurses" },
            { value: "pharmacy", label: "Pharmacy" },
          ]}
        />
      </div>

      {dioSpecialty && tab === "doctors" && (
        <div
          className="mt-4 flex items-start gap-2.5 p-3.5"
          style={{
            marginInline: "var(--margin)",
            background: "var(--tint-wash)",
            borderRadius: "var(--radius-card)",
          }}
        >
          <Sparkles size={15} strokeWidth={2.2} className="mt-[2px] shrink-0 text-[var(--tint)]" />
          <p className="t-footnote text-[var(--label)]">
            Dio matched you with {dioSpecialty} specialists based on what you described.
          </p>
        </div>
      )}

      {tab === "doctors" && (
        <Group
          header={`${doctors.length} verified`}
          footer="Every doctor is checked against the national medical register before they appear here."
        >
          {doctors.length === 0 ? (
            <Row last title="No doctors found" subtitle="Try a different search." />
          ) : (
            doctors.map((d, i) => (
              <Row
                key={d.id}
                href={`/app/care/doctor/${d.id}${caseId ? `?caseId=${caseId}` : ""}`}
                last={i === doctors.length - 1}
                title={
                  <span className="flex items-center gap-1.5">
                    {d.name} <Verified />
                  </span>
                }
                subtitle={
                  <span className="flex flex-wrap items-center gap-x-2">
                    <span className="font-medium text-[var(--label)]">{d.specialty}</span>
                    <span aria-hidden>·</span>
                    <Rating value={d.rating} />
                    <span aria-hidden>·</span>
                    <span>{d.yearsExperience} yrs</span>
                  </span>
                }
                value={naira(d.fee)}
              />
            ))
          )}
        </Group>
      )}

      {tab === "nurses" && (
        <Group header={`${nurses.length} available`} footer="Billed per minute of chat.">
          {nurses.map((n, i) => (
            <Row
              key={n.id}
              last={i === nurses.length - 1}
              title={
                <span className="flex items-center gap-1.5">
                  {n.name} <Verified />
                </span>
              }
              subtitle={
                <span className="flex flex-wrap items-center gap-x-2">
                  <span>{n.qualification}</span>
                  <span aria-hidden>·</span>
                  <Rating value={n.rating} />
                </span>
              }
              value={`${naira(n.ratePerMin)}/min`}
            />
          ))}
        </Group>
      )}

      {tab === "pharmacy" && (
        <Group
          header={`${pharmacies.length} verified`}
          footer="Licensed premises only — the reason this list is short and checked."
        >
          {pharmacies.map((p, i) => {
            const count = MEDICATIONS.filter((m) => m.pharmacyId === p.id && m.inStock).length;
            return (
              <Row
                key={p.id}
                href={`/app/care/pharmacy/${p.id}`}
                last={i === pharmacies.length - 1}
                title={
                  <span className="flex items-center gap-1.5">
                    {p.name} <Verified />
                  </span>
                }
                subtitle={
                  <span className="space-y-[3px]">
                    <span className="flex items-center gap-1.5">
                      <MapPin size={11} strokeWidth={2.2} aria-hidden /> {p.city}
                      <span aria-hidden>·</span>
                      <Rating value={p.rating} />
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock size={11} strokeWidth={2.2} aria-hidden /> {p.hoursOpen}–
                      {p.hoursClose} · {count} in stock
                    </span>
                  </span>
                }
              />
            );
          })}
        </Group>
      )}
    </>
  );
}

export default function CareScreen() {
  return (
    <Screen title="Care">
      <Suspense fallback={<div className="h-40" />}>
        <CareList />
      </Suspense>
    </Screen>
  );
}
