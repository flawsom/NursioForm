export interface DeploymentSubmissionInput {
  officeFileNo: string;
  officeCoordinator?: string;
  authorizedSignatory?: string;

  patientFullName: string;
  patientDobAge: string;
  patientGender: string;
  primaryDiagnosis: string;
  secondaryConditions?: string;
  serviceAddress: string;
  cityPinCode: string;

  clientName: string;
  relationshipToPatient: string;
  primaryContact: string;
  whatsappNo?: string;
  emailAddress?: string;
  alternateContact?: string;

  emergencyContactName: string;
  emergencyRelationship: string;
  emergencyContactNo: string;
  treatingDoctorHospital?: string;

  careProviderType: string;
  dutyType: string;
  startDate: string;
  expectedEndDate?: string;

  clinicalServices: string[];
  adlServices: string[];

  monthlyCharge: number;
  logisticsFee?: string;
  securityDeposit: number;
  modeOfPayment: string;

  sigClientName: string;
  sigClientDate: string;
  sigClientDataUrl: string;

  sigRepName: string;
  sigRepDate: string;
  sigRepDataUrl: string;

  sigWitnessName?: string;
  sigWitnessDate?: string;
  sigWitnessDataUrl?: string;

  consentsAccepted: boolean;
  annexDatePlace: string;
  sigAnnexClientDataUrl: string;
  sigAnnexRepDataUrl: string;
}

export const CLINICAL_SERVICES = [
  "Vital signs monitoring (BP, Pulse, SpO2, Temp)",
  "Medication reminders & assistance",
  "Injection / IV / catheter / wound care",
  "Oxygen therapy support & monitoring",
  "Post-operative / chronic illness care",
  "Palliative / end-of-life comfort care",
  "Tracheostomy / NGT care",
  "Insulin administration (as prescribed)",
] as const;

export const ADL_SERVICES = [
  "Bathing, grooming, oral hygiene",
  "Feeding assistance (oral / NG tube)",
  "Positioning, turning & pressure sore prevention",
  "Toileting & incontinence care",
  "Mobility support & fall prevention",
  "Patient laundry & bed-making",
] as const;

export const CONSENTS = [
  {
    id: 1,
    title: "Patient Care & Service Authorization",
    body: "I authorize Nursio to deploy qualified nurses/attendants as per doctor's instructions only. I understand Nursio does not diagnose, prescribe, or modify treatment plans, is not a hospital, and guarantees no specific outcomes.",
  },
  {
    id: 2,
    title: "Emergency Response & Liability",
    body: "I authorize Nursio to contact my family, treating doctor, or emergency services if required. I accept that Nursio is not liable for deterioration, natural death, or adverse treatment outcomes. All emergency and hospital expenses are borne by me.",
  },
  {
    id: 3,
    title: "Medical Data & Confidentiality",
    body: "I consent to Nursio collecting and using relevant medical data for care coordination. De-identified data may be used for internal training, quality improvement, and compliance only - never shared or sold to third parties.",
  },
  {
    id: 4,
    title: "Photo / Video Monitoring",
    body: "I consent to limited monitoring in common areas only (not in bathrooms or bedrooms) for safety and quality purposes. Anonymized media may be used internally for training with prior communication.",
  },
  {
    id: 5,
    title: "Payment & Non-Refund",
    body: "I agree to pay all charges on time. I acknowledge that services are non-refundable once commenced. Immediate termination may occur for non-payment, abuse, harassment, or safety violations.",
  },
  {
    id: 6,
    title: "Valuables Disclaimer",
    body: "I acknowledge that Nursio and its Care Providers are not responsible for loss or damage to valuables or personal belongings. I will secure all valuables independently.",
  },
  {
    id: 7,
    title: "Final Declaration",
    body: "I confirm this form has been read to me / by me in a language I understand, that I sign voluntarily without coercion, and that this Annexure is legally binding as part of the Home Care Deployment Agreement.",
  },
] as const;
