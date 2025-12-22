import React from "react";

export default function MetricCard({
  icon: Icon,
  label,
  value,
  onClick,
}) {
  return (
    <div
      role="group"
      aria-label={label}
      onClick={onClick}
      className={`bg-white rounded-2xl p-6 border border-slate-200
        flex items-center gap-5 transition-all
        ${
          onClick
            ? "cursor-pointer hover:shadow-lg"
            : "shadow-[0_4px_12px_rgba(0,0,0,0.06)]"
        }
      `}
    >
      <div className="p-4 rounded-xl bg-sky-50 border border-sky-100">
        <Icon className="h-8 w-8 text-sky-600" />
      </div>

      <div>
        <p className="text-slate-500 text-sm font-medium">
          {label}
        </p>
        <h2 className="text-3xl font-bold text-slate-900 tracking-tight">
          {value ?? "--"}
        </h2>
      </div>
    </div>
  );
}
