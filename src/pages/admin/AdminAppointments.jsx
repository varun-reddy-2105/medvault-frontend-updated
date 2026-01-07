import { useEffect, useState } from "react";
import {
  getAllAppointments,
  cancelAppointment,
} from "../../services/adminService";

export default function AdminAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAppointments();
  }, []);

  const loadAppointments = async () => {
    setLoading(true);
    const res = await getAllAppointments();
    setAppointments(res);
    setLoading(false);
  };

  const handleCancel = async (id) => {
    if (!window.confirm("Cancel this appointment?")) return;
    await cancelAppointment(id);
    loadAppointments();
  };

  return (
    <div>
      {/* HEADER */}
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700 }}>
          Appointment Control
        </h1>
        <p style={{ color: "#64748b" }}>
          View and override all system appointments
        </p>
      </div>

      {/* TABLE */}
      <div
        style={{
          background: "#ffffff",
          border: "1px solid #e2e8f0",
          borderRadius: 8,
          overflow: "hidden",
        }}
      >
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr
              style={{
                background: "#f8fafc",
                fontSize: 13,
                color: "#64748b",
                textAlign: "left",
              }}
            >
              <th style={th}>Patient</th>
              <th style={th}>Doctor</th>
              <th style={th}>Date</th>
              <th style={th}>Time</th>
              <th style={th}>Status</th>
              <th style={{ ...th, textAlign: "right" }}>
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {loading && (
              <tr>
                <td colSpan="6" style={{ padding: 24 }}>
                  Loading appointments...
                </td>
              </tr>
            )}

            {!loading && appointments.length === 0 && (
              <tr>
                <td colSpan="6" style={{ padding: 24 }}>
                  No appointments found
                </td>
              </tr>
            )}

            {appointments.map((a) => (
              <tr key={a.id} style={{ borderTop: "1px solid #e2e8f0" }}>
                <td style={td}>{a.patientName}</td>
                <td style={td}>{a.doctorName}</td>
                <td style={td}>{a.date}</td>
                <td style={td}>{a.timeSlot}</td>
                <td style={td}>
                  <span
                    style={
                      a.status === "CANCELLED"
                        ? cancelledPill
                        : statusPill
                    }
                  >
                    {a.status}
                  </span>
                </td>
                <td style={{ ...td, textAlign: "right" }}>
                  {a.status !== "CANCELLED" && (
                    <button
                      onClick={() => handleCancel(a.id)}
                      style={dangerBtn}
                    >
                      Cancel
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ===================== STYLES ===================== */

const th = {
  padding: "12px 16px",
};

const td = {
  padding: "14px 16px",
  fontSize: 14,
};

const statusPill = {
  padding: "4px 10px",
  fontSize: 12,
  borderRadius: 999,
  background: "#e0f2fe",
  color: "#0369a1",
  fontWeight: 600,
};

const cancelledPill = {
  padding: "4px 10px",
  fontSize: 12,
  borderRadius: 999,
  background: "#fef2f2",
  color: "#991b1b",
  fontWeight: 600,
};

const dangerBtn = {
  padding: "6px 12px",
  background: "#dc2626",
  color: "#ffffff",
  border: "none",
  borderRadius: 4,
  cursor: "pointer",
};
