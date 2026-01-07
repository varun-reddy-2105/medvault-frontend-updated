import api from "../api/axios";

export const uploadRecord = async (formData) => {
  const res = await api.post(
    "/patient/records",
    formData,
    { headers: { "Content-Type": "multipart/form-data" } }
  );
  return res.data;
};

export const getRecords = async () => {
  const res = await api.get("/patient/records");
  return res.data;
};

export const deleteRecord = async (id) => {
  const res = await api.delete(`/patient/records/${id}`);
  return res.data;
};
