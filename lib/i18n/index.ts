"use client";

import { LanguageCode } from "@/lib/config/languages";
import { DICTIONARIES, en, TranslationKey } from "./dictionaries";

export function translate(lang: LanguageCode, key: TranslationKey): string {
  return DICTIONARIES[lang]?.[key] ?? en[key];
}
