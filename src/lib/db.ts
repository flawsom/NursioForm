import { Pool } from "pg";
import type { DeploymentSubmissionInput } from "./types";

let pool: Pool | null = null;
let initialized = false;

export function getPool(): Pool {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not configured in environment variables.");
  }
  if (!pool) {
    pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: process.env.DATABASE_URL.includes("localhost")
        ? false
        : { rejectUnauthorized: false },
    });
  }
  return pool;
}

export async function ensureSchema(): Promise<void> {
  if (initialized) return;
  const db = getPool();
  await db.query(`
    CREATE TABLE IF NOT EXISTS deployment_agreements (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      office_file_no TEXT NOT NULL,
      office_coordinator TEXT,
      authorized_signatory TEXT,
      patient_full_name TEXT NOT NULL,
      patient_dob_age TEXT NOT NULL,
      patient_gender TEXT NOT NULL,
      primary_diagnosis TEXT NOT NULL,
      secondary_conditions TEXT,
      service_address TEXT NOT NULL,
      city_pin_code TEXT NOT NULL,
      client_name TEXT NOT NULL,
      relationship_to_patient TEXT NOT NULL,
      primary_contact TEXT NOT NULL,
      whatsapp_no TEXT,
      email_address TEXT,
      alternate_contact TEXT,
      emergency_contact_name TEXT NOT NULL,
      emergency_relationship TEXT NOT NULL,
      emergency_contact_no TEXT NOT NULL,
      treating_doctor_hospital TEXT,
      care_provider_type TEXT NOT NULL,
      duty_type TEXT NOT NULL,
      start_date TEXT NOT NULL,
      expected_end_date TEXT,
      clinical_services JSONB NOT NULL DEFAULT '[]'::jsonb,
      adl_services JSONB NOT NULL DEFAULT '[]'::jsonb,
      monthly_charge NUMERIC(10, 2) NOT NULL,
      logistics_fee TEXT,
      security_deposit NUMERIC(10, 2) NOT NULL,
      mode_of_payment TEXT NOT NULL,
      sig_client_name TEXT NOT NULL,
      sig_client_date TEXT NOT NULL,
      sig_client_data_url TEXT NOT NULL,
      sig_rep_name TEXT NOT NULL,
      sig_rep_date TEXT NOT NULL,
      sig_rep_data_url TEXT NOT NULL,
      sig_witness_name TEXT,
      sig_witness_date TEXT,
      sig_witness_data_url TEXT,
      consents_accepted BOOLEAN NOT NULL DEFAULT TRUE,
      annex_date_place TEXT NOT NULL,
      sig_annex_client_data_url TEXT NOT NULL,
      sig_annex_rep_data_url TEXT NOT NULL,
      sheets_synced BOOLEAN NOT NULL DEFAULT FALSE,
      sheets_sync_error TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);
  initialized = true;
}

export async function insertAgreement(
  input: DeploymentSubmissionInput,
  sheetsSynced: boolean,
  sheetsSyncError: string | null
) {
  await ensureSchema();
  const db = getPool();
  const res = await db.query(
    `INSERT INTO deployment_agreements (
      office_file_no, office_coordinator, authorized_signatory,
      patient_full_name, patient_dob_age, patient_gender, primary_diagnosis, secondary_conditions, service_address, city_pin_code,
      client_name, relationship_to_patient, primary_contact, whatsapp_no, email_address, alternate_contact,
      emergency_contact_name, emergency_relationship, emergency_contact_no, treating_doctor_hospital,
      care_provider_type, duty_type, start_date, expected_end_date,
      clinical_services, adl_services,
      monthly_charge, logistics_fee, security_deposit, mode_of_payment,
      sig_client_name, sig_client_date, sig_client_data_url,
      sig_rep_name, sig_rep_date, sig_rep_data_url,
      sig_witness_name, sig_witness_date, sig_witness_data_url,
      consents_accepted, annex_date_place, sig_annex_client_data_url, sig_annex_rep_data_url,
      sheets_synced, sheets_sync_error
    ) VALUES (
      $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,
      $21,$22,$23,$24,$25::jsonb,$26::jsonb,$27,$28,$29,$30,$31,$32,$33,$34,$35,$36,$37,$38,$39,$40,$41,$42,$43,$44,$45
    ) RETURNING id, office_file_no, created_at`,
    [
      input.officeFileNo,
      input.officeCoordinator || null,
      input.authorizedSignatory || null,
      input.patientFullName,
      input.patientDobAge,
      input.patientGender,
      input.primaryDiagnosis,
      input.secondaryConditions || null,
      input.serviceAddress,
      input.cityPinCode,
      input.clientName,
      input.relationshipToPatient,
      input.primaryContact,
      input.whatsappNo || null,
      input.emailAddress || null,
      input.alternateContact || null,
      input.emergencyContactName,
      input.emergencyRelationship,
      input.emergencyContactNo,
      input.treatingDoctorHospital || null,
      input.careProviderType,
      input.dutyType,
      input.startDate,
      input.expectedEndDate || null,
      JSON.stringify(input.clinicalServices || []),
      JSON.stringify(input.adlServices || []),
      input.monthlyCharge,
      input.logisticsFee || "₹0",
      input.securityDeposit,
      input.modeOfPayment,
      input.sigClientName,
      input.sigClientDate,
      input.sigClientDataUrl,
      input.sigRepName,
      input.sigRepDate,
      input.sigRepDataUrl,
      input.sigWitnessName || null,
      input.sigWitnessDate || null,
      input.sigWitnessDataUrl || null,
      input.consentsAccepted,
      input.annexDatePlace,
      input.sigAnnexClientDataUrl,
      input.sigAnnexRepDataUrl,
      sheetsSynced,
      sheetsSyncError,
    ]
  );
  return res.rows[0];
}

export async function listAgreements(limit = 100) {
  await ensureSchema();
  const db = getPool();
  const res = await db.query(
    `SELECT
      id, office_file_no, office_coordinator, patient_full_name, patient_dob_age, patient_gender,
      primary_diagnosis, secondary_conditions, service_address, city_pin_code,
      client_name, relationship_to_patient, primary_contact, whatsapp_no, email_address,
      emergency_contact_name, emergency_relationship, emergency_contact_no, treating_doctor_hospital,
      care_provider_type, duty_type, start_date, expected_end_date,
      clinical_services, adl_services, monthly_charge, logistics_fee, security_deposit, mode_of_payment,
      sig_client_name, sig_client_date, sig_client_data_url,
      sig_rep_name, sig_rep_date, sig_rep_data_url,
      consents_accepted, annex_date_place, sheets_synced, sheets_sync_error, created_at
    FROM deployment_agreements
    ORDER BY created_at DESC
    LIMIT $1`,
    [limit]
  );
  return res.rows;
}
