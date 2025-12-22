// src/pages/patient/PatientRecords.jsx
import React from "react";
import { useParams } from "react-router-dom";
import DashboardLayout from "../../components/ui/DashboardLayout";

export default function PatientRecords() {
  const { filename } = useParams();

  const fileUrl = `/api/files/${filename}`;

  return (
    <DashboardLayout
      title="View Record"
      subtitle="Your medical report or prescription"
    >
      <div className="mt-6">
        <iframe
          src={fileUrl}
          title="Medical Record Viewer"
          className="w-full h-[80vh] border rounded-xl shadow"
        />
      </div>
    </DashboardLayout>
  );
}
