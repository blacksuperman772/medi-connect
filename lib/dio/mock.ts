/**
 * Offline triage engine — used when OPENAI_API_KEY is not configured.
 * Produces the same marker format as GPT-4o-mini so the whole
 * triage → bucket → CTA pipeline works in demo mode.
 */

interface Rule {
  keywords: string[];
  respond: (name: string) => string;
}

const RED_FLAG_KEYWORDS = [
  "chest pain",
  "can't breathe",
  "cant breathe",
  "difficulty breathing",
  "short of breath",
  "unconscious",
  "passed out",
  "seizure",
  "convulsion",
  "severe bleeding",
  "bleeding a lot",
  "stroke",
  "slurred speech",
  "numb face",
  "face droop",
  "suicidal",
  "kill myself",
  "want to die",
  "not breathing",
  "blue lips",
];

const redFlagResponse = (name: string, emergency: string) =>
  `${name}, what you're describing could be a medical emergency and we should not wait. Please call ${emergency} now or go to the nearest emergency department. If you can, stay on the line with someone who can help you.\n\nThis is guidance, not a diagnosis — your safety comes first right now.\n\n[TRIAGE:red][BUCKET:D][COMPLAINT:Possible emergency symptoms][REDFLAGS:urgent symptoms reported][SPECIALTY:General Physician]`;

const BUCKET_C: Rule[] = [
  {
    keywords: ["migraine", "headache for days", "headache every day", "constant headache", "severe headache"],
    respond: () =>
      `Recurring or severe headaches like this deserve a proper look — especially when they persist for days. A neurologist can rule out underlying causes and get you real relief, not just painkillers.\n\n[TRIAGE:yellow][BUCKET:C][COMPLAINT:Persistent severe headache][SPECIALTY:Neurologist]`,
  },
  {
    keywords: ["rash", "skin", "eczema", "acne", "itchy patches"],
    respond: () =>
      `Skin conditions are hard to assess without a trained eye, and treating the wrong thing can make it worse. I'd recommend a dermatologist — they can usually identify it quickly over video.\n\n[TRIAGE:yellow][BUCKET:C][COMPLAINT:Skin condition][SPECIALTY:Dermatologist]`,
  },
  {
    keywords: ["pregnan", "period pain", "menstrual", "missed period", "discharge"],
    respond: () =>
      `This is something a gynecologist should look at properly. It may be nothing serious, but reproductive health questions deserve specialist attention rather than guesswork.\n\n[TRIAGE:yellow][BUCKET:C][COMPLAINT:Reproductive health concern][SPECIALTY:Gynecologist]`,
  },
  {
    keywords: ["my child", "my baby", "my son", "my daughter", "toddler"],
    respond: () =>
      `With little ones I always prefer caution — children can change quickly. Let's get a pediatrician to look at this today.\n\n[TRIAGE:yellow][BUCKET:C][COMPLAINT:Child health concern][SPECIALTY:Pediatrician]`,
  },
  {
    keywords: ["fever for", "fever since", "malaria", "typhoid", "chills and fever", "high fever"],
    respond: () =>
      `A fever that persists — especially here — needs a malaria and typhoid check before anything else. Please don't self-medicate with antimalarials; see a doctor who can order a quick test and treat what's actually there.\n\n[TRIAGE:yellow][BUCKET:C][COMPLAINT:Persistent fever][SPECIALTY:General Physician]`,
  },
];

