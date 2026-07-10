/**
 * Multi-country configuration. English is the platform default language;
 * additional languages layer on top per country. Nigeria is the launch
 * market; Kenya and Ghana are wired in to prove the code is expansion-ready
 * (config, not a rewrite).
 */

import { LanguageCode } from "./languages";

export type CountryCode = "NG" | "KE" | "GH";

export interface LicensingBodies {
  doctor: string;
  nurse: string;
  pharmacy: string;
}

export interface CountryConfig {
  code: CountryCode;
  name: string;
  currency: string; // ISO 4217
  currencySymbol: string;
  locale: string;
  emergencyNumber: string;
  licensing: LicensingBodies;
  /** English is always first; the rest are optional local languages. */
  languages: LanguageCode[];
  deliveryFee: number;
}

export const COUNTRIES: Record<CountryCode, CountryConfig> = {
  NG: {
    code: "NG",
    name: "Nigeria",
    currency: "NGN",
    currencySymbol: "₦",
    locale: "en-NG",
    emergencyNumber: "112",
    licensing: { doctor: "MDCN", nurse: "NMCN", pharmacy: "PCN" },
    languages: ["en", "pcm", "ha", "yo", "ig"],
    deliveryFee: 1500,
  },
  KE: {
    code: "KE",
    name: "Kenya",
    currency: "KES",
    currencySymbol: "KSh",
    locale: "en-KE",
    emergencyNumber: "999",
    licensing: { doctor: "KMPDC", nurse: "NCK", pharmacy: "PPB" },
    languages: ["en", "sw"],
    deliveryFee: 300,
  },
  GH: {
    code: "GH",
    name: "Ghana",
    currency: "GHS",
    currencySymbol: "₵",
    locale: "en-GH",
    emergencyNumber: "112",
    licensing: { doctor: "MDC", nurse: "NMC", pharmacy: "PCG" },
    languages: ["en", "fr"],
    deliveryFee: 25,
  },
};

export const DEFAULT_COUNTRY: CountryCode = "NG";

export const LANGUAGE_NAMES: Record<LanguageCode, string> = {
  en: "English",
  pcm: "Nigerian Pidgin",
  ha: "Hausa",
  yo: "Yorùbá",
  ig: "Igbo",
  sw: "Kiswahili",
  fr: "Français",
  es: "Español",
  ar: "العربية",
  zh: "中文",
  hi: "हिन्दी",
  pt: "Português",
  ru: "Русский",
  ja: "日本語",
  de: "Deutsch",
  tr: "Türkçe",
  it: "Italiano",
  ko: "한국어",
  nl: "Nederlands",
  pl: "Polski",
  sv: "Svenska",
  th: "ไทย",
  vi: "Tiếng Việt",
  id: "Bahasa Indonesia",
  ms: "Bahasa Melayu",
  ro: "Română",
  el: "Ελληνικά",
  cs: "Čeština",
  da: "Dansk",
  fi: "Suomi",
  hu: "Magyar",
  uk: "Українська",
  he: "עברית",
  bn: "বাংলা",
  ur: "اردو",
  am: "አማርኛ",
};

export function getCountry(code: CountryCode | undefined): CountryConfig {
  return COUNTRIES[code ?? DEFAULT_COUNTRY] ?? COUNTRIES[DEFAULT_COUNTRY];
}

/** Country-aware currency formatting. Replaces the old NGN-only helper. */
export function formatMoney(amount: number, code: CountryCode = DEFAULT_COUNTRY): string {
  const c = getCountry(code);
  return (
    c.currencySymbol +
    amount.toLocaleString(c.locale, { maximumFractionDigits: 0 })
  );
}
