import React from "react";

export const StatusBadge = ({ status }) => {
  let colorClasses = "";

  switch (status?.toLowerCase()) {
    case "pending":
      colorClasses = "bg-yellow-50 text-yellow-700 border border-yellow-200";
      break;

    case "approved":
    case "accepted":   // ✅ IMPORTANT FIX
      colorClasses = "bg-blue-50 text-blue-700 border border-blue-200";
      break;

    case "completed":
      colorClasses = "bg-green-50 text-green-700 border border-green-200";
      break;

    case "cancelled":
    case "canceled":
    case "rejected":
      colorClasses = "bg-red-50 text-red-700 border border-red-200";
      break;

    default:
      colorClasses = "bg-gray-100 text-gray-700 border border-gray-300";
      break;
  }

  return (
    <span
      className={`text-[11px] font-medium px-2 py-[3px] rounded-full inline-flex items-center gap-1 ${colorClasses}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {status || "Unknown"}
    </span>
  );
};
