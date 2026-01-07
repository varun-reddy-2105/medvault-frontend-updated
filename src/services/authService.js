import axios from "axios";

const API = "http://localhost:8080/api/auth";

export const loginApi = async (data) => {
  const res = await axios.post(`${API}/login`, data);
  return res.data;
};

export const registerPatientApi = async (data) => {
  const res = await axios.post(`${API}/register/patient`, data);
  return res.data;
};
