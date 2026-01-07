import api from "../api/axios";

/* ======================================================
   DOCTORS
====================================================== */

// Get all doctors
export const getAllDoctors = async () => {
  const res = await api.get("/admin/doctors");
  return res.data;
};

// Get pending doctors
export const getPendingDoctors = async () => {
  const res = await api.get("/admin/doctors/pending");
  return res.data;
};

// Approve doctor
export const approveDoctor = async (doctorId) => {
  const res = await api.post(`/admin/doctors/${doctorId}/approve`);
  return res.data;
};

// Reject doctor
export const rejectDoctor = async (doctorId) => {
  const res = await api.post(`/admin/doctors/${doctorId}/reject`);
  return res.data;
};

// Suspend doctor
export const suspendDoctor = async (doctorId) => {
  const res = await api.post(`/admin/doctors/${doctorId}/suspend`);
  return res.data;
};

// Activate doctor
export const activateDoctor = async (doctorId) => {
  const res = await api.post(`/admin/doctors/${doctorId}/activate`);
  return res.data;
};

/* ======================================================
   PATIENTS
====================================================== */

// Get all patients
export const getAllPatients = async () => {
  const res = await api.get("/admin/patients");
  return res.data;
};

// Deactivate patient
export const deactivatePatient = async (patientId) => {
  const res = await api.post(`/admin/patients/${patientId}/deactivate`);
  return res.data;
};

// Activate patient
export const activatePatient = async (patientId) => {
  const res = await api.post(`/admin/patients/${patientId}/activate`);
  return res.data;
};

/* ======================================================
   APPOINTMENTS
====================================================== */

// Get all appointments
export const getAllAppointments = async () => {
  const res = await api.get("/admin/appointments");
  return res.data;
};

// Cancel appointment
export const cancelAppointment = async (appointmentId) => {
  const res = await api.post(
    `/admin/appointments/${appointmentId}/cancel`
  );
  return res.data;
};

/* ======================================================
   PAYMENTS
====================================================== */

// Get all payments
export const getAllPayments = async () => {
  const res = await api.get("/admin/payments");
  return res.data;
};

// Refund payment
export const refundPayment = async (paymentId) => {
  const res = await api.post(
    `/admin/payments/${paymentId}/refund`
  );
  return res.data;
};

/* ======================================================
   COMPLIANCE / SYSTEM
====================================================== */

// Doctor KYC requests
export const getDoctorKycRequests = async () => {
  return [
    {
      id: 1,
      name: "Dr. Rajesh Kumar",
      specialization: "Cardiology",
      licenseNumber: "LIC-98231",
    },
  ];
};

// Approve KYC
export const approveDoctorKyc = async (id) => {
  return { success: true };
};

// Reject KYC
export const rejectDoctorKyc = async (id) => {
  return { success: true };
};

// Audit logs
export const getAuditLogs = async () => {
  return [
    {
      id: 1,
      user: "Admin",
      role: "ADMIN",
      action: "Approved Doctor",
      time: "2025-01-03 10:30",
    },
  ];
};

// Admin notifications
export const getAdminNotifications = async () => {
  return [
    {
      id: 1,
      message: "Doctor verification pending",
      time: "5 mins ago",
    },
  ];
};

// SLA metrics
export const getSlaMetrics = async () => {
  return [
    {
      id: 1,
      service: "Doctor Verification",
      responseTime: 42,
      breached: false,
    },
    {
      id: 2,
      service: "Appointment Confirmation",
      responseTime: 75,
      breached: true,
    },
  ];
};