const BUCKET_B: Rule[] = [
  {
    keywords: ["headache", "head hurts", "head is pounding"],
    respond: () =>
      `That sounds uncomfortable, but from what you've told me this looks manageable at home. Paracetamol 500mg should ease it — take with water, maximum 8 tablets in 24 hours, and rest your eyes from screens. Let me show you where to get it.\n\nIf it lasts beyond 3 days or gets suddenly worse, come back and I'll connect you with a doctor.\n\n[TRIAGE:green][BUCKET:B][COMPLAINT:Headache][OTC:Paracetamol]`,
  },
  {
    keywords: ["cough", "catarrh", "runny nose", "sore throat", "cold", "flu"],
    respond: () =>
      `Sounds like a common cold or mild flu. A cough syrup will calm the throat, warm fluids and rest do the rest. I can show you pharmacies that have it in stock nearby.\n\nIf you develop a high fever or it drags past a week, we'll escalate to a doctor.\n\n[TRIAGE:green][BUCKET:B][COMPLAINT:Cough and cold symptoms][OTC:Cough Syrup]`,
  },
  {
    keywords: ["body pain", "back pain", "muscle", "joint pain", "cramp", "period cramps"],
    respond: () =>
      `For muscle and joint pain like this, Ibuprofen 400mg works well — take it with food to protect your stomach. Gentle stretching helps too. Here's where you can get it.\n\n[TRIAGE:green][BUCKET:B][COMPLAINT:Muscle/joint pain][OTC:Ibuprofen]`,
  },
  {
    keywords: ["allerg", "sneez", "itchy eyes", "hay fever"],
    respond: () =>
      `Classic allergy picture. Loratadine 10mg once daily is non-drowsy and should settle it. Try to identify the trigger — dust, pollen, or a new product.\n\n[TRIAGE:green][BUCKET:B][COMPLAINT:Allergy symptoms][OTC:Loratadine]`,
  },
  {
    keywords: ["diarrhea", "diarrhoea", "stomach upset", "purging", "running stomach"],
    respond: () =>
      `The most important thing right now is staying hydrated. ORS sachets will replace what you're losing — one sachet after each loose stool. Stick to bland food. If you see blood or it lasts beyond 2 days, we see a doctor immediately.\n\n[TRIAGE:green][BUCKET:B][COMPLAINT:Diarrhoea][OTC:ORS Sachets]`,
  },
  {
    keywords: ["heartburn", "indigestion", "acid reflux", "chest burning after food"],
    respond: () =>
      `That burning after meals sounds like acid reflux. An antacid suspension will neutralise it quickly. Also try smaller meals and avoid lying down right after eating.\n\n[TRIAGE:green][BUCKET:B][COMPLAINT:Heartburn][OTC:Antacid Suspension]`,
  },
];

const BUCKET_A: Rule[] = [
  {
    keywords: ["tired", "fatigue", "stress", "can't sleep", "cant sleep", "insomnia", "weak"],
    respond: (name) =>
      `${name}, this sounds like your body asking for rest more than medicine. Aim for 7-8 hours of sleep, drink more water than you think you need, and take a screen break an hour before bed. No medication needed right now.\n\nI'll check in on you — if this continues beyond a week, we'll dig deeper together.\n\n[TRIAGE:green][BUCKET:A][COMPLAINT:Fatigue and poor sleep]`,
  },
];

const FOLLOW_UPS = [
  "I hear you. Before I advise anything — when did this start, and has it been getting better or worse?",
  "Okay, that helps. Any other symptoms alongside it — fever, nausea, dizziness? And how severe would you say it is, mild or really disruptive?",
];

export function mockDioReply(
  history: { role: string; content: string }[],
  patientName: string,
  emergencyNumber = "your local emergency number"
): string {
  const firstName = patientName.split(" ")[0] || "there";
  const userMsgs = history.filter((h) => h.role === "user");
  const allText = userMsgs.map((m) => m.content.toLowerCase()).join(" ");

  // Red flags always win, immediately — fail safe.
  if (RED_FLAG_KEYWORDS.some((k) => allText.includes(k)))
    return redFlagResponse(firstName, emergencyNumber);

  const match = (rules: Rule[]) =>
    rules.find((r) => r.keywords.some((k) => allText.includes(k)));

  const c = match(BUCKET_C);
  const b = match(BUCKET_B);
  const a = match(BUCKET_A);

  // Ask one follow-up question before triaging (feels conversational)
  if (userMsgs.length < 2 && (c || b || a))
    return FOLLOW_UPS[0];

  if (c) return c.respond(firstName);
  if (b) return b.respond(firstName);
  if (a) return a.respond(firstName);

  if (userMsgs.length === 1)
    return `Thanks for telling me, ${firstName}. Can you describe the main thing bothering you — where you feel it, when it started, and how strong it is?`;

  return `I want to make sure I understand properly. Could you describe the main symptom in a bit more detail — for example "headache for two days" or "cough with catarrh"? That helps me point you to exactly the right care.`;
}
