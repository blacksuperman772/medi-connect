"use client";

import { MessageSquare, Star } from "lucide-react";
import Shell from "@/components/Shell";
import { Badge, Button, Card, VerifiedBadge } from "@/components/ui";
import { NURSES } from "@/lib/demo-data";
import { naira } from "@/lib/types";

export default function NursesPage() {
  return (
    <Shell role="patient" title="Chat with a nurse">
      <p className="text-sm text-text-secondary -mt-2 mb-5">
        Registered nurses for everyday care questions — billed per minute of
        chat.
      </p>
      <div className="grid sm:grid-cols-2 gap-3">
        {NURSES.filter((n) => n.verified).map((n) => (
          <Card key={n.id} className="p-4">
            <div className="flex items-start gap-3">
              <span className="w-12 h-12 rounded-full bg-gradient-to-br from-[#0891B2] to-[#0D9488] text-white font-bold flex items-center justify-center text-lg shrink-0">
                {n.name.replace("Nurse ", "").charAt(0)}
              </span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="font-bold text-brand-navy text-sm">{n.name}</p>
                  <VerifiedBadge />
                </div>
                <p className="text-xs text-brand-teal font-semibold">
                  {n.qualification}
                </p>
                <div className="flex flex-wrap gap-1 mt-2">
                  {n.skills.map((s) => (
                    <Badge key={s} tone="gray">
                      {s}
                    </Badge>
                  ))}
                </div>
                <div className="flex items-center justify-between mt-3">
                  <span className="flex items-center gap-1 text-xs text-amber-600 font-semibold">
                    <Star size={13} fill="currentColor" /> {n.rating}
                  </span>
                  <span className="text-xs font-bold text-brand-navy">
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
                  className="w-full mt-3 !min-h-[38px] text-sm"
                >
                  <MessageSquare size={15} /> Start chat
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </Shell>
  );
}
