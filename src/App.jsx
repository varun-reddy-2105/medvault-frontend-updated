import { Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./routes/ProtectedRoute";

/* ================= PUBLIC ================= */
import Homepage from "./pages/Homepage";
import AuthPage from "./pages/auth/AuthPage";
import Unauthorized from "./pages/common/Unauthorized";

/* ================= LAYOUTS ================= */
import PatientLayout from "./layouts/PatientLayout";
import DoctorLayout from "./layouts/DoctorLayout";
import AdminLayout from "./layouts/AdminLayout";

/* ================= PATIENT PAGES ================= */
import PatientDashboard from "./pages/patient/Dashboard";
import Doctors from "./pages/patient/Doctors";
import PatientAppointments from "./pages/patient/PatientAppointments";
import MedicalRecords from "./pages/patient/MedicalRecords";
import Payments from "./pages/patient/Payments";
import PatientProfile from "./pages/patient/Profile";

/* ================= DOCTOR PAGES ================= */
import DoctorDashboard from "./pages/doctor/DoctorDashboard";
import DoctorAppointments from "./pages/doctor/DoctorAppointments";
import AssignedPatients from "./pages/doctor/AssignedPatients";
import Prescriptions from "./pages/doctor/Prescriptions";
import DoctorProfile from "./pages/doctor/Profile";

/* ================= ADMIN PAGES ================= */
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminDoctors from "./pages/admin/AdminDoctors";
import ManageDoctors from "./pages/admin/ManageDoctors";
import ManagePatients from "./pages/admin/ManagePatients";
import AdminAppointments from "./pages/admin/AdminAppointments";
import AdminPayments from "./pages/admin/AdminPayments";
import AdminSettings from "./pages/admin/AdminSettings";
import AdminSLA from "./pages/admin/AdminSLA";
import AuditLogs from "./pages/admin/AuditLogs";
import AdminNotifications from "./pages/admin/AdminNotifications";
import DoctorKYC from "./pages/admin/DoctorKYC";
import AdminBulkUpload from "./pages/admin/AdminBulkUpload";

export default function App() {
  return (
    <Routes>
      {/* ================= PUBLIC ================= */}
      <Route path="/" element={<Homepage />} />
      <Route path="/login" element={<AuthPage />} />
      <Route path="/unauthorized" element={<Unauthorized />} />

      {/* ================= PATIENT ================= */}
      <Route
        path="/patient"
        element={
          <ProtectedRoute allowedRoles={["PATIENT"]}>
            <PatientLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<PatientDashboard />} />
        <Route path="find-doctors" element={<Doctors />} />
        <Route path="appointments" element={<PatientAppointments />} />
        <Route path="records" element={<MedicalRecords />} />
        <Route path="payments" element={<Payments />} />
        <Route path="profile" element={<PatientProfile />} />
        <Route path="*" element={<Navigate to="dashboard" replace />} />
      </Route>

      {/* ================= DOCTOR ================= */}
      <Route
        path="/doctor"
        element={
          <ProtectedRoute allowedRoles={["DOCTOR"]}>
            <DoctorLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<DoctorDashboard />} />
        <Route path="appointments" element={<DoctorAppointments />} />
        <Route path="patients" element={<AssignedPatients />} />
        <Route path="prescriptions" element={<Prescriptions />} />
        <Route path="profile" element={<DoctorProfile />} />
        <Route path="*" element={<Navigate to="dashboard" replace />} />
      </Route>

      {/* ================= ADMIN ================= */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={["ADMIN"]}>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="doctors" element={<AdminDoctors />} />
        <Route path="manage-doctors" element={<ManageDoctors />} />
        <Route path="patients" element={<ManagePatients />} />
        <Route path="appointments" element={<AdminAppointments />} />
        <Route path="payments" element={<AdminPayments />} />
        <Route path="settings" element={<AdminSettings />} />
        <Route path="sla" element={<AdminSLA />} />
        <Route path="audit-logs" element={<AuditLogs />} />
        <Route path="notifications" element={<AdminNotifications />} />
        <Route path="doctor-kyc" element={<DoctorKYC />} />
        <Route path="bulk-upload" element={<AdminBulkUpload />} />
        <Route path="*" element={<Navigate to="dashboard" replace />} />
      </Route>

      {/* ================= GLOBAL FALLBACK ================= */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
