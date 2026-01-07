import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Stethoscope,
  Users,
  Calendar,
  CreditCard,
  ShieldCheck,
  FileSearch,
  Bell,
  Settings,
  LogOut,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

/* ================= STYLES ================= */

const navItem = ({ isActive }) => ({
  display: "flex",
  alignItems: "center",
  gap: "12px",
  padding: "12px 14px",
  borderRadius: "8px",
  textDecoration: "none",
  fontSize: "14px",
  fontWeight: 500,
  color: isActive ? "#1d4ed8" : "#334155",
  backgroundColor: isActive ? "#e0e7ff" : "transparent",
});

const sectionTitle = {
  fontSize: "11px",
  fontWeight: 700,
  color: "#64748b",
  letterSpacing: "0.08em",
  margin: "24px 0 8px",
};

/* ================= COMPONENT ================= */

export default function AdminSidebar() {
  const { logout } = useAuth();

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
      }}
    >
      {/* HEADER */}
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 18, fontWeight: 700, color: "#0f172a" }}>
          MedVault
        </h1>
        <p style={{ fontSize: 12, color: "#64748b" }}>
          Hospital Admin Console
        </p>
      </div>

      {/* DASHBOARD */}
      <NavLink to="/admin/dashboard" style={navItem}>
        <LayoutDashboard size={16} />
        Dashboard
      </NavLink>

      {/* USER MANAGEMENT */}
      <div style={sectionTitle}>USER MANAGEMENT</div>

      <NavLink to="/admin/doctors" style={navItem}>
        <Stethoscope size={16} />
        Doctors
      </NavLink>

      <NavLink to="/admin/patients" style={navItem}>
        <Users size={16} />
        Patients
      </NavLink>

      {/* OPERATIONS */}
      <div style={sectionTitle}>OPERATIONS</div>

      <NavLink to="/admin/appointments" style={navItem}>
        <Calendar size={16} />
        Appointments
      </NavLink>

      <NavLink to="/admin/payments" style={navItem}>
        <CreditCard size={16} />
        Payments
      </NavLink>

      {/* COMPLIANCE */}
      <div style={sectionTitle}>COMPLIANCE</div>

      {/* 🔥 FIXED ROUTE (WAS /admin/kyc ❌) */}
      <NavLink to="/admin/doctor-kyc" style={navItem}>
        <ShieldCheck size={16} />
        Doctor KYC
      </NavLink>

      <NavLink to="/admin/audit-logs" style={navItem}>
        <FileSearch size={16} />
        Audit Logs
      </NavLink>

      <NavLink to="/admin/sla" style={navItem}>
        <ShieldCheck size={16} />
        SLA Monitor
      </NavLink>

      {/* SYSTEM */}
      <div style={sectionTitle}>SYSTEM</div>

      <NavLink to="/admin/notifications" style={navItem}>
        <Bell size={16} />
        Notifications
      </NavLink>

      <NavLink to="/admin/settings" style={navItem}>
        <Settings size={16} />
        Settings
      </NavLink>

      {/* LOGOUT */}
      <div style={{ marginTop: "auto" }}>
        <button
          onClick={logout}
          style={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            gap: "12px",
            padding: "12px 14px",
            background: "none",
            border: "none",
            fontSize: "14px",
            fontWeight: 600,
            color: "#dc2626",
            cursor: "pointer",
          }}
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </div>
  );
}
