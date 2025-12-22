import React, { useEffect, useState } from "react";
import DoctorLayout from "../../layouts/DoctorLayout";
import api from "../../api/axios";

export default function DoctorReports() {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    api.get("/doctor/reports").then(res => setReports(res.data));
  }, []);

  return (
    <DoctorLayout>
      <h1 className="text-2xl font-bold mb-4">Reports</h1>

      <div className="space-y-3">
        {reports.map(r => (
          <div key={r.id} className="bg-white p-4 rounded-xl border shadow-sm">
            <p className="font-semibold">{r.title}</p>
            <p className="text-sm text-slate-500">{r.createdAt}</p>
          </div>
        ))}
      </div>
    </DoctorLayout>
  );
}
