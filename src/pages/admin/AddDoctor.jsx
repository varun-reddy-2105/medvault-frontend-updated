import React, { useState } from "react";
import api from "../../api/axios";
import DashboardLayout from "../../components/ui/DashboardLayout";
import Card from "../../components/ui/Card";
import PrimaryButton from "../../components/ui/PrimaryButton";

export default function AddDoctor() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const uploadCSV = async () => {
    if (!file) {
      setError("Please select a CSV file");
      return;
    }

    setLoading(true);
    setError("");

    const fd = new FormData();
    fd.append("file", file);

    try {
      await api.post("/admin/doctors/upload", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("Doctors uploaded successfully. Pending approval.");
      setFile(null);
    } catch (err) {
      setError("CSV upload failed. Please check file format.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout
      title="Upload Doctors"
      subtitle="Upload doctors via CSV for verification and approval"
    >
      <Card>
        <h2 className="text-lg font-semibold mb-4">
          Bulk Upload Doctors (CSV)
        </h2>

        <input
          type="file"
          accept=".csv"
          onChange={(e) => setFile(e.target.files[0])}
          className="border p-3 rounded-lg w-full mb-4"
        />

        {error && (
          <p className="text-red-600 text-sm mb-3">{error}</p>
        )}

        <PrimaryButton onClick={uploadCSV} loading={loading}>
          Upload CSV
        </PrimaryButton>
      </Card>
    </DashboardLayout>
  );
}
