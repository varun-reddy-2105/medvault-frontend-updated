import api from "./axios";

// Dashboard
export const fetchPatientDashboard = async () => {
  const res = await api.get("/patient/dashboard");
  return res.data;
};

// Doctors list
export const fetchAvailableDoctors = async () => {
  const res = await api.get("/patient/doctors");
  return res.data;
};

// Profile
export const updatePatientProfile = async (payload) => {
  await api.put("/patient/profile", payload);
};

// Records
export const fetchMedicalRecords = async () => {
  const res = await api.get("/patient/records");
  return res.data;
};
