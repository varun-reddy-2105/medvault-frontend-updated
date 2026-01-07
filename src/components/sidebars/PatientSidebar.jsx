import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Stethoscope,
  Calendar,
  FileText,
  CreditCard,
  User,
} from "lucide-react";

const nav = [
  {
    to: "/patient/dashboard",
    label: "Dashboard",
    icon: <LayoutDashboard size={16} />,
  },
  {
    to: "/patient/find-doctors",   // ✅ FIXED
    label: "Find Doctors",
    icon: <Stethoscope size={16} />,
  },
  {
    to: "/patient/appointments",
    label: "Appointments",
    icon: <Calendar size={16} />,
  },
  {
    to: "/patient/records",
    label: "Medical Records",
    icon: <FileText size={16} />,
  },
  {
    to: "/patient/payments",       // ✅ FIXED
    label: "Payments",
    icon: <CreditCard size={16} />,
  },
  {
    to: "/patient/profile",
    label: "Profile",
    icon: <User size={16} />,
  },
];

export default function PatientSidebar() {
  return (
    <div style={{ padding: 16 }}>
      <h2
        style={{
          fontSize: 16,
          fontWeight: 700,
          marginBottom: 20,
        }}
      >
        Patient Panel
      </h2>

      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {nav.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            style={({ isActive }) => ({
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "10px 14px",
              borderRadius: 8,
              fontSize: 14,
              fontWeight: 500,
              textDecoration: "none",
              color: isActive ? "#2563eb" : "#334155",
              background: isActive ? "#e0e7ff" : "transparent",
            })}
          >
            {item.icon}
            {item.label}
          </NavLink>
        ))}
      </div>
    </div>
  );
}
