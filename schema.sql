-- Run once in Neon / Supabase / Vercel Postgres (also auto-bootstrapped by src/lib/db.ts)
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

CREATE INDEX IF NOT EXISTS idx_deployment_agreements_created_at
  ON deployment_agreements (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_deployment_agreements_file_no
  ON deployment_agreements (office_file_no);
