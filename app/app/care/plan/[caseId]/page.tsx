"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { X, ChevronLeft, Pill } from "lucide-react";
import { Button, useMounted } from "@/components/ios/controls";
import { Chip, Price, wellFor } from "@/components/ios/brand";
import { MEDICATIONS, pharmacyById } from "@/lib/demo-data";
import { matchMedications } from "@/lib/prescriptions";
import { useApp } from "@/lib/store";
import { naira } from "@/lib/types";

/**
 * The treatment plan Dio built from a triage conversation.
 *
 * Modelled on the reference's Consultation screen: what it was personalised
 * for, then the recommendation itself as a product with a pastel well, a
 * subscription price against the one-off price, and a single Select action.
 */
export default function PlanScreen() {
  const { caseId } = useParams<{ caseId: string }>();
  const router = useRouter();
  const mounted = useMounted();

  const aiCase = useApp((s) => s.cases.find((c) => c.id === caseId));
  const addToCart = useApp((s) => s.addToCart);
  const clearCart = useApp((s) => s.clearCart);
  const [conflict, setConflict] = useState<string | null>(null);

  if (!mounted) return <div className="h-full bg-[var(--sys-bg)]" />;

  if (!aiCase)
    return (
      <div className="flex h-full flex-col items-center justify-center gap-5 bg-[var(--sys-bg)] px-[var(--margin)]">
        <p className="t-body text-[var(--label-secondary)]">
          That consultation is no longer available.
        </p>
        <Button variant="outline" href="/app/dio">
          Back to Dio
        </Button>
      </div>
    );

  // What the plan was personalised for, straight from Dio's markers.
  const chips = [
    aiCase.chiefComplaint,
    aiCase.specialtyRequired,
    ...(aiCase.redFlags ?? []),
    aiCase.triageLevel ? `${aiCase.triageLevel} triage` : null,
  ].filter(Boolean) as string[];

  const matches = aiCase.otcRecommendation
    ? matchMedications(aiCase.otcRecommendation, MEDICATIONS)
        .filter((m) => m.inStock)
        .sort((a, b) => a.price - b.price)
    : [];

  const select = (medId: string, pharmacyId: string, force = false) => {
    if (force) clearCart();
    const res = addToCart(medId, pharmacyId);
    if (!res.ok && res.reason === "pharmacy_conflict") return setConflict(medId);
    router.push("/app/meds?tab=cart");
  };

  return (
    <div className="flex h-full flex-col overflow-hidden bg-[var(--sys-bg)]">
      {/* Modal-style bar: back, title, close — as on the reference */}
      <header className="material-bar hairline-b status-pad z-30 shrink-0">
        <div className="relative flex h-[var(--navbar-h)] items-center px-2">
          <button
            onClick={() => router.back()}
            aria-label="Back"
            className="pressable-dim flex h-[44px] w-[44px] items-center justify-center"
          >
            <ChevronLeft size={24} strokeWidth={2.2} />
          </button>
          <span className="pointer-events-none absolute inset-x-12 text-center t-headline">
            Consultation
          </span>
          <button
            onClick={() => router.push("/app")}
            aria-label="Close"
            className="pressable-dim ml-auto flex h-[44px] w-[44px] items-center justify-center"
          >
            <X size={21} strokeWidth={2.2} />
          </button>
        </div>
      </header>

      <div className="scroller flex-1 overflow-y-auto">
        <div className="px-[var(--margin)] pt-6">
          {chips.length > 0 && (
            <>
              <p className="t-footnote text-[var(--label-secondary)]">
                Customised specifically for:
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {chips.slice(0, 5).map((c) => (
                  <Chip key={c} label={c} well={wellFor(c)} />
                ))}
                {chips.length > 5 && <Chip label={`+${chips.length - 5}`} well="sand" />}
              </div>
            </>
          )}

          <h1 className="t-title1 mt-7">
            {matches.length > 0 ? "Your new routine" : "What Dio suggests"}
          </h1>
        </div>

        {matches.length === 0 ? (
          <div className="px-[var(--margin)] pb-10 pt-4">
            <p className="t-body text-[var(--label-secondary)]">
              Dio hasn&apos;t recommended a product for this conversation. If
              your symptoms need a prescription, a doctor can issue one.
            </p>
            <Button variant="filled" className="mt-6 w-full" href="/app/care">
              See a doctor
            </Button>
          </div>
        ) : (
          <div className="space-y-5 px-[var(--margin)] pb-10 pt-5">
            {matches.slice(0, 3).map((m) => {
              const pharmacy = pharmacyById(m.pharmacyId);
              // A month of a repeat treatment costs less than ad-hoc buying.
              const monthly = Math.round((m.price * 0.78) / 50) * 50;
              return (
                <article
                  key={m.id}
                  className="overflow-hidden"
                  style={{
                    background: "var(--sys-bg-tertiary)",
                    borderRadius: "var(--radius-card)",
                  }}
                >
                  <div
                    className="relative"
                    style={{
                      aspectRatio: "16/10",
                      background: `var(--well-${wellFor(m.name)})`,
                    }}
                  >
                    <span className="absolute inset-0 flex items-center justify-center">
                      <Pill
                        size={64}
                        strokeWidth={0.9}
                        aria-hidden
                        className="text-[var(--label)] opacity-25"
                      />
                    </span>
                  </div>

                  <div className="p-4">
                    <h2 className="t-title2">
                      {m.name} {m.strength}
                    </h2>
                    <div className="mt-1.5">
                      <Price was={m.price} now={`${naira(monthly)}/mo`} />
                    </div>

                    <p className="t-eyebrow mt-5">What it is</p>
                    <p className="mt-1.5 t-subhead leading-[1.55] text-[var(--label-secondary)]">
                      {m.description} Dispensed by {pharmacy?.name}, {pharmacy?.city}.
                    </p>

                    {m.requiresPrescription && (
                      <p className="mt-3 t-footnote text-[var(--blue)]">
                        Prescription required — a doctor reviews this before it ships.
                      </p>
                    )}

                    <Link
                      href={`/app/care/pharmacy/${m.pharmacyId}`}
                      className="mt-4 inline-block t-caption font-semibold uppercase tracking-[0.08em] underline underline-offset-4"
                    >
                      Learn more
                    </Link>

                    {conflict === m.id ? (
                      <div className="mt-5">
                        <p className="t-footnote text-[var(--label-secondary)]">
                          Your cart has items from another pharmacy. Each order
                          ships from one.
                        </p>
                        <div className="mt-3 flex gap-2">
                          <Button
                            size="sm"
                            variant="filled"
                            className="flex-1"
                            onClick={() => select(m.id, m.pharmacyId, true)}
                          >
                            Start new cart
                          </Button>
                          <Button
                            size="sm"
                            variant="gray"
                            className="flex-1"
                            onClick={() => setConflict(null)}
                          >
                            Keep current
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <Button
                        variant="outline"
                        className="mt-5 w-full"
                        onClick={() => select(m.id, m.pharmacyId)}
                      >
                        Select
                      </Button>
                    )}
                  </div>
                </article>
              );
            })}

            <p className="t-caption text-center text-[var(--label-tertiary)]">
              Dio is a guide, not a diagnosis. A pharmacist reviews every order.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
