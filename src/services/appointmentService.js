import api from "../api/axios";

/* PATIENT */
export const bookAppointment = async (data) => {
  const res = await api.post("/patient/appointments", data);
  return res.data;
};

export const getMyAppointments = async () => {
  const res = await api.get("/patient/appointments");
  return res.data;
};

/* DOCTOR */
export const getDoctorAppointments = async () => {
  const res = await api.get("/doctor/appointments");
  return res.data;
};

export const approveAppointment = async (id) => {
  const res = await api.put(`/doctor/appointments/${id}/approve`);
  return res.data;
};

export const rejectAppointment = async (id) => {
  const res = await api.put(`/doctor/appointments/${id}/reject`);
  return res.data;
};
