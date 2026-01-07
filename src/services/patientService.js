import api from "../api/axios";

export const getPatientProfile = async () => {
  const res = await api.get("/patient/profile");
  return res.data;
};

export const updatePatientProfile = async (data) => {
  const res = await api.put("/patient/profile", data);
  return res.data;
};
