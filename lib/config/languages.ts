/**
 * Global language registry. The landing page and public marketing surfaces
 * should allow any visitor to switch the site language without login.
 *
 * English is the source of truth. Other languages are partial and fall back
 * to English key-by-key.
 */

export type LanguageCode =
  | "en"
  | "es"
  | "fr"
  | "ar"
  | "zh"
  | "hi"
  | "pt"
  | "ru"
  | "ja"
  | "de"
  | "tr"
  | "it"
  | "ko"
  | "nl"
  | "pl"
  | "sv"
  | "th"
  | "vi"
  | "id"
  | "ms"
  | "ro"
  | "el"
  | "cs"
  | "da"
  | "fi"
  | "hu"
  | "uk"
  | "he"
  | "bn"
  | "ur"
  | "am"
  | "pcm"
  | "ha"
  | "yo"
  | "ig"
  | "sw";

export interface LanguageMeta {
  code: LanguageCode;
  name: string; // Native name
  englishName: string;
}

export const LANGUAGES: LanguageMeta[] = [
  { code: "en", name: "English", englishName: "English" },
  { code: "es", name: "Español", englishName: "Spanish" },
  { code: "fr", name: "Français", englishName: "French" },
  { code: "ar", name: "العربية", englishName: "Arabic" },
  { code: "zh", name: "中文", englishName: "Chinese" },
  { code: "hi", name: "हिन्दी", englishName: "Hindi" },
  { code: "pt", name: "Português", englishName: "Portuguese" },
  { code: "ru", name: "Русский", englishName: "Russian" },
  { code: "ja", name: "日本語", englishName: "Japanese" },
  { code: "de", name: "Deutsch", englishName: "German" },
  { code: "tr", name: "Türkçe", englishName: "Turkish" },
  { code: "it", name: "Italiano", englishName: "Italian" },
  { code: "ko", name: "한국어", englishName: "Korean" },
  { code: "nl", name: "Nederlands", englishName: "Dutch" },
  { code: "pl", name: "Polski", englishName: "Polish" },
  { code: "sv", name: "Svenska", englishName: "Swedish" },
  { code: "th", name: "ไทย", englishName: "Thai" },
  { code: "vi", name: "Tiếng Việt", englishName: "Vietnamese" },
  { code: "id", name: "Bahasa Indonesia", englishName: "Indonesian" },
  { code: "ms", name: "Bahasa Melayu", englishName: "Malay" },
  { code: "ro", name: "Română", englishName: "Romanian" },
  { code: "el", name: "Ελληνικά", englishName: "Greek" },
  { code: "cs", name: "Čeština", englishName: "Czech" },
  { code: "da", name: "Dansk", englishName: "Danish" },
  { code: "fi", name: "Suomi", englishName: "Finnish" },
  { code: "hu", name: "Magyar", englishName: "Hungarian" },
  { code: "uk", name: "Українська", englishName: "Ukrainian" },
  { code: "he", name: "עברית", englishName: "Hebrew" },
  { code: "bn", name: "বাংলা", englishName: "Bengali" },
  { code: "ur", name: "اردو", englishName: "Urdu" },
  { code: "am", name: "አማርኛ", englishName: "Amharic" },
  { code: "pcm", name: "Nigerian Pidgin", englishName: "Nigerian Pidgin" },
  { code: "ha", name: "Hausa", englishName: "Hausa" },
  { code: "yo", name: "Yorùbá", englishName: "Yoruba" },
  { code: "ig", name: "Igbo", englishName: "Igbo" },
  { code: "sw", name: "Kiswahili", englishName: "Swahili" },
];

export const DEFAULT_LANGUAGE: LanguageCode = "en";

export function getLanguageMeta(code: LanguageCode | undefined): LanguageMeta {
  return LANGUAGES.find((l) => l.code === code) ?? LANGUAGES[0];
}

/** Right-to-left scripts, for the `dir` attribute when these locales are active. */
export const RTL_LANGUAGES: LanguageCode[] = ["ar", "he", "ur"];

export function isRTL(code: LanguageCode | undefined): boolean {
  return !!code && RTL_LANGUAGES.includes(code);
}
