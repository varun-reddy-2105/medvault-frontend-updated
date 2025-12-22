import api from "../api/axios";

export const getPatientAppointments = () =>
  api.get("/patient/appointments");

export const bookAppointment = (data) =>
  api.post("/patient/appointments", data);

export const getDoctorAppointments = () =>
  api.get("/doctor/appointments");

export const acceptAppointment = (id) =>
  api.put(`/doctor/appointments/${id}/accept`);

export const rejectAppointment = (id) =>
  api.put(`/doctor/appointments/${id}/reject`);
