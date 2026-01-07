import api from "./axios";

// Dashboard
export const fetchAdminStats = async () => {
  const res = await api.get("/admin/dashboard");
  return res.data;
};

// Doctors
export const fetchDoctors = async () => {
  const res = await api.get("/admin/doctors");
  return res.data;
};

export const approveDoctor = async (doctorId) => {
  await api.put(`/admin/doctors/${doctorId}/approve`);
};

export const rejectDoctor = async (doctorId) => {
  await api.put(`/admin/doctors/${doctorId}/reject`);
};

// Patients
export const fetchPatients = async () => {
  const res = await api.get("/admin/patients");
  return res.data;
};

export const blockUser = async (userId) => {
  await api.put(`/admin/users/${userId}/block`);
};

export const unblockUser = async (userId) => {
  await api.put(`/admin/users/${userId}/unblock`);
};

// Appointments
export const fetchAllAppointments = async () => {
  const res = await api.get("/admin/appointments");
  return res.data;
};
