import api from "./axios";

// Doctor dashboard
export const fetchDoctorDashboard = async () => {
  const res = await api.get("/doctor/dashboard");
  return res.data;
};

// Appointments
export const fetchDoctorAppointments = async () => {
  const res = await api.get("/doctor/appointments");
  return res.data;
};

export const approveAppointment = async (id) => {
  await api.put(`/doctor/appointments/${id}/approve`);
};

export const rejectAppointment = async (id) => {
  await api.put(`/doctor/appointments/${id}/reject`);
};

export const completeConsultation = async (id, payload) => {
  await api.put(`/doctor/appointments/${id}/complete`, payload);
};

// Profile
export const updateDoctorProfile = async (payload) => {
  await api.put("/doctor/profile", payload);
};
