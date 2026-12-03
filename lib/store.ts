"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  AICase,
  AIMessage,
  AppNotification,
  AuditEntry,
  CartItem,
  Consultation,
  DioMarkers,
  Order,
  OrderStatus,
  PatientProfile,
  Prescription,
  PrescriptionItem,
  ProviderApplication,
  Reminder,
  Role,
  User,
} from "./types";
import { medicationById, pharmacyById } from "./demo-data";
import { CountryCode, DEFAULT_COUNTRY, getCountry } from "./config/countries";
import { checkLicense } from "./verification";
import { LanguageCode } from "./config/languages";

const uid = () => Math.random().toString(36).slice(2, 10);
const now = () => new Date().toISOString();

export type AddToCartResult =
  | { ok: true }
  | { ok: false; reason: "pharmacy_conflict" | "rx_required" };

interface AppState {
  currentUser: User | null;
  countryCode: CountryCode;
  language: LanguageCode;
  dataSaver: boolean;
  consentAcceptedAt: string | null;
  dioDisclaimerAcceptedAt: string | null;
  patientProfile: PatientProfile | null;
  providerApplication: ProviderApplication | null;

  cart: CartItem[];
  cartPharmacyId: string | null;
  orders: Order[];
  cases: AICase[];
  messages: AIMessage[];
  consultations: Consultation[];
  prescriptions: Prescription[];
  reminders: Reminder[];
  notifications: AppNotification[];
  auditLog: AuditEntry[];
  checkinDismissedAt: string | null;

  login: (role: Role, fullName?: string, email?: string, demo?: boolean) => void;
  logout: () => void;

  savePatientProfile: (profile: Omit<PatientProfile, "completedAt">) => void;
  submitProviderApplication: (
    app: Omit<ProviderApplication, "status" | "checkMessage" | "submittedAt">
  ) => ProviderApplication;

  setCountry: (code: CountryCode) => void;
  setLanguage: (lang: LanguageCode) => void;
  toggleDataSaver: () => void;
  acceptConsent: () => void;
  acceptDioDisclaimer: () => void;

  hasPrescriptionFor: (medicationName: string) => boolean;
  addToCart: (medicationId: string, pharmacyId: string) => AddToCartResult;
  setCartQty: (medicationId: string, quantity: number) => void;
  clearCart: () => void;
  placeOrder: (deliveryAddress: string, deliveryFee?: number) => Order;
  advanceOrder: (orderId: string) => void;

  createCase: (type: AICase["type"], linkedOrderId?: string) => AICase;
  addMessage: (caseId: string, role: "user" | "assistant", content: string) => void;
  applyMarkers: (caseId: string, markers: DioMarkers) => void;
  recordAudit: (caseId: string, engine: string, markers: DioMarkers) => void;
  escalateCase: (caseId: string) => void;

  bookConsultation: (doctorId: string, scheduledAt: string, fee: number, caseId?: string) => Consultation;
  updateConsultation: (id: string, status: Consultation["status"]) => void;
  issuePrescription: (
    doctorName: string,
    diagnosis: string,
    notes: string,
    items: PrescriptionItem[]
  ) => Prescription;

  logDose: (reminderId: string) => void;
  dismissCheckin: () => void;
  addNotification: (title: string, message: string, actionUrl?: string) => void;
  markAllRead: () => void;
  resetDemo: () => void;
}

const initialData = {
  cart: [] as CartItem[],
  cartPharmacyId: null as string | null,
  orders: [] as Order[],
  cases: [] as AICase[],
  messages: [] as AIMessage[],
  consultations: [] as Consultation[],
  prescriptions: [] as Prescription[],
  reminders: [] as Reminder[],
  notifications: [] as AppNotification[],
  auditLog: [] as AuditEntry[],
  checkinDismissedAt: null as string | null,
};

const DEMO_NAMES: Record<Role, string> = {
  patient: "Amara Okafor",
  doctor: "Dr. Adaeze Nwosu",
  nurse: "Nurse Blessing Adeyemi",
  pharmacy: "GoodHealth Pharmacy",
  admin: "MediConnect Admin",
};

