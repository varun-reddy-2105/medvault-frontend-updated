import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
  Stethoscope,
  Users,
  Calendar,
  FileText,
  User,
  LogOut
} from "lucide-react";

const avatarDoctor =
  "https://cdn-icons-png.flaticon.com/512/387/387561.png";

export default function DoctorSidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // 🔒 Role safety
  if (!user || user.role !== "DOCTOR") return null;

  return (
    <aside className="w-72 bg-white border-r shadow-md p-6 flex flex-col h-full overflow-y-auto">

      {/* Branding */}
      <h1 className="text-2xl font-extrabold text-sky-700">MedVault</h1>
      <p className="text-xs text-slate-500 -mt-1">Clinical Data Vault</p>
      <p className="text-xs font-bold text-sky-600 mt-3 tracking-widest">
        DOCTOR PANEL
      </p>

      {/* Profile */}
      <div className="flex flex-col items-center mt-8 mb-6">
        <img
          src={avatarDoctor}
          alt="Doctor Avatar"
          className="w-24 h-24 rounded-full border-4 border-sky-300 shadow-md"
        />

        <h2 className="mt-3 text-base font-semibold text-slate-800">
          Doctor #{user.userId}
        </h2>

        <p className="text-sm text-slate-500">Doctor</p>

        <span className="mt-2 bg-green-100 text-green-700 px-3 py-1 text-xs font-semibold rounded-full">
          ● Online
        </span>
      </div>

      {/* Navigation */}
      <nav className="space-y-2 text-sm font-medium text-slate-700">
        <NavLink
          to="/doctor"
          end
          className={({ isActive }) =>
            `flex items-center gap-3 p-3 rounded-xl transition ${
              isActive
                ? "bg-sky-600 text-white"
                : "hover:bg-blue-50"
            }`
          }
        >
          <Stethoscope className="w-5 h-5" />
          Dashboard
        </NavLink>

        <NavLink
          to="/doctor/appointments"
          className={({ isActive }) =>
            `flex items-center gap-3 p-3 rounded-xl transition ${
              isActive
                ? "bg-sky-600 text-white"
                : "hover:bg-blue-50"
            }`
          }
        >
          <Calendar className="w-5 h-5" />
          Appointments
        </NavLink>

        <NavLink
          to="/doctor/patients"
          className={({ isActive }) =>
            `flex items-center gap-3 p-3 rounded-xl transition ${
              isActive
                ? "bg-sky-600 text-white"
                : "hover:bg-blue-50"
            }`
          }
        >
          <Users className="w-5 h-5" />
          My Patients
        </NavLink>

        <NavLink
          to="/doctor/reports"
          className={({ isActive }) =>
            `flex items-center gap-3 p-3 rounded-xl transition ${
              isActive
                ? "bg-sky-600 text-white"
                : "hover:bg-blue-50"
            }`
          }
        >
          <FileText className="w-5 h-5" />
          Reports
        </NavLink>

        <NavLink
          to="/doctor/profile"
          className={({ isActive }) =>
            `flex items-center gap-3 p-3 rounded-xl transition ${
              isActive
                ? "bg-sky-600 text-white"
                : "hover:bg-blue-50"
            }`
          }
        >
          <User className="w-5 h-5" />
          Profile
        </NavLink>
      </nav>

      {/* Logout */}
      <button
        onClick={() => {
          logout();
          navigate("/auth");
        }}
        className="mt-auto bg-red-500 text-white p-3 rounded-xl font-semibold
                   flex items-center justify-center gap-2 hover:bg-red-600"
      >
        <LogOut className="w-5 h-5" />
        Logout
      </button>
    </aside>
  );
}
