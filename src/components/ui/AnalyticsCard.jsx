import React from "react";

export default function AnalyticsCard({
  title,
  children,
  actions,
  loading = false,
}) {
  return (
    <section className="bg-white rounded-2xl shadow-md border border-slate-200 p-6">
      <header className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-slate-800">
          {title}
        </h2>
        {actions && <div>{actions}</div>}
      </header>

      {loading ? (
        <div className="text-slate-400 text-sm">Loading data...</div>
      ) : (
        children
      )}
    </section>
  );
}
