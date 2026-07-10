"use client";

import { useState } from "react";
import { Globe } from "lucide-react";
import { LANGUAGES, LanguageCode } from "@/lib/config/languages";
import { LOCALIZED } from "@/lib/i18n/site";

// Only offer languages the site is actually translated into, so no choice is a
// dead end. Ordered to match LOCALIZED.
const AVAILABLE = LOCALIZED.map((code) => LANGUAGES.find((l) => l.code === code)).filter(
  (l): l is (typeof LANGUAGES)[number] => Boolean(l)
);

export default function GlobalLanguageSwitcher({ current, onChange }: { current: LanguageCode; onChange: (code: LanguageCode) => void }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="inline-flex items-center gap-1.5 text-sm text-text-secondary hover:text-brand-navy transition-colors"
        aria-label="Language"
      >
        <Globe size={16} />
        <span className="hidden sm:inline">{current.toUpperCase()}</span>
        <span className="sm:hidden">
          {AVAILABLE.find((l) => l.code === current)?.name ?? "English"}
        </span>
      </button>

      {open && (
        <>
          <button
            className="fixed inset-0 z-40"
            onClick={() => setOpen(false)}
            aria-label="Close language menu"
          />
          <div className="absolute right-0 top-full mt-2 w-56 max-h-72 overflow-y-auto bg-white rounded-2xl shadow-lg border border-surface-border z-50">
            {AVAILABLE.map((l) => (
              <button
                key={l.code}
                onClick={() => {
                  onChange(l.code);
                  setOpen(false);
                }}
                className={`w-full text-left px-4 py-2.5 text-sm hover:bg-surface-light transition-colors ${
                  current === l.code
                    ? "text-brand-teal font-semibold"
                    : "text-text-secondary"
                }`}
              >
                <span className="font-medium">{l.name}</span>
                <span className="text-text-muted ml-2 text-xs">{l.englishName}</span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
