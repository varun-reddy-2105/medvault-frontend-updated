import React from "react";

export default function DashboardLayout({
  title,
  subtitle,
  actions,
  children,
}) {
  return (
    <section className="p-4 sm:p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-800">
            {title}
          </h1>
          {subtitle && (
            <p className="text-gray-500 mt-1 text-base sm:text-lg">
              {subtitle}
            </p>
          )}
        </div>

        {actions && (
          <div className="mt-4 sm:mt-0">
            {actions}
          </div>
        )}
      </div>

      <div className="mt-6">{children}</div>
    </section>
  );
}
