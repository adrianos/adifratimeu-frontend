"use client";

import { getCurrentUser } from "@/lib/auth";

export default function DashboardPage() {
  const user = getCurrentUser();

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900 mb-1">Dashboard</h1>
      <p className="text-slate-500 text-sm mb-8">Welcome back, {user?.fullName ?? "—"}</p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {["Metric 1", "Metric 2", "Metric 3"].map((label) => (
          <div
            key={label}
            className="bg-white rounded-xl border border-slate-200 p-6"
          >
            <p className="text-sm text-slate-500 mb-1">{label}</p>
            <p className="text-3xl font-bold text-slate-900">—</p>
          </div>
        ))}
      </div>
    </div>
  );
}
