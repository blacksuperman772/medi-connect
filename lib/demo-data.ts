import { Doctor, Medication, Nurse, Pharmacy } from "./types";

export const DOCTORS: Doctor[] = [
  {
    id: "doc-1",
    name: "Dr. Adaeze Nwosu",
    specialty: "General Physician",
    bio: "Family medicine physician focused on preventive care and chronic disease management across all ages.",
    qualifications: ["MBBS (UNILAG)", "FWACP"],
    yearsExperience: 11,
    hospital: "Lagoon Hospitals, Ikoyi",
    city: "Lagos",
    fee: 5000,
    rating: 4.8,
    totalConsultations: 1240,
    languages: ["English", "Igbo"],
    verified: true,
  },
  {
    id: "doc-2",
    name: "Dr. Tunde Bakare",
    specialty: "Cardiologist",
    bio: "Consultant cardiologist with special interest in hypertension and heart failure management.",
    qualifications: ["MBBS (UI)", "FMCP (Cardiology)"],
    yearsExperience: 16,
    hospital: "Reddington Hospital, VI",
    city: "Lagos",
    fee: 15000,
    rating: 4.9,
    totalConsultations: 980,
    languages: ["English", "Yoruba"],
    verified: true,
  },
  {
    id: "doc-3",
    name: "Dr. Fatima Abdullahi",
    specialty: "Pediatrician",
    bio: "Caring for newborns through adolescents. Passionate about vaccination and child nutrition.",
    qualifications: ["MBBS (ABU)", "FWACP (Paed)"],
    yearsExperience: 9,
    hospital: "National Hospital, Abuja",
    city: "Abuja",
    fee: 7000,
    rating: 4.7,
    totalConsultations: 860,
    languages: ["English", "Hausa"],
    verified: true,
  },
  {
    id: "doc-4",
    name: "Dr. Chidi Okeke",
    specialty: "Dermatologist",
    bio: "Skin, hair and nail specialist. Expertise in eczema, acne and pigmentation disorders in African skin.",
    qualifications: ["MBBS (UNN)", "FMCP (Derm)"],
    yearsExperience: 8,
    hospital: "St. Nicholas Hospital, Lagos",
    city: "Lagos",
    fee: 10000,
    rating: 4.6,
    totalConsultations: 540,
    languages: ["English", "Igbo"],
    verified: true,
  },
  {
    id: "doc-5",
    name: "Dr. Amina Yusuf",
    specialty: "Gynecologist",
    bio: "Obstetrician-gynecologist supporting women through fertility, pregnancy and reproductive health.",
    qualifications: ["MBBS (BUK)", "FWACS (O&G)"],
    yearsExperience: 13,
    hospital: "Nisa Premier Hospital, Abuja",
    city: "Abuja",
    fee: 12000,
    rating: 4.9,
    totalConsultations: 1105,
    languages: ["English", "Hausa"],
    verified: true,
  },
  {
    id: "doc-6",
    name: "Dr. Emeka Eze",
    specialty: "Neurologist",
    bio: "Neurologist managing migraine, epilepsy, stroke recovery and nerve disorders.",
    qualifications: ["MBBS (UNIBEN)", "FMCP (Neuro)"],
    yearsExperience: 14,
    hospital: "UBTH, Benin City",
    city: "Benin City",
    fee: 14000,
    rating: 4.7,
    totalConsultations: 610,
    languages: ["English"],
    verified: true,
  },
];

export const NURSES: Nurse[] = [
  {
    id: "nur-1",
    name: "Nurse Blessing Adeyemi",
    qualification: "Registered Nurse (RN)",
    skills: ["Wound care", "Maternal health", "Health education"],
    ratePerMin: 50,
    rating: 4.8,
    verified: true,
  },
  {
    id: "nur-2",
    name: "Nurse Ibrahim Musa",
    qualification: "Nurse Practitioner (NP)",
    skills: ["Chronic care", "Diabetes support", "Elderly care"],
    ratePerMin: 70,
    rating: 4.6,
    verified: true,
  },
  {
    id: "nur-3",
    name: "Nurse Chioma Obi",
    qualification: "Midwife",
    skills: ["Antenatal support", "Newborn care", "Breastfeeding support"],
    ratePerMin: 60,
    rating: 4.9,
    verified: true,
  },
];

export const PHARMACIES: Pharmacy[] = [
  {
    id: "pha-1",
    name: "GoodHealth Pharmacy",
    address: "12 Admiralty Way, Lekki Phase 1",
    city: "Lagos",
    phone: "+234 801 234 5678",
    hoursOpen: "08:00",
    hoursClose: "21:00",
    verified: true,
    rating: 4.7,
  },
  {
    id: "pha-2",
    name: "CarePoint Pharmacy",
    address: "45 Allen Avenue, Ikeja",
    city: "Lagos",
    phone: "+234 802 345 6789",
    hoursOpen: "08:00",
    hoursClose: "22:00",
    verified: true,
    rating: 4.5,
  },
  {
    id: "pha-3",
    name: "Wellspring Pharmacy",
    address: "3 Aminu Kano Crescent, Wuse 2",
    city: "Abuja",
    phone: "+234 803 456 7890",
    hoursOpen: "09:00",
    hoursClose: "20:00",
    verified: true,
    rating: 4.8,
  },
];

