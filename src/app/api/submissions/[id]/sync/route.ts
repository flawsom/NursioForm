import { NextRequest, NextResponse } from "next/server";
import { getPool, ensureSchema } from "@/lib/db";
import { syncToGoogleSheets } from "@/lib/googleSheets";
import { isValidUuid, verifyAdminPassword } from "@/lib/security";

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = verifyAdminPassword(req.headers.get("x-admin-password"));
  if (!auth.ok) {
    return NextResponse.json({ ok: false, error: auth.error }, { status: auth.status });
  }

  try {
    const { id } = await context.params;
    if (!isValidUuid(id)) {
      return NextResponse.json({ ok: false, error: "Invalid agreement ID" }, { status: 400 });
    }
    await ensureSchema();
    const db = getPool();
    const res = await db.query("SELECT * FROM deployment_agreements WHERE id = $1", [id]);
    if (!res.rows.length) {
      return NextResponse.json({ ok: false, error: "Agreement not found" }, { status: 404 });
    }
    const r = res.rows[0];
    const result = await syncToGoogleSheets({
      officeFileNo: r.office_file_no,
      officeCoordinator: r.office_coordinator || "",
      authorizedSignatory: r.authorized_signatory || "",
      patientFullName: r.patient_full_name,
      patientDobAge: r.patient_dob_age,
      patientGender: r.patient_gender,
      primaryDiagnosis: r.primary_diagnosis,
      secondaryConditions: r.secondary_conditions || "",
      serviceAddress: r.service_address,
      cityPinCode: r.city_pin_code,
      clientName: r.client_name,
      relationshipToPatient: r.relationship_to_patient,
      primaryContact: r.primary_contact,
      whatsappNo: r.whatsapp_no || "",
      emailAddress: r.email_address || "",
      alternateContact: r.alternate_contact || "",
      emergencyContactName: r.emergency_contact_name,
      emergencyRelationship: r.emergency_relationship,
      emergencyContactNo: r.emergency_contact_no,
      treatingDoctorHospital: r.treating_doctor_hospital || "",
      careProviderType: r.care_provider_type,
      dutyType: r.duty_type,
      startDate: r.start_date,
      expectedEndDate: r.expected_end_date || "",
      clinicalServices: r.clinical_services || [],
      adlServices: r.adl_services || [],
      monthlyCharge: Number(r.monthly_charge),
      logisticsFee: r.logistics_fee || "₹0",
      securityDeposit: Number(r.security_deposit),
      modeOfPayment: r.mode_of_payment,
      sigClientName: r.sig_client_name,
      sigClientDate: r.sig_client_date,
      sigClientDataUrl: r.sig_client_data_url,
      sigRepName: r.sig_rep_name,
      sigRepDate: r.sig_rep_date,
      sigRepDataUrl: r.sig_rep_data_url,
      sigWitnessName: r.sig_witness_name || "",
      sigWitnessDate: r.sig_witness_date || "",
      sigWitnessDataUrl: r.sig_witness_data_url || "",
      consentsAccepted: Boolean(r.consents_accepted),
      annexDatePlace: r.annex_date_place,
      sigAnnexClientDataUrl: r.sig_annex_client_data_url,
      sigAnnexRepDataUrl: r.sig_annex_rep_data_url,
    });

    await db.query(
      "UPDATE deployment_agreements SET sheets_synced = $1, sheets_sync_error = $2 WHERE id = $3",
      [result.synced, result.error, id]
    );

    return NextResponse.json({ ok: result.synced, error: result.error });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: "Sync failed" },
      { status: 500 }
    );
  }
}
