import React from "react";

const STATUS_MAP = {
  PENDING: {
    label: "Pending",
    className: "bg-amber-50 text-amber-700 border-amber-200",
  },
  ACCEPTED: {
    label: "Accepted",
    className: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  REJECTED: {
    label: "Rejected",
    className: "bg-rose-50 text-rose-700 border-rose-200",
  },
  COMPLETED: {
    label: "Completed",
    className: "bg-sky-50 text-sky-700 border-sky-200",
  },
};

export default function StatusBadge({ status }) {
  const cfg = STATUS_MAP[status] || STATUS_MAP.PENDING;

  return (
    <span
      className={
        "inline-flex items-center rounded-full border px-3 py-[3px] text-xs font-medium " +
        cfg.className
      }
    >
      {cfg.label}
    </span>
  );
}
