import React from "react";

export default function StatCard({ label, value, icon: Icon }) {
  return (
    <div className="p-5 bg-white rounded-xl shadow border flex items-center gap-4">
      <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
        <Icon className="w-6 h-6 text-blue-600" />
      </div>

      <div>
        <p className="text-sm text-slate-500">{label}</p>
        <p className="text-2xl font-bold text-slate-800">{value}</p>
      </div>
    </div>
  );
}
