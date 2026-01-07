import api from "../api/axios";

export const uploadDoctorsCsv = async (formData) => {
  const res = await api.post(
    "/admin/doctors/bulk-upload",
    formData,
    { headers: { "Content-Type": "multipart/form-data" } }
  );
  return res.data;
};
