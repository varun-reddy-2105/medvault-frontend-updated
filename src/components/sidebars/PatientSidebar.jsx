import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
  Home,
  Stethoscope,
  Calendar,
  FileText,
  LogOut,
} from "lucide-react";

export default function PatientSidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // 🔒 Role safety
  if (!user || user.role !== "PATIENT") return null;

  return (
    <aside className="w-72 bg-white border-r shadow-md flex flex-col p-6 h-full">

      {/* Branding */}
      <h1 className="text-2xl font-extrabold text-sky-700">MedVault</h1>
      <p className="text-xs text-slate-500 -mt-1">Clinical Data Vault</p>
      <p className="text-xs font-bold text-sky-600 mt-3 tracking-widest">
        PATIENT PANEL
      </p>

      {/* Profile */}
      <div className="flex flex-col items-center text-center my-8">
        <div className="w-24 h-24 rounded-full border-4 border-blue-400 shadow
                        flex items-center justify-center text-3xl font-bold text-blue-600 bg-blue-50">
          P
        </div>

        <h2 className="mt-3 text-lg font-semibold">
          Patient #{user.userId}
        </h2>

        <p className="text-gray-500 text-sm">MedVault Member</p>

        <span className="mt-2 text-green-600 bg-green-100 px-3 py-1 rounded-full text-xs">
          ● Online
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-2 text-sm font-medium text-slate-700">
        <NavLink
          to="/patient"
          end
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-3 rounded-xl transition ${
              isActive
                ? "bg-sky-600 text-white"
                : "hover:bg-blue-50"
            }`
          }
        >
          <Home size={18} />
          Dashboard
        </NavLink>

        <NavLink
          to="/patient/consult"
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-3 rounded-xl transition ${
              isActive
                ? "bg-sky-600 text-white"
                : "hover:bg-blue-50"
            }`
          }
        >
          <Stethoscope size={18} />
          Consult Online
        </NavLink>

        <NavLink
          to="/patient/appointments"
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-3 rounded-xl transition ${
              isActive
                ? "bg-sky-600 text-white"
                : "hover:bg-blue-50"
            }`
          }
        >
          <Calendar size={18} />
          My Appointments
        </NavLink>

        <NavLink
          to="/patient/records"
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-3 rounded-xl transition ${
              isActive
                ? "bg-sky-600 text-white"
                : "hover:bg-blue-50"
            }`
          }
        >
          <FileText size={18} />
          Medical Records
        </NavLink>
      </nav>

      {/* Logout */}
      <button
        onClick={() => {
          logout();
          navigate("/auth");
        }}
        className="mt-auto bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl
                   font-semibold flex items-center justify-center gap-2"
      >
        <LogOut size={18} />
        Logout
      </button>
    </aside>
  );
}
