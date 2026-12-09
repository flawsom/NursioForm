import { sanitizeSpreadsheetCell } from "./security";
import { google } from "googleapis";
import type { DeploymentSubmissionInput } from "./types";

const SHEET_HEADERS = [
  "Submitted At (IST)",
  "File No.",
  "Coordinator",
  "Patient Full Name",
  "DOB / Age",
  "Gender",
  "Primary Diagnosis",
  "Secondary Conditions / Allergies",
  "Service Address",
  "City / Pin Code",
  "Client / Guardian Name",
  "Relationship",
  "Primary Contact",
  "WhatsApp No.",
  "Email Address",
  "Alternate Contact",
  "Emergency Contact Name",
  "Emergency Relationship",
  "Emergency Contact No.",
  "Treating Doctor / Hospital",
  "Care Provider Type",
  "Duty Type",
  "Start Date",
  "Expected End Date",
  "Clinical Services",
  "Daily Living Services",
  "Monthly Charge (INR)",
  "Logistics Fee",
  "Security Deposit (INR)",
  "Mode of Payment",
  "Client Signatory",
  "Client Sign Date",
  "Nursio Rep Signatory",
  "Rep Sign Date",
  "Witness Name",
  "Consents Accepted (7/7)",
  "Annexure Date & Place",
];

function buildRow(input: DeploymentSubmissionInput): (string | number)[] {
  const istTime = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
  return [
    istTime,
    input.officeFileNo,
    input.officeCoordinator || "",
    input.patientFullName,
    input.patientDobAge,
    input.patientGender,
    input.primaryDiagnosis,
    input.secondaryConditions || "",
    input.serviceAddress,
    input.cityPinCode,
    input.clientName,
    input.relationshipToPatient,
    input.primaryContact,
    input.whatsappNo || "",
    input.emailAddress || "",
    input.alternateContact || "",
    input.emergencyContactName,
    input.emergencyRelationship,
    input.emergencyContactNo,
    input.treatingDoctorHospital || "",
    input.careProviderType,
    input.dutyType,
    input.startDate,
    input.expectedEndDate || "",
    (input.clinicalServices || []).join("; "),
    (input.adlServices || []).join("; "),
    input.monthlyCharge,
    input.logisticsFee || "₹0",
    input.securityDeposit,
    input.modeOfPayment,
    input.sigClientName,
    input.sigClientDate,
    input.sigRepName,
    input.sigRepDate,
    input.sigWitnessName || "",
    input.consentsAccepted ? "YES (7/7)" : "NO",
    input.annexDatePlace,
  ];
}

export async function syncToGoogleSheets(
  input: DeploymentSubmissionInput
): Promise<{ synced: boolean; error: string | null }> {
  const row = buildRow(input);

  // Path A: Official Google Sheets API v4 (Service Account)
  const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID;
  const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const rawKey = process.env.GOOGLE_PRIVATE_KEY;
  const tabName = process.env.GOOGLE_SHEETS_TAB_NAME || "Agreements";

  if (spreadsheetId && clientEmail && rawKey) {
    try {
      const auth = new google.auth.JWT({
        email: clientEmail,
        key: rawKey.replace(/\\n/g, "\n"),
        scopes: ["https://www.googleapis.com/auth/spreadsheets"],
      });
      const sheets = google.sheets({ version: "v4", auth });

      const existing = await sheets.spreadsheets.values.get({
        spreadsheetId,
        range: `${tabName}!A1:A1`,
      });

      if (!existing.data.values || existing.data.values.length === 0) {
        await sheets.spreadsheets.values.update({
          spreadsheetId,
          range: `${tabName}!A1`,
          valueInputOption: "RAW",
          requestBody: { values: [SHEET_HEADERS] },
        });
      }

      await sheets.spreadsheets.values.append({
        spreadsheetId,
        range: `${tabName}!A:AK`,
        valueInputOption: "RAW",
        requestBody: { values: [row.map(sanitizeSpreadsheetCell)] },
      });

      return { synced: true, error: null };
    } catch (err) {
      return { synced: false, error: err instanceof Error ? err.message : String(err) };
    }
  }

  // Path B: Optional Apps Script Webhook URL
  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const resp = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ headers: SHEET_HEADERS, row: row.map(sanitizeSpreadsheetCell) }),
      });
      if (!resp.ok) {
        return { synced: false, error: `Webhook HTTP ${resp.status}` };
      }
      return { synced: true, error: null };
    } catch (err) {
      return { synced: false, error: err instanceof Error ? err.message : String(err) };
    }
  }

  return { synced: false, error: "Google Sheets env vars not configured yet." };
}