/** Pre-filled onboarding so the demo logins land on a working dashboard. */
function demoOnboarding(role: Role) {
  if (role === "patient")
    return {
      consentAcceptedAt: now(),
      patientProfile: {
        dateOfBirth: "1994-03-18",
        sex: "female" as const,
        city: "Lagos",
        phone: "+234 801 234 5678",
        conditions: ["Asthma"],
        allergies: ["Penicillin"],
        medications: "Salbutamol inhaler, as needed",
        emergencyContactName: "Chidi Okafor",
        emergencyContactPhone: "+234 802 987 6543",
        completedAt: now(),
      },
    };
  if (role === "doctor" || role === "nurse" || role === "pharmacy") {
    const bodies = getCountry(DEFAULT_COUNTRY).licensing;
    return {
      providerApplication: {
        type: role,
        fullName: DEMO_NAMES[role],
        licenseNumber:
          role === "doctor" ? "MDCN72104" : role === "nurse" ? "NMCN33915" : "PCN8820",
        registryBody: bodies[role],
        city: "Lagos",
        specialty: role === "doctor" ? "Neurology" : undefined,
        status: "verified" as const,
        checkMessage: `Verified against ${bodies[role]} registry.`,
        submittedAt: now(),
      },
    };
  }
  return {};
}

