import crypto from "crypto";
import type { DeploymentSubmissionInput } from "./types";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const PNG_DATA_URL_RE = /^data:image\/png;base64,[A-Za-z0-9+/=]+$/;
const MAX_SIG_LENGTH = 350_000; // ~250 KB PNG cap per signature
const MAX_TEXT_LENGTH = 1000;

export function isValidUuid(value: string): boolean {
  return UUID_RE.test(value);
}

/**
 * Fail-closed, constant-time admin password check.
 * If ADMIN_PASSWORD is not configured in Vercel env vars, access is ALWAYS denied.
 */
export function verifyAdminPassword(provided: string | null): {
  ok: boolean;
  status: number;
  error?: string;
} {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected || expected.length < 8) {
    return {
      ok: false,
      status: 503,
      error: "Admin dashboard is locked until ADMIN_PASSWORD (min 8 chars) is set.",
    };
  }
  if (!provided) {
    return { ok: false, status: 401, error: "Unauthorized" };
  }
  const a = Buffer.from(provided, "utf8");
  const b = Buffer.from(expected, "utf8");
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return { ok: false, status: 401, error: "Unauthorized" };
  }
  return { ok: true, status: 200 };
}

/**
 * Neutralizes spreadsheet formula injection (=, +, -, @, tab, CR) for webhook exports.
 */
export function sanitizeSpreadsheetCell(value: string | number): string | number {
  if (typeof value === "number") return value;
  const trimmed = String(value ?? "");
  if (/^[=+\-@\t\r]/.test(trimmed)) {
    return "'" + trimmed;
  }
  return trimmed;
}

function cleanStr(v: unknown, maxLen = MAX_TEXT_LENGTH): string {
  if (typeof v !== "string") return "";
  return v.trim().slice(0, maxLen);
}

function cleanStrArray(v: unknown, maxItems = 20): string[] {
  if (!Array.isArray(v)) return [];
  return v
    .filter((item): item is string => typeof item === "string")
    .map((s) => s.trim().slice(0, 200))
    .filter(Boolean)
    .slice(0, maxItems);
}

function isValidSignature(url: string, required: boolean): boolean {
  if (!url) return !required;
  if (url.length > MAX_SIG_LENGTH) return false;
  return PNG_DATA_URL_RE.test(url);
}

export function validateAndSanitizeSubmission(raw: unknown): {
  ok: true;
  data: DeploymentSubmissionInput;
} | {
  ok: false;
  error: string;
} {
  if (!raw || typeof raw !== "object") {
    return { ok: false, error: "Invalid request payload." };
  }
  const b = raw as Record<string, unknown>;

  const monthlyCharge = Number(b.monthlyCharge);
  const securityDeposit = Number(b.securityDeposit);
  if (!Number.isFinite(monthlyCharge) || monthlyCharge < 0 || monthlyCharge > 10_000_000) {
    return { ok: false, error: "Invalid monthly service charge." };
  }
  if (!Number.isFinite(securityDeposit) || securityDeposit < 0 || securityDeposit > 10_000_000) {
    return { ok: false, error: "Invalid security deposit." };
  }

  const data: DeploymentSubmissionInput = {
    officeFileNo: cleanStr(b.officeFileNo, 64),
    officeCoordinator: cleanStr(b.officeCoordinator, 150),
    authorizedSignatory: cleanStr(b.authorizedSignatory, 150),
    patientFullName: cleanStr(b.patientFullName, 200),
    patientDobAge: cleanStr(b.patientDobAge, 80),
    patientGender: cleanStr(b.patientGender, 30),
    primaryDiagnosis: cleanStr(b.primaryDiagnosis, 400),
    secondaryConditions: cleanStr(b.secondaryConditions, 400),
    serviceAddress: cleanStr(b.serviceAddress, 600),
    cityPinCode: cleanStr(b.cityPinCode, 120),
    clientName: cleanStr(b.clientName, 200),
    relationshipToPatient: cleanStr(b.relationshipToPatient, 100),
    primaryContact: cleanStr(b.primaryContact, 30),
    whatsappNo: cleanStr(b.whatsappNo, 30),
    emailAddress: cleanStr(b.emailAddress, 200),
    alternateContact: cleanStr(b.alternateContact, 30),
    emergencyContactName: cleanStr(b.emergencyContactName, 200),
    emergencyRelationship: cleanStr(b.emergencyRelationship, 100),
    emergencyContactNo: cleanStr(b.emergencyContactNo, 30),
    treatingDoctorHospital: cleanStr(b.treatingDoctorHospital, 300),
    careProviderType: cleanStr(b.careProviderType, 120),
    dutyType: cleanStr(b.dutyType, 120),
    startDate: cleanStr(b.startDate, 30),
    expectedEndDate: cleanStr(b.expectedEndDate, 30),
    clinicalServices: cleanStrArray(b.clinicalServices),
    adlServices: cleanStrArray(b.adlServices),
    monthlyCharge,
    logisticsFee: cleanStr(b.logisticsFee, 120),
    securityDeposit,
    modeOfPayment: cleanStr(b.modeOfPayment, 80),
    sigClientName: cleanStr(b.sigClientName, 200),
    sigClientDate: cleanStr(b.sigClientDate, 30),
    sigClientDataUrl: typeof b.sigClientDataUrl === "string" ? b.sigClientDataUrl : "",
    sigRepName: cleanStr(b.sigRepName, 200),
    sigRepDate: cleanStr(b.sigRepDate, 30),
    sigRepDataUrl: typeof b.sigRepDataUrl === "string" ? b.sigRepDataUrl : "",
    sigWitnessName: cleanStr(b.sigWitnessName, 200),
    sigWitnessDate: cleanStr(b.sigWitnessDate, 30),
    sigWitnessDataUrl: typeof b.sigWitnessDataUrl === "string" ? b.sigWitnessDataUrl : "",
    consentsAccepted: b.consentsAccepted === true,
    annexDatePlace: cleanStr(b.annexDatePlace, 200),
    sigAnnexClientDataUrl: typeof b.sigAnnexClientDataUrl === "string" ? b.sigAnnexClientDataUrl : "",
    sigAnnexRepDataUrl: typeof b.sigAnnexRepDataUrl === "string" ? b.sigAnnexRepDataUrl : "",
  };

  const requiredStrings: (keyof DeploymentSubmissionInput)[] = [
    "officeFileNo",
    "patientFullName",
    "patientDobAge",
    "patientGender",
    "primaryDiagnosis",
    "serviceAddress",
    "cityPinCode",
    "clientName",
    "relationshipToPatient",
    "primaryContact",
    "emergencyContactName",
    "emergencyRelationship",
    "emergencyContactNo",
    "careProviderType",
    "dutyType",
    "startDate",
    "modeOfPayment",
    "sigClientName",
    "sigClientDate",
    "sigRepName",
    "sigRepDate",
    "annexDatePlace",
  ];

  for (const key of requiredStrings) {
    if (!data[key]) {
      return { ok: false, error: `Missing required field: ${key}` };
    }
  }

  if (!data.consentsAccepted) {
    return { ok: false, error: "All 7 Annexure I consents must be accepted." };
  }

  if (
    !isValidSignature(data.sigClientDataUrl, true) ||
    !isValidSignature(data.sigRepDataUrl, true) ||
    !isValidSignature(data.sigAnnexClientDataUrl, true) ||
    !isValidSignature(data.sigAnnexRepDataUrl, true) ||
    !isValidSignature(data.sigWitnessDataUrl || "", false)
  ) {
    return { ok: false, error: "Invalid or oversized signature image." };
  }

  return { ok: true, data };
}
