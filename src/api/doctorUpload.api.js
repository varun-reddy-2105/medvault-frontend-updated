import api from "./axios";

export const uploadDoctorsFile = async (file) => {
  const formData = new FormData();
  formData.append("file", file);

  const res = await api.post("/admin/doctors/bulk-upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return res.data;
};
