import api from "../api/axios";

export const uploadPrescription = (appointmentId, formData) =>
  api.post(`/doctor/appointments/${appointmentId}/prescription`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