export const useApp = create<AppState>()(
  persist(
    (set, get) => ({
      currentUser: null,
      countryCode: DEFAULT_COUNTRY,
      language: "en",
      dataSaver: false,
      consentAcceptedAt: null,
      dioDisclaimerAcceptedAt: null,
      patientProfile: null,
      providerApplication: null,
      ...initialData,

      login: (role, fullName, email, demo) =>
        set({
          currentUser: {
            id: uid(),
            role,
            fullName: fullName || DEMO_NAMES[role],
            email: email || `${role}@demo.mediconnect.africa`,
            city: "Lagos",
          },
          // Demo quick-enter lands straight on the dashboard; a real sign-up
          // walks the onboarding flow, so only seed when demo is explicit.
          ...(demo ? demoOnboarding(role) : {}),
        }),

      savePatientProfile: (profile) =>
        set({ patientProfile: { ...profile, completedAt: now() } }),

      submitProviderApplication: (app) => {
        const check = checkLicense(get().countryCode, app.type, app.licenseNumber);
        const application: ProviderApplication = {
          ...app,
          status: check.ok ? "verified" : "review",
          checkMessage: check.message,
          submittedAt: now(),
        };
        set({ providerApplication: application });
        get().addNotification(
          check.ok ? "Licence verified" : "Licence under review",
          check.message,
          `/${app.type}/dashboard`
        );
        return application;
      },

      logout: () =>
        set({ currentUser: null, patientProfile: null, providerApplication: null }),

      setCountry: (code) => set({ countryCode: code, language: "en" }),
      setLanguage: (lang) => set({ language: lang }),
      toggleDataSaver: () => set({ dataSaver: !get().dataSaver }),
      acceptConsent: () => set({ consentAcceptedAt: now() }),
      acceptDioDisclaimer: () => set({ dioDisclaimerAcceptedAt: now() }),

      hasPrescriptionFor: (medicationName) =>
        get().prescriptions.some((p) =>
          p.items.some((i) =>
            i.name.toLowerCase().includes(medicationName.toLowerCase().split(" ")[0])
          )
        ),

      addToCart: (medicationId, pharmacyId) => {
        const { cart, cartPharmacyId } = get();
        const med = medicationById(medicationId);
        if (med?.requiresPrescription && !get().hasPrescriptionFor(med.name)) {
          return { ok: false, reason: "rx_required" };
        }
        if (cartPharmacyId && cartPharmacyId !== pharmacyId && cart.length > 0) {
          return { ok: false, reason: "pharmacy_conflict" };
        }
        const existing = cart.find((c) => c.medicationId === medicationId);
        set({
          cartPharmacyId: pharmacyId,
          cart: existing
            ? cart.map((c) =>
                c.medicationId === medicationId
                  ? { ...c, quantity: c.quantity + 1 }
                  : c
              )
            : [...cart, { medicationId, quantity: 1 }],
        });
        return { ok: true };
      },

      setCartQty: (medicationId, quantity) => {
        const cart = get()
          .cart.map((c) =>
            c.medicationId === medicationId ? { ...c, quantity } : c
          )
          .filter((c) => c.quantity > 0);
        set({ cart, cartPharmacyId: cart.length ? get().cartPharmacyId : null });
      },

      clearCart: () => set({ cart: [], cartPharmacyId: null }),

      placeOrder: (deliveryAddress, deliveryFee) => {
        const { cart, cartPharmacyId } = get();
        const items = cart.map((c) => {
          const m = medicationById(c.medicationId)!;
          return {
            medicationId: m.id,
            name: m.name,
            strength: m.strength,
            quantity: c.quantity,
            unitPrice: m.price,
          };
        });
        // Default to the current country's fee so a caller that forgets to
        // pass one still records what checkout actually charged.
        const fee = deliveryFee ?? getCountry(get().countryCode).deliveryFee;
        const subtotal = items.reduce((s, i) => s + i.unitPrice * i.quantity, 0);
        const order: Order = {
          id: uid(),
          pharmacyId: cartPharmacyId!,
          status: "confirmed",
          items,
          deliveryFee: fee,
          total: subtotal + fee,
          deliveryAddress,
          paystackReference: "PSK-" + uid().toUpperCase(),
          createdAt: now(),
        };
        set({ orders: [order, ...get().orders], cart: [], cartPharmacyId: null });
        get().addNotification(
          "Order confirmed",
          `Your order of ${items.length} item(s) has been received by ${pharmacyById(order.pharmacyId)?.name}.`,
          `/patient/orders/${order.id}`
        );
        return order;
      },

      advanceOrder: (orderId) => {
        const flow: OrderStatus[] = ["confirmed", "processing", "shipped", "delivered"];
        const order = get().orders.find((o) => o.id === orderId);
        if (!order) return;
        const idx = flow.indexOf(order.status);
        if (idx < 0 || idx >= flow.length - 1) return;
        const next = flow[idx + 1];
        const delivered = next === "delivered";
        set({
          orders: get().orders.map((o) =>
            o.id === orderId
              ? { ...o, status: next, deliveredAt: delivered ? now() : o.deliveredAt }
              : o
          ),
        });
        if (delivered) {
          const c = get().createCase("adherence", orderId);
          const medList = order.items.map((i) => `${i.name} ${i.strength}`).join(", ");
          get().addMessage(
            c.id,
            "assistant",
            `Your delivery from ${pharmacyById(order.pharmacyId)?.name} just arrived — ${medList}. I'll help you stay on track. Want me to set up dose reminders, or do you have any questions about how to take these?`
          );
          const reminders: Reminder[] = order.items.map((i) => ({
            id: uid(),
            medicationName: i.name,
            dosage: i.strength,
            frequencyLabel: "Twice daily",
            nextAt: new Date(Date.now() + 12 * 3600_000).toISOString(),
            status: "active" as const,
          }));
          set({ reminders: [...reminders, ...get().reminders] });
          get().addNotification(
            "Medication delivered",
            "Dio has started your adherence check-in.",
            "/patient/dio?case=" + c.id
          );
        } else {
          get().addNotification(
            "Order update",
            `Your order is now ${next}.`,
            `/patient/orders/${orderId}`
          );
        }
      },

      createCase: (type, linkedOrderId) => {
        const c: AICase = {
          id: uid(),
          type,
          status: "active",
          redFlags: [],
          linkedOrderId,
          createdAt: now(),
        };
        set({ cases: [c, ...get().cases] });
        return c;
      },

      addMessage: (caseId, role, content) =>
        set({
          messages: [
            ...get().messages,
            { id: uid(), caseId, role, content, createdAt: now() },
          ],
        }),

      applyMarkers: (caseId, markers) =>
        set({
          cases: get().cases.map((c) =>
            c.id === caseId
              ? {
                  ...c,
                  triageLevel: markers.triage ?? c.triageLevel,
                  bucket: markers.bucket ?? c.bucket,
                  chiefComplaint: markers.complaint ?? c.chiefComplaint,
                  specialtyRequired: markers.specialty ?? c.specialtyRequired,
                  otcRecommendation: markers.otc ?? c.otcRecommendation,
                  redFlags: markers.redFlags ?? c.redFlags,
                }
              : c
          ),
        }),

      recordAudit: (caseId, engine, markers) =>
        set({
          auditLog: [
            {
              id: uid(),
              caseId,
              engine,
              triageLevel: markers.triage,
              bucket: markers.bucket,
              redFlags: markers.redFlags ?? [],
              at: now(),
            },
            ...get().auditLog,
          ],
        }),

      escalateCase: (caseId) =>
        set({
          cases: get().cases.map((c) =>
            c.id === caseId ? { ...c, status: "escalated" } : c
          ),
        }),

      bookConsultation: (doctorId, scheduledAt, fee, caseId) => {
        const consult: Consultation = {
          id: uid(),
          doctorId,
          caseId,
          status: "confirmed",
          scheduledAt,
          fee,
          createdAt: now(),
        };
        set({ consultations: [consult, ...get().consultations] });
        if (caseId) get().escalateCase(caseId);
        get().addNotification(
          "Consultation booked",
          "Your video consultation has been confirmed.",
          "/patient/dashboard"
        );
        return consult;
      },

      updateConsultation: (id, status) =>
        set({
          consultations: get().consultations.map((c) =>
            c.id === id ? { ...c, status } : c
          ),
        }),

      issuePrescription: (doctorName, diagnosis, notes, items) => {
        const p: Prescription = {
          id: uid(),
          doctorName,
          diagnosis,
          notes,
          items,
          dispensed: false,
          createdAt: now(),
        };
        set({ prescriptions: [p, ...get().prescriptions] });
        get().addNotification(
          "New prescription",
          `${doctorName} issued a prescription. You can now order the prescribed medication.`,
          "/patient/prescriptions"
        );
        return p;
      },

      logDose: (reminderId) =>
        set({
          reminders: get().reminders.map((r) =>
            r.id === reminderId
              ? {
                  ...r,
                  lastTakenAt: now(),
                  nextAt: new Date(Date.now() + 12 * 3600_000).toISOString(),
                }
              : r
          ),
        }),

      dismissCheckin: () => set({ checkinDismissedAt: now() }),

      addNotification: (title, message, actionUrl) =>
        set({
          notifications: [
            { id: uid(), title, message, actionUrl, read: false, createdAt: now() },
            ...get().notifications,
          ],
        }),

      markAllRead: () =>
        set({
          notifications: get().notifications.map((n) => ({ ...n, read: true })),
        }),

      resetDemo: () =>
        set({
          ...initialData,
          consentAcceptedAt: null,
          dioDisclaimerAcceptedAt: null,
          patientProfile: null,
          providerApplication: null,
        }),
    }),
    { name: "mediconnect-demo" }
  )
);

