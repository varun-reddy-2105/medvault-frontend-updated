import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  CalendarCheck,
  Users,
  FileText,
  UserCircle,
  LogOut,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const linkStyle = ({ isActive }) =>
  `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium
   ${isActive ? "bg-blue-50 text-blue-600" : "text-slate-700 hover:bg-slate-100"}`;

export default function DoctorSidebar() {
  const { logout } = useAuth();

  return (
    <div className="space-y-2">
      <h2 className="text-xl font-semibold text-blue-600 mb-8">
        🩺 Doctor Panel
      </h2>

      <NavLink to="/doctor/dashboard" className={linkStyle}>
        <LayoutDashboard size={18} /> Dashboard
      </NavLink>

      <NavLink to="/doctor/appointments" className={linkStyle}>
        <CalendarCheck size={18} /> Appointments
      </NavLink>

      <NavLink to="/doctor/patients" className={linkStyle}>
        <Users size={18} /> Patients
      </NavLink>

      <NavLink to="/doctor/prescriptions" className={linkStyle}>
        <FileText size={18} /> Prescriptions
      </NavLink>

      <NavLink to="/doctor/profile" className={linkStyle}>
        <UserCircle size={18} /> Profile
      </NavLink>

      <button
        onClick={logout}
        className="flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-xl w-full mt-6"
      >
        <LogOut size={18} /> Logout
      </button>
    </div>
  );
}
