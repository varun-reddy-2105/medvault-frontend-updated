import React, { useEffect, useState } from "react";
import DoctorLayout from "../../layouts/DoctorLayout";
import api from "../../api/axios";
import PrimaryButton from "../../components/ui/PrimaryButton";
import StatusBadge from "../../components/ui/StatusBadge";

export default function DoctorAppointments() {
  const [appointments, setAppointments] = useState([]);

  const load = async () => {
    const res = await api.get("/doctor/appointments");
    setAppointments(res.data);
  };

  const updateStatus = async (id, status) => {
    await api.put(`/doctor/appointments/${id}/status?status=${status}`);
    load();
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <DoctorLayout>
      <h1 className="text-2xl font-bold mb-5">Appointments</h1>

      <div className="bg-white rounded-xl border shadow-sm overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-4 py-3 text-left">Patient</th>
              <th className="px-4 py-3 text-left">Date</th>
              <th className="px-4 py-3 text-left">Time</th>
              <th className="px-4 py-3 text-left">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>

          <tbody>
            {appointments.map(a => (
              <tr key={a.id} className="border-t">
                <td className="px-4 py-3">{a.patientName}</td>
                <td className="px-4 py-3">{a.date}</td>
                <td className="px-4 py-3">{a.time}</td>
                <td className="px-4 py-3">
                  <StatusBadge status={a.status} />
                </td>
                <td className="px-4 py-3 text-right space-x-2">
                  {a.status === "PENDING" && (
                    <>
                      <PrimaryButton onClick={() => updateStatus(a.id, "APPROVED")}>
                        Approve
                      </PrimaryButton>
                      <button
                        onClick={() => updateStatus(a.id, "REJECTED")}
                        className="px-3 py-1 text-xs rounded border text-red-600"
                      >
                        Reject
                      </button>
                    </>
                  )}

                  {a.status === "APPROVED" && (
                    <PrimaryButton
                      onClick={() => window.location.href = `/doctor/consultation/${a.id}`}
                    >
                      Start Consultation
                    </PrimaryButton>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DoctorLayout>
  );
}
