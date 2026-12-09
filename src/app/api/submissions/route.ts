import { NextRequest, NextResponse } from "next/server";
import { insertAgreement, listAgreements } from "@/lib/db";
import { syncToGoogleSheets } from "@/lib/googleSheets";
import { validateAndSanitizeSubmission, verifyAdminPassword } from "@/lib/security";

const NO_STORE = { "Cache-Control": "no-store, max-age=0" };

export async function POST(req: NextRequest) {
  try {
    const raw = await req.json();
    const check = validateAndSanitizeSubmission(raw);
    if (!check.ok) {
      return NextResponse.json({ ok: false, error: check.error }, { status: 400, headers: NO_STORE });
    }
    const body = check.data;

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
      console.error("Submission failed: neither DATABASE_URL nor Google Sheets sync succeeded.", sheetsResult.error);
      return NextResponse.json(
        { ok: false, error: "Server storage is not configured yet. Please contact the administrator." },
        { status: 500, headers: NO_STORE }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        id: savedId,
        officeFileNo: savedFileNo,
        createdAt: savedAt,
        dbSaved,
        sheetsSynced: sheetsResult.synced,
      },
      { headers: NO_STORE }
    );
  } catch (err) {
    console.error("POST /api/submissions error:", err);
    return NextResponse.json(
      { ok: false, error: "Unable to process submission. Please try again." },
      { status: 500, headers: NO_STORE }
    );
  }
}

export async function GET(req: NextRequest) {
  const auth = verifyAdminPassword(req.headers.get("x-admin-password"));
  if (!auth.ok) {
    return NextResponse.json({ ok: false, error: auth.error }, { status: auth.status, headers: NO_STORE });
  }

  try {
    const rows = await listAgreements(200);
    return NextResponse.json({ ok: true, submissions: rows }, { headers: NO_STORE });
  } catch (err) {
    console.error("GET /api/submissions error:", err);
    return NextResponse.json(
      { ok: false, error: "Unable to load submissions." },
      { status: 500, headers: NO_STORE }
    );
  }
}
