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

    let savedId: string | null = null;
    let savedFileNo = body.officeFileNo;
    let savedAt = new Date().toISOString();
    let dbSaved = false;

    if (process.env.DATABASE_URL) {
      const saved = await insertAgreement(body, sheetsResult.synced, sheetsResult.error);
      savedId = saved.id;
      savedFileNo = saved.office_file_no;
      savedAt = saved.created_at;
      dbSaved = true;
    }

    if (!dbSaved && !sheetsResult.synced) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Neither DATABASE_URL nor Google Sheets sync is configured in Vercel Environment Variables yet.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      ok: true,
      id: savedId,
      officeFileNo: savedFileNo,
      createdAt: savedAt,
      dbSaved,
      sheetsSynced: sheetsResult.synced,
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
