import { LanguageCode } from "../config/languages";

/**
 * English is the source of truth and the default. Other languages are partial
 * and fall back to English key-by-key (see `useT`). This proves the framework
 * without pretending to ship full professional translations — add keys per
 * market with a human translator before launch in that language.
 */

export type TranslationKey = keyof typeof en;

export const en = {
  "app.tagline": "Your Health, Connected & Cared For",
  "nav.home": "Home",
  "nav.dio": "Dio",
  "nav.doctors": "Doctors",
  "nav.pharmacy": "Pharmacy",
  "nav.history": "History",
  "action.signIn": "Sign in",
  "action.getStarted": "Get started",
  "action.replyToDio": "Reply to Dio",
  "dio.title": "Dio",
  "dio.subtitle": "Your health companion · always here",
  "dio.placeholder": "Describe how you're feeling…",
  "dio.disclaimer":
    "Dio offers guidance, not a diagnosis, and does not replace a doctor or emergency services. In an emergency, call your local emergency number now.",
  "dio.empty":
    "Tell me what's bothering you and I'll help you figure out the right next step: home care, a pharmacy, or the right doctor.",
  "emergency.title": "This may need urgent attention",
  "emergency.call": "Call emergency services",
  "emergency.shareLocation": "Share my location with responders",
  "emergency.seeDoctor": "See a doctor now",
  "rx.blocked": "This medication needs a doctor's prescription",
  "rx.blockedBody":
    "For your safety, prescription-only medicines can't be bought without a valid prescription. Speak to a doctor and they can prescribe it for you.",
  "rx.seeDoctor": "See a doctor",
  "consent.title": "Your privacy and consent",
  "consent.body":
    "MediConnect stores your health information to provide care. We encrypt it, never sell it, and you can export or delete it at any time.",
  "consent.agree": "I agree to the Privacy Policy and consent to my health data being processed for my care.",
} as const;

type Dict = Partial<Record<TranslationKey, string>>;

/** Nigerian Pidgin — partial, illustrative. */
const pcm: Dict = {
  "app.tagline": "Your Health, Connect & Care For You",
  "nav.home": "Home",
  "nav.dio": "Dio",
  "nav.doctors": "Doctors",
  "nav.pharmacy": "Pharmacy",
  "nav.history": "History",
  "action.signIn": "Sign in",
  "action.getStarted": "Make we start",
  "dio.subtitle": "Your health companion · I dey here anytime",
  "dio.placeholder": "Talk how your body dey feel…",
  "dio.disclaimer":
    "Dio dey guide you, e no be diagnosis, and e no fit replace doctor or emergency people. If e be emergency, call emergency number sharp sharp.",
  "emergency.title": "This one fit need urgent help",
  "emergency.call": "Call emergency people",
  "rx.blocked": "This medicine need doctor prescription",
};

const ha: Dict = { "nav.home": "Gida", "action.signIn": "Shiga" };
const yo: Dict = { "nav.home": "Ilé", "action.signIn": "Wọlé" };
const ig: Dict = { "nav.home": "Ụlọ", "action.signIn": "Banye" };
const sw: Dict = { "nav.home": "Nyumbani", "action.signIn": "Ingia" };
const fr: Dict = {
  "nav.home": "Accueil",
  "action.signIn": "Se connecter",
  "action.getStarted": "Commencer",
};

export const DICTIONARIES: Record<LanguageCode, Dict> = {
  en,
  pcm,
  ha,
  yo,
  ig,
  sw,
  fr,
  es: {},
  ar: {},
  zh: {},
  hi: {},
  pt: {},
  ru: {},
  ja: {},
  de: {},
  tr: {},
  it: {},
  ko: {},
  nl: {},
  pl: {},
  sv: {},
  th: {},
  vi: {},
  id: {},
  ms: {},
  ro: {},
  el: {},
  cs: {},
  da: {},
  fi: {},
  hu: {},
  uk: {},
  he: {},
  bn: {},
  ur: {},
  am: {},
};
