import React, { useEffect, useState } from "react";
import api from "../../api/axios";
import DashboardLayout from "../../components/ui/DashboardLayout";
import AnalyticsCard from "../../components/ui/AnalyticsCard";
import StatusBadge from "../../components/ui/StatusBadge";
import PrimaryButton from "../../components/ui/PrimaryButton";

export default function ManageDoctors() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionId, setActionId] = useState(null);
  const [error, setError] = useState("");

  const loadDoctors = async () => {
    try {
      setLoading(true);
      const res = await api.get("/admin/doctors");
      setDoctors(res.data || []);
    } catch (err) {
      setError("Failed to load doctors");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDoctors();
  }, []);

  const handleAction = async (id, action) => {
    setActionId(id);
    setError("");

    try {
      await api.put(`/admin/doctors/${id}/${action}`);
      await loadDoctors();
    } catch (err) {
      setError("Action failed. Please try again.");
    } finally {
      setActionId(null);
    }
  };

  return (
    <DashboardLayout
      title="Manage Doctors"
      subtitle="Approve, reject or deactivate doctors onboarded into MedVault"
    >
      <AnalyticsCard title="Doctors List">
        {error && (
          <p className="text-red-600 text-sm mb-3">{error}</p>
        )}

        {loading ? (
          <p className="text-sm text-slate-500">Loading doctors...</p>
        ) : doctors.length === 0 ? (
          <p className="text-sm text-slate-500 py-6 text-center">
            No doctors found
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
                <tr>
                  <th className="px-4 py-3 text-left">Name</th>
                  <th className="px-4 py-3 text-left">Email</th>
                  <th className="px-4 py-3 text-left">Specialization</th>
                  <th className="px-4 py-3 text-left">Hospital</th>
                  <th className="px-4 py-3 text-left">License</th>
                  <th className="px-4 py-3 text-left">Status</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>

              <tbody>
                {doctors.map((d) => {
                  const status = d.approvalStatus || d.status || "PENDING";
                  const disabled = actionId === d.id;

                  return (
                    <tr key={d.id} className="border-t border-slate-100">
                      <td className="px-4 py-3">{d.fullName}</td>
                      <td className="px-4 py-3">{d.email}</td>
                      <td className="px-4 py-3">{d.specialization}</td>
                      <td className="px-4 py-3">{d.hospitalName || "-"}</td>
                      <td className="px-4 py-3">{d.licenseNumber || "-"}</td>
                      <td className="px-4 py-3">
                        <StatusBadge status={status} />
                      </td>

                      <td className="px-4 py-3 text-right space-x-2">
                        {status === "PENDING" && (
                          <>
                            <PrimaryButton
                              className="px-3 py-1 text-xs"
                              disabled={disabled}
                              onClick={() =>
                                handleAction(d.id, "approve")
                              }
                            >
                              Approve
                            </PrimaryButton>

                            <button
                              disabled={disabled}
                              onClick={() =>
                                handleAction(d.id, "reject")
                              }
                              className="px-3 py-1 text-xs rounded-lg border
                              border-rose-300 text-rose-600 hover:bg-rose-50
                              disabled:opacity-50"
                            >
                              Reject
                            </button>
                          </>
                        )}

                        {status !== "PENDING" && (
                          <button
                            disabled={disabled}
                            onClick={() =>
                              handleAction(d.id, "toggle-active")
                            }
                            className="px-3 py-1 text-xs rounded-lg border
                            border-slate-300 text-slate-700 hover:bg-slate-50
                            disabled:opacity-50"
                          >
                            Toggle Active
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </AnalyticsCard>
    </DashboardLayout>
  );
}
