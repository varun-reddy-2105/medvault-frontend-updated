import React, { useEffect, useState } from "react";
import DashboardLayout from "../../components/ui/DashboardLayout";
import api from "../../api/axios";
import PrimaryButton from "../../components/ui/PrimaryButton";

export default function AccessRequests() {
  const [requests, setRequests] = useState([]);

  const loadRequests = async () => {
    const res = await api.get("/patient/access-requests");
    setRequests(res.data);
  };

  useEffect(() => {
    loadRequests();
  }, []);

  const updateStatus = async (id, status) => {
    await api.put(`/patient/access-requests/${id}?status=${status}`);
    loadRequests();
  };

  return (
    <DashboardLayout
      title="Access Requests"
      subtitle="Doctors requesting temporary access to your medical records"
    >
      <div className="space-y-4">
        {requests.map((req) => (
          <div
            key={req.id}
            className="rounded-xl p-5 border border-slate-800 bg-slate-900/60"
          >
            <h3 className="text-lg font-semibold text-white">{req.doctorName}</h3>
            <p className="text-sm text-slate-400">{req.hospital}</p>
            <p className="text-sm mt-2">{req.reason}</p>

            <div className="flex gap-3 mt-4">
              <PrimaryButton
                className="bg-emerald-600 hover:bg-emerald-700"
                onClick={() => updateStatus(req.id, "APPROVED")}
              >
                Approve
              </PrimaryButton>
              <PrimaryButton
                className="bg-red-600 hover:bg-red-700 text-white"
                onClick={() => updateStatus(req.id, "REJECTED")}
              >
                Reject
              </PrimaryButton>
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}
