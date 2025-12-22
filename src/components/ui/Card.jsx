import React from "react";

export default function Card({
  title,
  children,
  className = "",
}) {
  return (
    <section
      className={
        "bg-white rounded-2xl border border-slate-200 p-5 shadow-sm " +
        "hover:shadow-md transition " +
        className
      }
    >
      {title && (
        <h3 className="text-base font-semibold text-slate-800 mb-3">
          {title}
        </h3>
      )}
      {children}
    </section>
  );
}
