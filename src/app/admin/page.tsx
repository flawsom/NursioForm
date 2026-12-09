"use client";

import React, { useState } from "react";
import Link from "next/link";

interface Row {
  id: string;
  office_file_no: string;
  patient_full_name: string;
  primary_diagnosis: string;
  client_name: string;
  primary_contact: string;
  care_provider_type: string;
  duty_type: string;
  monthly_charge: string;
  sheets_synced: boolean;
  created_at: string;
}

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [rows, setRows] = useState<Row[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState("");

  async function loadData(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const res = await fetch("/api/submissions", {
      headers: { "x-admin-password": password },
    });
    const data = await res.json();
    if (!res.ok || !data.ok) {
      setError(data.error || "Access denied");
      return;
    }
    setRows(data.submissions || []);
    setLoaded(true);
  }

  return (
    <div className="min-h-screen p-6 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-extrabold text-emerald-900">Nursio Agreements: Admin Dashboard</h1>
          <p className="text-xs text-slate-500">PostgreSQL submissions &amp; Google Sheets sync status</p>
        </div>
        <Link href="/" className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-nursio text-white">
          Back to Form
        </Link>
      </div>

      {!loaded ? (
        <form onSubmit={loadData} className="max-w-sm bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
          <div className="text-sm font-bold text-slate-900">Enter Admin Password</div>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="ADMIN_PASSWORD"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          {error && <div className="text-xs text-rose-600">{error}</div>}
          <button type="submit" className="w-full py-2 rounded-lg bg-nursio text-white font-semibold text-sm">
            Unlock Submissions
          </button>
        </form>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-emerald-50 text-emerald-900 border-b border-emerald-200">
              <tr>
                <th className="p-3">File No.</th>
                <th className="p-3">Patient</th>
                <th className="p-3">Client / Phone</th>
                <th className="p-3">Care Plan</th>
                <th className="p-3">Monthly Fee</th>
                <th className="p-3">Google Sheets</th>
                <th className="p-3">Submitted</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {rows.map((r) => (
                <tr key={r.id}>
                  <td className="p-3 font-mono font-bold text-emerald-800">{r.office_file_no}</td>
                  <td className="p-3 font-semibold">{r.patient_full_name}<div className="font-normal text-slate-500">{r.primary_diagnosis}</div></td>
                  <td className="p-3">{r.client_name}<div className="text-slate-500">{r.primary_contact}</div></td>
                  <td className="p-3">{r.care_provider_type}<div className="text-slate-500">{r.duty_type}</div></td>
                  <td className="p-3 font-semibold">₹{Number(r.monthly_charge).toLocaleString("en-IN")}</td>
                  <td className="p-3">
                    <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${r.sheets_synced ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}`}>
                      {r.sheets_synced ? "Synced" : "Pending"}
                    </span>
                  </td>
                  <td className="p-3 text-slate-500">{new Date(r.created_at).toLocaleString("en-IN")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