export const MEDICATIONS: Medication[] = [
  // GoodHealth
  { id: "med-1", pharmacyId: "pha-1", name: "Paracetamol", genericName: "Acetaminophen", category: "Pain Relief", description: "Relief of mild to moderate pain and fever.", dosageForm: "Tablet", strength: "500mg", price: 800, requiresPrescription: false, inStock: true, stockQuantity: 120 },
  { id: "med-2", pharmacyId: "pha-1", name: "Ibuprofen", genericName: "Ibuprofen", category: "Pain Relief", description: "Anti-inflammatory pain relief for aches, cramps and fever.", dosageForm: "Tablet", strength: "400mg", price: 1200, requiresPrescription: false, inStock: true, stockQuantity: 80 },
  { id: "med-3", pharmacyId: "pha-1", name: "Loratadine", genericName: "Loratadine", category: "Allergy", description: "Non-drowsy antihistamine for allergies and hay fever.", dosageForm: "Tablet", strength: "10mg", price: 1500, requiresPrescription: false, inStock: true, stockQuantity: 60 },
  { id: "med-4", pharmacyId: "pha-1", name: "Amoxicillin", genericName: "Amoxicillin", category: "Antibiotics", description: "Broad-spectrum antibiotic. Requires a valid prescription.", dosageForm: "Capsule", strength: "500mg", price: 2500, requiresPrescription: true, inStock: true, stockQuantity: 45 },
  { id: "med-5", pharmacyId: "pha-1", name: "ORS Sachets", genericName: "Oral Rehydration Salts", category: "Digestive Health", description: "Rehydration therapy for diarrhoea and dehydration. Pack of 10.", dosageForm: "Powder", strength: "20.5g", price: 900, requiresPrescription: false, inStock: true, stockQuantity: 200 },
  // CarePoint
  { id: "med-6", pharmacyId: "pha-2", name: "Paracetamol", genericName: "Acetaminophen", category: "Pain Relief", description: "Relief of mild to moderate pain and fever.", dosageForm: "Tablet", strength: "500mg", price: 700, requiresPrescription: false, inStock: true, stockQuantity: 300 },
  { id: "med-7", pharmacyId: "pha-2", name: "Cough Syrup", genericName: "Dextromethorphan", category: "Cold & Flu", description: "Soothing relief for dry, irritating coughs.", dosageForm: "Syrup", strength: "100ml", price: 1800, requiresPrescription: false, inStock: true, stockQuantity: 50 },
  { id: "med-8", pharmacyId: "pha-2", name: "Vitamin C", genericName: "Ascorbic Acid", category: "Vitamins", description: "Immune support. 1000mg effervescent tablets.", dosageForm: "Tablet", strength: "1000mg", price: 2200, requiresPrescription: false, inStock: true, stockQuantity: 90 },
  { id: "med-9", pharmacyId: "pha-2", name: "Antacid Suspension", genericName: "Magnesium Trisilicate", category: "Digestive Health", description: "Fast relief for heartburn and indigestion.", dosageForm: "Syrup", strength: "200ml", price: 1400, requiresPrescription: false, inStock: true, stockQuantity: 70 },
  { id: "med-10", pharmacyId: "pha-2", name: "Artemether/Lumefantrine", genericName: "Coartem", category: "Antimalarial", description: "ACT antimalarial therapy — full adult course.", dosageForm: "Tablet", strength: "20/120mg", price: 3500, requiresPrescription: false, inStock: true, stockQuantity: 40 },
  // Wellspring
  { id: "med-11", pharmacyId: "pha-3", name: "Paracetamol", genericName: "Acetaminophen", category: "Pain Relief", description: "Relief of mild to moderate pain and fever.", dosageForm: "Tablet", strength: "500mg", price: 850, requiresPrescription: false, inStock: false, stockQuantity: 0 },
  { id: "med-12", pharmacyId: "pha-3", name: "Multivitamin", genericName: "Multivitamin Complex", category: "Vitamins", description: "Daily multivitamin for energy and immunity.", dosageForm: "Tablet", strength: "30 tablets", price: 3000, requiresPrescription: false, inStock: true, stockQuantity: 55 },
  { id: "med-13", pharmacyId: "pha-3", name: "Ibuprofen", genericName: "Ibuprofen", category: "Pain Relief", description: "Anti-inflammatory pain relief for aches, cramps and fever.", dosageForm: "Tablet", strength: "400mg", price: 1100, requiresPrescription: false, inStock: true, stockQuantity: 65 },
  { id: "med-14", pharmacyId: "pha-3", name: "Loratadine", genericName: "Loratadine", category: "Allergy", description: "Non-drowsy antihistamine for allergies and hay fever.", dosageForm: "Tablet", strength: "10mg", price: 1600, requiresPrescription: false, inStock: true, stockQuantity: 30 },
];

export const SPECIALTIES = Array.from(new Set(DOCTORS.map((d) => d.specialty)));

export const doctorById = (id: string) => DOCTORS.find((d) => d.id === id);
export const pharmacyById = (id: string) => PHARMACIES.find((p) => p.id === id);
export const medicationById = (id: string) => MEDICATIONS.find((m) => m.id === id);

/**
 * Cheaper equivalent by generic (chemical) name. Serves cash-paying patients:
 * the same active ingredient is often available under a different brand or
 * pharmacy for less. Returns a cheaper, in-stock, non-prescription option
 * (or null if the given medication is already the cheapest).
 */
export function cheaperGenericFor(med: Medication): Medication | null {
  const alternatives = MEDICATIONS.filter(
    (m) =>
      m.id !== med.id &&
      m.inStock &&
      !m.requiresPrescription &&
      m.genericName.toLowerCase() === med.genericName.toLowerCase() &&
      m.price < med.price
  ).sort((a, b) => a.price - b.price);
  return alternatives[0] ?? null;
}
