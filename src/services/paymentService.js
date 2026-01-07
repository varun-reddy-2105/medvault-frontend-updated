import api from "../api/axios";

export const makePayment = async (data) => {
  const res = await api.post("/patient/payments", data);
  return res.data;
};

export const getPayments = async () => {
  const res = await api.get("/patient/payments");
  return res.data;
};
