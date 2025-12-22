import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  UserPlus,
  Users,
  CalendarDays,
  Settings,
  Stethoscope,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export default function AdminSidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // Safety: do not render for non-admin
  if (!user || user.role !== "ADMIN") return null;

  // Fallback avatar
  const avatarUrl =
    user.avatar ||
    "https://cdn3d.iconscout.com/3d/premium/thumb/admin-3d-avatar-10109234-8204495.png";

  return (
    <div className="w-72 bg-white h-full flex flex-col border-r shadow-md overflow-y-auto">

      {/* Profile */}
      <div className="flex flex-col items-center py-8 border-b">
        <img
          src={avatarUrl}
          alt="Admin Avatar"
          className="w-24 h-24 rounded-full object-cover border-4 border-blue-500 shadow-lg"
        />

        <h2 className="mt-4 text-lg font-semibold text-gray-900">
          Admin #{user.userId}
        </h2>

        <p className="text-gray-500 text-sm">Administrator</p>

        <span className="mt-2 text-green-700 bg-green-100 px-3 py-1 text-xs rounded-full">
          ● Online
        </span>
      </div>

      {/* Menu */}
      <nav className="px-6 mt-6 flex flex-col gap-6">

        {/* Overview */}
        <div>
          <p className="text-xs font-semibold text-gray-400 mb-2">OVERVIEW</p>
          <NavLink
            to="/admin"
            end
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-gray-700 hover:bg-blue-50"
              }`
            }
          >
            <LayoutDashboard size={18} />
            Dashboard
          </NavLink>
        </div>

        {/* Management */}
        <div>
          <p className="text-xs font-semibold text-gray-400 mb-2">MANAGEMENT</p>

          <NavLink
            to="/admin/doctors"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-gray-700 hover:bg-blue-50"
              }`
            }
          >
            <Stethoscope size={18} />
            Manage Doctors
          </NavLink>

          <NavLink
            to="/admin/add-doctor"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-gray-700 hover:bg-blue-50"
              }`
            }
          >
            <UserPlus size={18} />
            Add Doctor
          </NavLink>

          <NavLink
            to="/admin/patients"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-gray-700 hover:bg-blue-50"
              }`
            }
          >
            <Users size={18} />
            Manage Patients
          </NavLink>

          <NavLink
            to="/admin/appointments"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-gray-700 hover:bg-blue-50"
              }`
            }
          >
            <CalendarDays size={18} />
            Appointments
          </NavLink>
        </div>

        {/* System */}
        <div>
          <p className="text-xs font-semibold text-gray-400 mb-2">SYSTEM</p>

          <NavLink
            to="/admin/settings"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-gray-700 hover:bg-blue-50"
              }`
            }
          >
            <Settings size={18} />
            Settings
          </NavLink>
        </div>
      </nav>

      {/* Logout */}
      <div className="mt-auto p-6">
        <button
          onClick={() => {
            logout();
            navigate("/auth");
          }}
          className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl text-sm font-semibold shadow"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
