export type Role = "patient" | "doctor" | "nurse" | "pharmacy" | "admin";

export interface User {
  id: string;
  role: Role;
  fullName: string;
  email: string;
  phone?: string;
  city?: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  bio: string;
  qualifications: string[];
  yearsExperience: number;
  hospital: string;
  city: string;
  fee: number;
  rating: number;
  totalConsultations: number;
  languages: string[];
  verified: boolean;
}

export interface Nurse {
  id: string;
  name: string;
  qualification: string;
  skills: string[];
  ratePerMin: number;
  rating: number;
  verified: boolean;
}

export interface Pharmacy {
  id: string;
  name: string;
  address: string;
  city: string;
  phone: string;
  hoursOpen: string;
  hoursClose: string;
  verified: boolean;
  rating: number;
}

export interface Medication {
  id: string;
  pharmacyId: string;
  name: string;
  genericName: string;
  category: string;
  description: string;
  dosageForm: string;
  strength: string;
  price: number;
  requiresPrescription: boolean;
  inStock: boolean;
  stockQuantity: number;
}

export type TriageLevel = "green" | "yellow" | "red";
export type Bucket = "A" | "B" | "C" | "D";

export interface DioMarkers {
  triage?: TriageLevel;
  bucket?: Bucket;
  complaint?: string;
  redFlags?: string[];
  otc?: string;
  specialty?: string;
}

export interface AICase {
  id: string;
  type: "triage" | "adherence" | "checkin" | "followup";
  status: "active" | "escalated" | "completed";
  chiefComplaint?: string;
  triageLevel?: TriageLevel;
  bucket?: Bucket;
  specialtyRequired?: string;
  otcRecommendation?: string;
  redFlags: string[];
  linkedOrderId?: string;
  createdAt: string;
}

export interface AIMessage {
  id: string;
  caseId: string;
  role: "user" | "assistant";
  content: string;
  createdAt: string;
}

export type OrderStatus =
  | "confirmed"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";

export interface OrderItem {
  medicationId: string;
  name: string;
  strength: string;
  quantity: number;
  unitPrice: number;
}

export interface Order {
  id: string;
  pharmacyId: string;
  status: OrderStatus;
  items: OrderItem[];
  total: number;
  deliveryAddress: string;
  paystackReference: string;
  createdAt: string;
  deliveredAt?: string;
}

export interface Consultation {
  id: string;
  doctorId: string;
  caseId?: string;
  status: "requested" | "confirmed" | "in_progress" | "completed" | "cancelled";
  scheduledAt: string;
  fee: number;
  createdAt: string;
}

export interface PrescriptionItem {
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
  quantity: number;
}

export interface Prescription {
  id: string;
  doctorName: string;
  diagnosis: string;
  notes: string;
  items: PrescriptionItem[];
  dispensed: boolean;
  createdAt: string;
}

export interface Reminder {
  id: string;
  medicationName: string;
  dosage: string;
  frequencyLabel: string;
  nextAt: string;
  lastTakenAt?: string;
  status: "active" | "paused" | "completed";
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  read: boolean;
  actionUrl?: string;
  createdAt: string;
}

export interface CartItem {
  medicationId: string;
  quantity: number;
}

export interface AuditEntry {
  id: string;
  caseId: string;
  engine: string;
  triageLevel?: TriageLevel;
  bucket?: Bucket;
  redFlags: string[];
  at: string;
}

// Country-aware currency. `naira` kept as an NGN alias so existing callers
// keep working; new code should prefer `formatMoney(amount, countryCode)`.
export { formatMoney } from "./config/countries";
export const naira = (n: number) =>
  "₦" + n.toLocaleString("en-NG", { maximumFractionDigits: 0 });
