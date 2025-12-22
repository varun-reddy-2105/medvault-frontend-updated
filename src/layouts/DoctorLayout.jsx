import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import DoctorSidebar from "../components/sidebars/DoctorSidebar";
import { Menu } from "lucide-react";

export default function DoctorLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex w-full h-screen bg-[#F5F7FB] overflow-hidden">

      {/* Sidebar */}
      <aside
        className={`
          fixed md:static z-40 h-full w-72 bg-white border-r shadow-md
          transition-transform duration-300
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
        `}
      >
        <DoctorSidebar />
      </aside>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Content */}
      <div className="flex-1 flex flex-col overflow-hidden">

        {/* Topbar */}
        <header className="h-14 bg-white border-b shadow-sm flex items-center px-4">
          <button
            className="md:hidden mr-3"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu />
          </button>

          <h1 className="text-lg font-semibold text-slate-800">
            Doctor Dashboard
          </h1>
        </header>

        {/* Main */}
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>

      </div>
    </div>
  );
}
