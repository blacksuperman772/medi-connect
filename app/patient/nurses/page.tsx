"use client";

import { MessageSquare, Star } from "lucide-react";
import Shell, { PageHead } from "@/components/Shell";
import { Badge, Button, VerifiedBadge } from "@/components/ui";
import { NURSES } from "@/lib/demo-data";
import { naira } from "@/lib/types";

export default function NursesPage() {
  return (
    <Shell role="patient">
      <PageHead
        eyebrow="Everyday care"
        title="Chat with a nurse."
        lead="Registered nurses for the questions that don't need a doctor — wound care, medication worries, a follow-up after a visit. Billed by the minute."
      />
      <div className="grid gap-px bg-hair sm:grid-cols-2">
        {NURSES.filter((n) => n.verified).map((n) => (
          <div key={n.id} className="bg-white p-6">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <p className="text-[15px] font-bold tracking-tightest text-ink">{n.name}</p>
              <VerifiedBadge />
            </div>
            <p className="mt-1.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-blue">
              {n.qualification}
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {n.skills.map((s) => (
                <Badge key={s} tone="gray">
                  {s}
                </Badge>
              ))}
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-hair pt-4">
              <span className="flex items-center gap-1.5 text-[12.5px] font-semibold text-ink-soft">
                <Star size={12} fill="currentColor" className="text-amber-500" /> {n.rating}
              </span>
              <span className="text-[14px] font-bold tracking-tightest text-ink">
                {naira(n.ratePerMin)}/min
              </span>
            </div>
            <Button
              onClick={() =>
                alert(
                  "Nurse chat starts a live session with per-minute billing — coming in the next build phase."
                )
              }
              variant="secondary"
              size="sm"
              className="mt-5 w-full"
            >
              <MessageSquare size={14} strokeWidth={1.8} /> Start chat
            </Button>
          </div>
        ))}
      </div>
    </Shell>
  );
}
