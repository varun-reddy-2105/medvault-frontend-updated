import React, { useState, useEffect } from "react";
import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  Home,
  Users,
  Stethoscope,
  Calendar,
  FileText,
  LogOut,
  Bell,
  Menu,
} from "lucide-react";

export default function PatientLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // 🔒 Role safety
  if (!user || user.role !== "PATIENT") return null;

  // 🔐 Lock body scroll when sidebar open (mobile)
  useEffect(() => {
    document.body.style.overflow = sidebarOpen ? "hidden" : "auto";
    return () => (document.body.style.overflow = "auto");
  }, [sidebarOpen]);

  const menu = [
    { icon: <Home size={20} />, label: "Dashboard", to: "/patient" },
    { icon: <Users size={20} />, label: "All Doctors", to: "/patient/doctors" },
    { icon: <Stethoscope size={20} />, label: "Consult Online", to: "/patient/consult" },
    { icon: <Calendar size={20} />, label: "My Appointments", to: "/patient/appointments" },
    { icon: <FileText size={20} />, label: "Medical Records", to: "/patient/records" },
  ];

  return (
    <div className="flex w-full h-screen bg-[#F5F7FC] overflow-hidden">

      {/* SIDEBAR */}
      <aside
        className={`
          fixed md:static z-40 h-full w-72 bg-white shadow-xl
          transition-transform duration-300
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
          flex flex-col px-6 py-8 overflow-y-auto
        `}
      >
        {/* Profile */}
        <div className="flex flex-col items-center text-center">
          <div className="w-28 h-28 rounded-full border-4 border-blue-400 shadow-md
                          flex items-center justify-center text-3xl font-bold text-blue-600 bg-blue-50">
            {user.userId?.toString().slice(-2)}
          </div>

          <h2 className="mt-4 text-xl font-semibold">
            Patient #{user.userId}
          </h2>

          <p className="text-gray-500 text-sm">Patient</p>

          <span className="mt-2 text-green-600 bg-green-100 px-3 py-1 rounded-full text-sm">
            ● Online
          </span>
        </div>

        {/* MENU */}
        <nav className="mt-10 flex flex-col gap-2">
          {menu.map((m, i) => (
            <NavLink
              key={i}
              to={m.to}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${
                  isActive
                    ? "bg-blue-600 text-white shadow-md"
                    : "text-gray-700 hover:bg-blue-50"
                }`
              }
            >
              {m.icon} {m.label}
            </NavLink>
          ))}
        </nav>

        {/* LOGOUT */}
        <button
          onClick={() => {
            logout();
            navigate("/auth");
          }}
          className="mt-auto bg-red-500 text-white py-3 rounded-xl font-semibold
                     hover:bg-red-600 flex items-center justify-center gap-2"
        >
          <LogOut size={20} /> Logout
        </button>
      </aside>

      {/* OVERLAY (mobile) */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* CONTENT */}
      <div className="flex-1 flex flex-col">

        {/* TOPBAR */}
        <header className="h-14 bg-white border-b flex items-center justify-between px-4 shadow-sm">
          <button
            className="md:hidden"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu />
          </button>

          <h1 className="text-lg font-semibold text-slate-800">
            Patient Portal
          </h1>

          <Bell
            className="text-gray-600 cursor-pointer"
            onClick={() => navigate("/patient/notifications")}
          />
        </header>

        {/* MAIN */}
        <main className="flex-1 p-6 overflow-y-auto">
          <Outlet />
        </main>

      </div>
    </div>
  );
}
