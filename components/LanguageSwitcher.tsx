"use client";

import { Globe } from "lucide-react";
import { useApp } from "@/lib/store";
import { getCountry, LANGUAGE_NAMES } from "@/lib/config/countries";

/** Language selector. English is always the default and first option. */
export default function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const language = useApp((s) => s.language);
  const setLanguage = useApp((s) => s.setLanguage);
  const countryCode = useApp((s) => s.countryCode);
  const langs = getCountry(countryCode).languages;

  return (
    <label className="inline-flex items-center gap-1.5 text-text-secondary">
      <Globe size={16} className={compact ? "" : "text-brand-teal"} />
      {!compact && <span className="text-sm">Language</span>}
      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value as typeof language)}
        className="bg-white border border-surface-border rounded-lg px-2 py-1.5 text-sm outline-none focus:border-brand-teal"
        aria-label="Language"
      >
        {langs.map((l) => (
          <option key={l} value={l}>
            {LANGUAGE_NAMES[l]}
          </option>
        ))}
      </select>
    </label>
  );
}
