"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { SignaturePad, type SignaturePadHandle } from "@/components/SignaturePad";
import { ADL_SERVICES, CLINICAL_SERVICES, CONSENTS } from "@/lib/types";

function makeFileNo() {
  return `NRS-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
}

export default function DeploymentFormPage() {
  const today = new Date().toISOString().slice(0, 10);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: "ok" | "err"; msg: string } | null>(null);
  const [officeFileNo, setOfficeFileNo] = useState(makeFileNo);
  const [patientFullName, setPatientFullName] = useState("");
  const [clientName, setClientName] = useState("");
  const [relationshipToPatient, setRelationshipToPatient] = useState("");
  const [distanceKm, setDistanceKm] = useState("");
  const [logisticsFee, setLogisticsFee] = useState("₹0 (Within 30 km)");
  const [consents, setConsents] = useState<Record<number, boolean>>({});

  const sigClient = useRef<SignaturePadHandle>(null);
  const sigRep = useRef<SignaturePadHandle>(null);
  const sigWitness = useRef<SignaturePadHandle>(null);
  const sigAnnexClient = useRef<SignaturePadHandle>(null);
  const sigAnnexRep = useRef<SignaturePadHandle>(null);

  function handleDistanceChange(val: string) {
    setDistanceKm(val);
    const km = Number(val || 0);
    if (km <= 30) {
      setLogisticsFee("₹0 (Within 30 km)");
    } else {
      setLogisticsFee(`₹${((km - 30) * 30).toLocaleString("en-IN")} (${km - 30} km x ₹30/km)`);
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus(null);
    const fd = new FormData(e.currentTarget);

    const allConsented = CONSENTS.every((c) => consents[c.id]);
    if (!allConsented) {
      setStatus({ type: "err", msg: "Please tick all 7 Annexure I consent checkboxes." });
      return;
    }

    if (
      sigClient.current?.isEmpty() ||
      sigRep.current?.isEmpty() ||
      sigAnnexClient.current?.isEmpty() ||
      sigAnnexRep.current?.isEmpty()
    ) {
      setStatus({ type: "err", msg: "Please complete all required digital signatures in Section 8 and Annexure I." });
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        officeFileNo,
        officeCoordinator: String(fd.get("officeCoordinator") || ""),
        authorizedSignatory: String(fd.get("authorizedSignatory") || ""),
        patientFullName,
        patientDobAge: String(fd.get("patientDobAge") || ""),
        patientGender: String(fd.get("patientGender") || ""),
        primaryDiagnosis: String(fd.get("primaryDiagnosis") || ""),
        secondaryConditions: String(fd.get("secondaryConditions") || ""),
        serviceAddress: String(fd.get("serviceAddress") || ""),
        cityPinCode: String(fd.get("cityPinCode") || ""),
        clientName,
        relationshipToPatient,
        primaryContact: String(fd.get("primaryContact") || ""),
        whatsappNo: String(fd.get("whatsappNo") || ""),
        emailAddress: String(fd.get("emailAddress") || ""),
        alternateContact: String(fd.get("alternateContact") || ""),
        emergencyContactName: String(fd.get("emergencyContactName") || ""),
        emergencyRelationship: String(fd.get("emergencyRelationship") || ""),
        emergencyContactNo: String(fd.get("emergencyContactNo") || ""),
        treatingDoctorHospital: String(fd.get("treatingDoctorHospital") || ""),
        careProviderType: String(fd.get("careProviderType") || ""),
        dutyType: String(fd.get("dutyType") || ""),
        startDate: String(fd.get("startDate") || ""),
        expectedEndDate: String(fd.get("expectedEndDate") || ""),
        clinicalServices: fd.getAll("clinicalServices").map(String),
        adlServices: fd.getAll("adlServices").map(String),
        monthlyCharge: Number(fd.get("monthlyCharge") || 0),
        logisticsFee,
        securityDeposit: Number(fd.get("securityDeposit") || 0),
        modeOfPayment: String(fd.get("modeOfPayment") || ""),
        sigClientName: String(fd.get("sigClientName") || ""),
        sigClientDate: String(fd.get("sigClientDate") || ""),
        sigClientDataUrl: sigClient.current?.toDataURL() || "",
        sigRepName: String(fd.get("sigRepName") || ""),
        sigRepDate: String(fd.get("sigRepDate") || ""),
        sigRepDataUrl: sigRep.current?.toDataURL() || "",
        sigWitnessName: String(fd.get("sigWitnessName") || ""),
        sigWitnessDate: String(fd.get("sigWitnessDate") || ""),
        sigWitnessDataUrl: sigWitness.current?.toDataURL() || "",
        consentsAccepted: true,
        annexDatePlace: String(fd.get("annexDatePlace") || ""),
        sigAnnexClientDataUrl: sigAnnexClient.current?.toDataURL() || "",
        sigAnnexRepDataUrl: sigAnnexRep.current?.toDataURL() || "",
      };

      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Submission failed");
      }
      setStatus({
        type: "ok",
        msg: `Saved Agreement ${data.officeFileNo} to database.${
          data.sheetsSynced ? " Synced to Google Sheets." : " (Google Sheets sync pending env config.)"
        }`,
      });
      setOfficeFileNo(makeFileNo());
    } catch (err) {
      setStatus({
        type: "err",
        msg: err instanceof Error ? err.message : "Unable to submit agreement",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen">
      <header className="no-print sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-emerald-900/10 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <img src="/nursio-logo.png" alt="Nursio Innovations Logo" className="h-9 w-auto object-contain" />
            <div>
              <div className="text-sm font-bold text-emerald-900">Nursio Innovations Pvt. Ltd.</div>
              <div className="text-xs text-slate-500">Digital Home Care Deployment Portal</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/admin"
              className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 hover:bg-slate-50"
            >
              Admin Dashboard
            </Link>
            <button
              type="button"
              onClick={() => window.print()}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 text-white hover:bg-slate-800"
            >
              Print / PDF
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6">
        <div className="bg-white rounded-2xl border border-emerald-900/15 shadow-sm p-6 mb-5 print-card">
          <div className="flex flex-col sm:flex-row sm:justify-between gap-4 border-b-2 border-nursio pb-4">
            <div>
              <div className="flex items-center gap-3.5"><img src="/nursio-logo.png" alt="Nursio Innovations Logo" className="h-12 w-auto object-contain shrink-0" /><div><h1 className="text-xl sm:text-2xl font-extrabold text-nursio">
                Nursio Innovations Private Limited
              </h1>
              <p className="text-xs font-medium text-emerald-700">Nurturing Better Lives</p>
              <p className="text-xs text-slate-600 mt-0.5">
                Flat No. 305, 3rd Floor, Cube Residency, Plot No. 2244, Raghunathpur, Bhubaneswar, Odisha
              </p></div></div>
            </div>
            <div className="text-xs text-slate-600 sm:text-right space-y-0.5">
              <div className="font-semibold text-slate-800">Tel: 9437820107</div>
              <div>CIN: U87100OD2025PTC050488</div>
              <div>PAN: AAKCN7932M | TAN: BBNN03147E</div>
            </div>
          </div>
          <div className="mt-4 bg-nursio text-white text-center py-2.5 px-4 rounded-xl font-bold text-sm tracking-wide">
            HOME CARE DEPLOYMENT &amp; SERVICE AGREEMENT
          </div>
        </div>

        {status && (
          <div
            className={`no-print mb-5 p-4 rounded-xl text-sm font-medium border ${
              status.type === "ok"
                ? "bg-emerald-50 border-emerald-300 text-emerald-900"
                : "bg-rose-50 border-rose-300 text-rose-900"
            }`}
          >
            {status.msg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* SECTION 1 */}
          <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden print-card">
            <div className="bg-nursio text-white px-5 py-3 font-bold text-sm">SECTION 1: PATIENT INFORMATION</div>
            <div className="p-5 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold mb-1">Patient Full Name *</label>
                  <input
                    required
                    value={patientFullName}
                    onChange={(e) => setPatientFullName(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Date of Birth / Age *</label>
                  <input name="patientDobAge" required className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Gender *</label>
                  <select name="patientGender" required className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white">
                    <option value="">Select gender</option>
                    <option>Female</option>
                    <option>Male</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold mb-1">Primary Diagnosis / Condition *</label>
                  <input name="primaryDiagnosis" required className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold mb-1">Secondary Conditions / Allergies</label>
                  <input name="secondaryConditions" className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold mb-1">Service Address (Full) *</label>
                  <textarea name="serviceAddress" required rows={2} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold mb-1">City / Pin Code *</label>
                  <input name="cityPinCode" required className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2 text-sm font-bold text-emerald-900">Authorized Client / Guardian</div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Client / Guardian Name *</label>
                  <input
                    required
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Relationship to Patient *</label>
                  <input
                    required
                    value={relationshipToPatient}
                    onChange={(e) => setRelationshipToPatient(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Primary Contact No. *</label>
                  <input name="primaryContact" required type="tel" className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">WhatsApp No.</label>
                  <input name="whatsappNo" type="tel" className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Email Address</label>
                  <input name="emailAddress" type="email" className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Alternate Contact No.</label>
                  <input name="alternateContact" type="tel" className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2 text-sm font-bold text-emerald-900">Emergency Contact (other than above)</div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Emergency Contact Name *</label>
                  <input name="emergencyContactName" required className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Relationship *</label>
                  <input name="emergencyRelationship" required className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Contact No. *</label>
                  <input name="emergencyContactNo" required type="tel" className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Treating Doctor / Hospital</label>
                  <input name="treatingDoctorHospital" className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 2 */}
          <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden print-card">
            <div className="bg-nursio text-white px-5 py-3 font-bold text-sm">SECTION 2: CARE PLAN SELECTION</div>
            <div className="p-5 space-y-4">
              <div>
                <div className="text-xs font-bold text-emerald-900 mb-2">Care Provider Type (tick one) *</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                  {[
                    "Registered Nurse (GNM)",
                    "Registered Nurse (BSc / PB BSc)",
                    "Trained Bedside Attendant",
                    "Male Attendant",
                  ].map((opt) => (
                    <label key={opt} className="flex items-center gap-2 p-3 rounded-xl border border-slate-200 cursor-pointer text-xs font-medium">
                      <input type="radio" name="careProviderType" value={opt} required className="accent-emerald-700" />
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-xs font-bold text-emerald-900 mb-2">Duty Type (tick one) *</div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {[
                    { label: "12-Hour Day Shift (6 AM - 6 PM)", enabled: false },
                    { label: "12-Hour Night Shift (6 PM - 6 AM)", enabled: false },
                    { label: "24-Hour Live-in Duty", enabled: true },
                  ].map((opt) => (
                    <label
                      key={opt.label}
                      className={`flex items-center gap-2 p-3 rounded-xl border border-slate-200 text-xs font-medium ${
                        opt.enabled
                          ? "cursor-pointer hover:bg-nursio-tint/60"
                          : "opacity-50 cursor-not-allowed select-none pointer-events-none bg-slate-50"
                      }`}
                    >
                      <input
                        type="radio"
                        name="dutyType"
                        value={opt.label}
                        required={opt.enabled}
                        disabled={!opt.enabled}
                        tabIndex={opt.enabled ? 0 : -1}
                        className="accent-emerald-700"
                      />
                      <span>{opt.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1">Start Date *</label>
                  <input name="startDate" required type="date" defaultValue={today} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Expected End Date</label>
                  <input name="expectedEndDate" type="date" className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
                </div>
              </div>
              <p className="text-xs italic text-slate-500">* Service auto-renews unless terminated as per policy.</p>
            </div>
          </section>

          {/* SECTION 3 */}
          <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden print-card">
            <div className="bg-nursio text-white px-5 py-3 font-bold text-sm">SECTION 3: SERVICES INCLUDED (TICK APPLICABLE)</div>
            <div className="p-5 space-y-4">
              <div>
                <div className="text-xs font-bold text-emerald-900 mb-2">Clinical &amp; Nursing Care (only as per doctor&apos;s prescription)</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {CLINICAL_SERVICES.map((s) => (
                    <label key={s} className="flex items-start gap-2 p-2.5 rounded-xl border border-slate-200 text-xs cursor-pointer">
                      <input type="checkbox" name="clinicalServices" value={s} className="mt-0.5 accent-emerald-700" />
                      <span>{s}</span>
                    </label>
                  ))}
                </div>
                <p className="text-xs italic text-slate-500 mt-1.5">* Care Providers do not diagnose, prescribe, or alter treatment plans.</p>
              </div>
              <div className="pt-3 border-t border-slate-100">
                <div className="text-xs font-bold text-emerald-900 mb-2">Daily Living &amp; Attendant Support</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {ADL_SERVICES.map((s) => (
                    <label key={s} className="flex items-start gap-2 p-2.5 rounded-xl border border-slate-200 text-xs cursor-pointer">
                      <input type="checkbox" name="adlServices" value={s} className="mt-0.5 accent-emerald-700" />
                      <span>{s}</span>
                    </label>
                  ))}
                </div>
                <p className="text-xs italic text-slate-500 mt-1.5">* Not included: General household chores, cooking for family, childcare, or full-house cleaning.</p>
              </div>
            </div>
          </section>

          {/* SECTION 4 */}
          <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden print-card">
            <div className="bg-nursio text-white px-5 py-3 font-bold text-sm">SECTION 4: FINANCIAL TERMS</div>
            <div className="p-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1">Agreed Monthly Service Charge (₹) *</label>
                  <input name="monthlyCharge" required type="number" min={0} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Logistics Fee (₹30/km one-way if &gt; 30 km)</label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      min={0}
                      placeholder="km"
                      value={distanceKm}
                      onChange={(e) => handleDistanceChange(e.target.value)}
                      className="w-24 rounded-lg border border-slate-300 px-2.5 py-2 text-sm"
                    />
                    <input
                      value={logisticsFee}
                      onChange={(e) => setLogisticsFee(e.target.value)}
                      className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Security Deposit (₹, Refundable) *</label>
                  <input name="securityDeposit" required type="number" min={0} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Mode of Payment *</label>
                  <select name="modeOfPayment" required className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white">
                    <option value="">Select payment mode</option>
                    <option>UPI</option>
                    <option>Bank Transfer (NEFT / IMPS / RTGS)</option>
                    <option>Cheque</option>
                    <option>Cash</option>
                  </select>
                </div>
              </div>
              <div className="text-xs italic text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-1">
                <p>* Security Deposit is refundable on clean service closure, subject to deduction for dues or damages.</p>
                <p>* All services are non-refundable once commenced. Dues for the active billing cycle remain payable on early exit.</p>
              </div>
            </div>
          </section>

          {/* SECTION 5 */}
          <section className="bg-white rounded-2xl border border-nursio-border shadow-sm overflow-hidden print-card">
            <div className="bg-nursio text-white px-5 py-3 font-bold text-sm">SECTION 5: DUTY, REST &amp; LEAVE POLICY</div>
            <div className="p-5 space-y-4 text-xs text-slate-700">
              <div className="grid grid-cols-1 sm:grid-cols-2 border border-nursio-border">
                <div className="p-3 sm:border-r border-b sm:border-b-0 border-nursio-border bg-nursio-tint/60">
                  <div className="font-bold text-nursio mb-1">12-Hour Shift</div>
                  One attendant per shift. Breaks as per patient condition. No overnight stay required.
                </div>
                <div className="p-3 bg-nursio-tint/60">
                  <div className="font-bold text-nursio mb-1">24-Hour Live-in Duty</div>
                  Minimum 8 hours continuous sleep + 12 hrs total rest per day. Client to provide meals, water &amp; clean washroom.
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse border border-nursio-border">
                  <thead>
                    <tr className="bg-nursio text-white">
                      <th className="p-2.5 border border-nursio-border">Scenario</th>
                      <th className="p-2.5 border border-nursio-border">Cost Borne By</th>
                      <th className="p-2.5 border border-nursio-border">Turnaround</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td className="p-2 border border-nursio-border">First replacement in a month</td><td className="p-2 border border-nursio-border">Client</td><td className="p-2 border border-nursio-border">As scheduled</td></tr>
                    <tr className="bg-slate-50"><td className="p-2 border border-nursio-border">Second or more (same month)</td><td className="p-2 border border-nursio-border">Nursio Innovations</td><td className="p-2 border border-nursio-border">Within 24 hours</td></tr>
                    <tr><td className="p-2 border border-nursio-border">Emergency / health leave</td><td className="p-2 border border-nursio-border">Nursio Innovations</td><td className="p-2 border border-nursio-border">Within 24 hours</td></tr>
                    <tr className="bg-slate-50"><td className="p-2 border border-nursio-border">No leave taken</td><td className="p-2 border border-nursio-border">N/A (no charge)</td><td className="p-2 border border-nursio-border">-</td></tr>
                    <tr className="bg-[#FFF0F5]"><td className="p-2 border border-nursio-border font-bold text-[#9D174D]">&hearts; Female Care Provider: Period / Extreme Discomfort</td><td className="p-2 border border-nursio-border">Client (light assistance) + Nursio support</td><td className="p-2 border border-nursio-border">Same day (no gap in care)</td></tr>
                    <tr className="bg-[#FFF0F5]"><td className="p-2 border border-nursio-border font-bold text-[#9D174D]">&hearts; Female Care Provider: Monthly Wellness Rest (after 1 month continuous service)</td><td className="p-2 border border-nursio-border">Nursio Innovations (paid, no deduction)</td><td className="p-2 border border-nursio-border">Half-day scheduled rest (mutually agreed)</td></tr>
                  </tbody>
                </table>
              </div>
              <div className="space-y-1.5 text-[11px] italic text-[#9D174D]">
                <p><strong>&hearts; Period Awareness Policy:</strong> During period days or extreme physical discomfort, the client is kindly requested to assist with physically strenuous patient-duty tasks. The Care Provider remains responsible for all core care duties; however, heavy lifting or strenuous tasks may be shared with a willing family member. Nursio will provide additional coordination support as needed, ensuring zero gap in patient care.</p>
                <p><strong>&hearts; Monthly Wellness Rest:</strong> After every completed month of continuous service, a female Care Provider is entitled to one paid half-day rest for recovery and personal wellness, scheduled at a mutually convenient time, with no salary deduction and no additional charge to the client.</p>
              </div>
            </div>
          </section>

          {/* SECTION 6 */}
          <section className="bg-white rounded-2xl border border-nursio-border shadow-sm overflow-hidden print-card">
            <div className="bg-nursio text-white px-5 py-3 font-bold text-sm">SECTION 6: RESPONSIBILITIES</div>
            <div className="p-5 text-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse border border-nursio-border">
                  <thead>
                    <tr className="bg-nursio text-white text-center">
                      <th className="p-2.5 border border-nursio-border">NURSIO INNOVATIONS</th>
                      <th className="p-2.5 border border-nursio-border">CARE PROVIDER</th>
                      <th className="p-2.5 border border-nursio-border">CLIENT / FAMILY</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="bg-nursio-tint/50"><td className="p-2 border border-nursio-border">&#10003; Background &amp; credential verification</td><td className="p-2 border border-nursio-border">&#10003; Perform duties ethically &amp; professionally</td><td className="p-2 border border-nursio-border">&#10003; Provide safe, respectful environment</td></tr>
                    <tr><td className="p-2 border border-nursio-border">&#10003; 24/7 coordination &amp; escalation support</td><td className="p-2 border border-nursio-border">&#10003; Maintain patient dignity &amp; hygiene</td><td className="p-2 border border-nursio-border">&#10003; Share complete &amp; accurate medical info</td></tr>
                    <tr className="bg-nursio-tint/50"><td className="p-2 border border-nursio-border">&#10003; Replacement for misconduct or illness</td><td className="p-2 border border-nursio-border">&#10003; Follow only doctor-approved instructions</td><td className="p-2 border border-nursio-border">&#10003; Ensure timely payments</td></tr>
                    <tr><td className="p-2 border border-nursio-border">&#10003; PF / ESI / insurance for all staff</td><td className="p-2 border border-nursio-border">&#10003; Submit daily geo-tagged duty check-ins</td><td className="p-2 border border-nursio-border">&#10003; No tips, gifts, or private instructions</td></tr>
                    <tr className="bg-nursio-tint/50"><td className="p-2 border border-nursio-border">&#10003; Regular quality &amp; feedback checks</td><td className="p-2 border border-nursio-border">&#10003; Report emergencies immediately</td><td className="p-2 border border-nursio-border">&#10003; Zero tolerance for abuse or harassment</td></tr>
                  </tbody>
                </table>
              </div>
              <p className="text-[11px] italic text-slate-600 mt-2">* Verbal, physical, or sexual harassment of Care Providers will result in immediate termination and legal action.</p>
            </div>
          </section>

          {/* SECTION 7 */}
          <section className="bg-white rounded-2xl border border-nursio-border shadow-sm overflow-hidden print-card">
            <div className="bg-nursio text-white px-5 py-3 font-bold text-sm">SECTION 7: LIABILITY &amp; TERMINATION</div>
            <div className="p-5 space-y-4 text-xs">
              <div className="font-bold text-nursio">The Client acknowledges:</div>
              <table className="w-full border-collapse border border-nursio-border">
                <tbody>
                  <tr><td className="bg-nursio text-white font-bold text-center w-9 p-2 border border-nursio-border">1</td><td className="p-2.5 bg-nursio-tint/50 border border-nursio-border">Nursio is a care service provider, not a hospital. No medical outcomes are guaranteed.</td></tr>
                  <tr><td className="bg-nursio text-white font-bold text-center w-9 p-2 border border-nursio-border">2</td><td className="p-2.5 border border-nursio-border">The Company is not liable for deterioration, natural death, or adverse treatment outcomes.</td></tr>
                  <tr><td className="bg-nursio text-white font-bold text-center w-9 p-2 border border-nursio-border">3</td><td className="p-2.5 bg-nursio-tint/50 border border-nursio-border">Emergency response is supportive only; final responsibility rests with hospitals and doctors.</td></tr>
                  <tr><td className="bg-nursio text-white font-bold text-center w-9 p-2 border border-nursio-border">4</td><td className="p-2.5 border border-nursio-border">Nursio is not liable for loss or damage to valuables or personal items.</td></tr>
                  <tr><td className="bg-nursio text-white font-bold text-center w-9 p-2 border border-nursio-border">5</td><td className="p-2.5 bg-nursio-tint/50 border border-nursio-border">Disputes shall be subject to the jurisdiction of Courts at the Company&apos;s registered office (Bhadrak, Odisha).</td></tr>
                </tbody>
              </table>
              <div className="grid grid-cols-1 sm:grid-cols-2 border border-nursio-border">
                <div className="p-3.5 bg-[#EAF4EC] sm:border-r border-b sm:border-b-0 border-nursio-border">
                  <div className="font-bold text-nursio mb-1">Standard (7 days&apos; written notice)</div>
                  Either party may terminate with 7 days&apos; notice. Current billing cycle dues remain payable.
                </div>
                <div className="p-3.5 bg-[#FFF3F3]">
                  <div className="font-bold text-[#B91C1C] mb-1">Immediate (no notice required)</div>
                  Abuse, harassment, non-payment, safety violations, fraud, or breach of legal obligations.
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 8 */}
          <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden print-card">
            <div className="bg-nursio text-white px-5 py-3 font-bold text-sm">SECTION 8: AUTHORIZATION &amp; SIGNATURES</div>
            <div className="p-5 space-y-4">
              <p className="text-xs font-medium text-slate-700">
                I / We confirm that all terms of this Agreement and the Consent Annexure have been read, explained, understood, and are accepted voluntarily.
              </p>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div className="border border-slate-200 rounded-xl p-3.5 bg-slate-50/50 space-y-2">
                  <SignaturePad ref={sigClient} label="Client / Guardian" required />
                  <input name="sigClientName" required defaultValue={clientName} placeholder="Full Name" className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs bg-white" />
                  <input name="sigClientDate" required type="date" defaultValue={today} className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs bg-white" />
                </div>
                <div className="border border-slate-200 rounded-xl p-3.5 bg-slate-50/50 space-y-2">
                  <SignaturePad ref={sigRep} label="Nursio Representative" required />
                  <input name="sigRepName" required placeholder="Representative Name" className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs bg-white" />
                  <input name="sigRepDate" required type="date" defaultValue={today} className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs bg-white" />
                </div>
                <div className="border border-slate-200 rounded-xl p-3.5 bg-slate-50/50 space-y-2">
                  <SignaturePad ref={sigWitness} label="Witness (Optional)" />
                  <input name="sigWitnessName" placeholder="Witness Name" className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs bg-white" />
                  <input name="sigWitnessDate" type="date" className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs bg-white" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <input
                  value={officeFileNo}
                  onChange={(e) => setOfficeFileNo(e.target.value)}
                  placeholder="File No."
                  className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-mono"
                />
                <input name="officeCoordinator" placeholder="Coordinator (Office Use)" className="rounded-lg border border-slate-300 px-3 py-2 text-xs" />
                <input name="authorizedSignatory" placeholder="Authorized Signatory (Office Use)" className="rounded-lg border border-slate-300 px-3 py-2 text-xs" />
              </div>
            </div>
          </section>

          {/* ANNEXURE I */}
          <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden print-card page-break">
            <div className="bg-nursio text-white px-5 py-4 text-center">
              <div className="font-extrabold text-sm">ANNEXURE I: PATIENT &amp; CLIENT CONSENT FORM</div>
              <div className="text-xs text-emerald-100">Integral and Binding Part of the Home Care Deployment &amp; Service Agreement</div>
            </div>
            <div className="p-5 space-y-4">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <p className="text-xs text-slate-700">I, the undersigned Patient / Authorized Guardian, provide my free, informed, and explicit consent by ticking each box below.</p>
                <button
                  type="button"
                  onClick={() => {
                    const next: Record<number, boolean> = {};
                    CONSENTS.forEach((c) => { next[c.id] = true; });
                    setConsents(next);
                  }}
                  className="no-print px-3 py-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-semibold"
                >
                  Tick All 7 Consents
                </button>
              </div>
              <div className="space-y-2.5">
                {CONSENTS.map((c) => (
                  <label key={c.id} className="flex items-start gap-3 p-3 rounded-xl border border-emerald-200 bg-emerald-50/40 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={Boolean(consents[c.id])}
                      onChange={(e) => setConsents((prev) => ({ ...prev, [c.id]: e.target.checked }))}
                      className="mt-1 accent-emerald-700 w-4 h-4 shrink-0"
                    />
                    <div className="text-xs">
                      <div className="font-bold text-emerald-900">{c.id}. {c.title}</div>
                      <p className="text-slate-700 mt-0.5">{c.body}</p>
                    </div>
                  </label>
                ))}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <input readOnly value={patientFullName} placeholder="Patient Name (auto)" className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs" />
                <input readOnly value={clientName} placeholder="Client Name (auto)" className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs" />
                <input readOnly value={relationshipToPatient} placeholder="Relationship (auto)" className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs" />
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="border border-slate-200 rounded-xl p-3.5 bg-slate-50/50 space-y-2">
                  <SignaturePad
                    ref={sigAnnexClient}
                    label="Client / Guardian Consent Signature"
                    required
                    onCopyFrom={() => {
                      const url = sigClient.current?.toDataURL();
                      if (url) sigAnnexClient.current?.fromDataURL(url);
                    }}
                  />
                  <input name="annexDatePlace" required placeholder="Date & Place (e.g., 09/12/2026, Bhubaneswar)" className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs bg-white" />
                </div>
                <div className="border border-slate-200 rounded-xl p-3.5 bg-emerald-50/40 space-y-2">
                  <SignaturePad
                    ref={sigAnnexRep}
                    label="Nursio Representative Declaration Signature"
                    required
                    onCopyFrom={() => {
                      const url = sigRep.current?.toDataURL();
                      if (url) sigAnnexRep.current?.fromDataURL(url);
                    }}
                  />
                  <p className="text-[11px] text-slate-600">This consent was explained to and signed voluntarily by the Client/Guardian in the presence of the undersigned.</p>
                </div>
              </div>
            </div>
          </section>

          <div className="no-print flex justify-end">
            <button
              type="submit"
              disabled={submitting}
              className="px-7 py-3 rounded-xl bg-nursio text-white font-bold text-sm shadow hover:bg-nursio-dark disabled:opacity-50"
            >
              {submitting ? "Saving to Database & Google Sheets..." : "Submit Agreement & Sync"}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
