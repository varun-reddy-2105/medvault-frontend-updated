import api from "./axios";

// Booking
export const bookAppointment = async (payload) => {
  const res = await api.post("/patient/appointments", payload);
  return res.data;
};

// Patient appointments
export const fetchPatientAppointments = async () => {
  const res = await api.get("/patient/appointments");
  return res.data;
};

export const cancelAppointment = async (id) => {
  await api.delete(`/patient/appointments/${id}`);
};

// Reschedule
export const rescheduleAppointment = async (id, payload) => {
  await api.put(`/patient/appointments/${id}/reschedule`, payload);
};