/** Proactive check-in per brief §6.5: active case (3d) → delivered order (5d) → inactivity (7d) → time greeting */
export function getCheckin(s: AppState): { message: string; caseId?: string } | null {
  if (
    s.checkinDismissedAt &&
    Date.now() - new Date(s.checkinDismissedAt).getTime() < 24 * 3600_000
  )
    return null;

  const days = (iso: string) => (Date.now() - new Date(iso).getTime()) / 86_400_000;

  const activeCase = s.cases.find(
    (c) => c.type === "triage" && c.status === "active" && c.chiefComplaint && days(c.createdAt) <= 3
  );
  if (activeCase)
    return {
      message: `How are you feeling since we talked about your ${activeCase.chiefComplaint?.toLowerCase()}? Any better?`,
      caseId: activeCase.id,
    };

  const delivered = s.orders.find(
    (o) => o.deliveredAt && days(o.deliveredAt) <= 5
  );
  if (delivered)
    return {
      message: "Your medication arrived recently — have you been keeping up with your doses?",
    };

  const lastMsg = s.messages[s.messages.length - 1];
  if (lastMsg && days(lastMsg.createdAt) >= 7)
    return { message: "It's been a while since we last spoke. How have you been feeling?" };

  const h = new Date().getHours();
  const greeting = h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
  return { message: `${greeting}! I'm here whenever you need me. How are you feeling today?` };
}
