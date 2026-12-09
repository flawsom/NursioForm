import { NextRequest, NextResponse } from "next/server";
import { insertAgreement, listAgreements } from "@/lib/db";
import { syncToGoogleSheets } from "@/lib/googleSheets";
import type { DeploymentSubmissionInput } from "@/lib/types";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as DeploymentSubmissionInput;
    const required: (keyof DeploymentSubmissionInput)[] = [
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
      "sigClientDataUrl",
      "sigRepName",
      "sigRepDate",
      "sigRepDataUrl",
      "annexDatePlace",
      "sigAnnexClientDataUrl",
      "sigAnnexRepDataUrl",
    ];

    for (const field of required) {
      if (!body[field]) {
        return NextResponse.json(
          { ok: false, error: `Missing required field: ${field}` },
          { status: 400 }
        );
      }
    }

    if (!body.consentsAccepted) {
      return NextResponse.json(
        { ok: false, error: "All 7 Annexure I consents must be accepted." },
        { status: 400 }
      );
    }

    const sheetsResult = await syncToGoogleSheets(body);
    const saved = await insertAgreement(body, sheetsResult.synced, sheetsResult.error);

    return NextResponse.json({
      ok: true,
      id: saved.id,
      officeFileNo: saved.office_file_no,
      createdAt: saved.created_at,
      sheetsSynced: sheetsResult.synced,
      sheetsWarning: sheetsResult.error,
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Failed to save agreement" },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  const expectedPassword = process.env.ADMIN_PASSWORD;
  const provided = req.headers.get("x-admin-password") || "";
  if (expectedPassword && provided !== expectedPassword) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const rows = await listAgreements(200);
    return NextResponse.json({ ok: true, submissions: rows });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Database query failed" },
      { status: 500 }
    );
  }
}
