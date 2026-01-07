import { useEffect, useState } from "react";
import {
  getPendingDoctors,
  approveDoctor,
  rejectDoctor,
} from "../../services/adminService";

export default function AdminDoctors() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDoctors();
  }, []);

  const loadDoctors = async () => {
    setLoading(true);
    const res = await getPendingDoctors();
    setDoctors(res);
    setLoading(false);
  };

  const handleApprove = async (id) => {
    if (!window.confirm("Approve this doctor?")) return;
    await approveDoctor(id);
    loadDoctors();
  };

  const handleReject = async (id) => {
    if (!window.confirm("Reject this doctor?")) return;
    await rejectDoctor(id);
    loadDoctors();
  };

  return (
    <div>
      {/* HEADER */}
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700 }}>
          Doctor Verification
        </h1>
        <p style={{ color: "#64748b" }}>
          Review and verify newly registered doctors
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
                textAlign: "left",
                fontSize: 13,
                color: "#64748b",
              }}
            >
              <th style={th}>Doctor</th>
              <th style={th}>Specialization</th>
              <th style={th}>Experience</th>
              <th style={th}>License</th>
              <th style={th}>Status</th>
              <th style={{ ...th, textAlign: "right" }}>Actions</th>
            </tr>
          </thead>

          <tbody>
            {loading && (
              <tr>
                <td colSpan="6" style={{ padding: 24 }}>
                  Loading doctors...
                </td>
              </tr>
            )}

            {!loading && doctors.length === 0 && (
              <tr>
                <td colSpan="6" style={{ padding: 24 }}>
                  No pending doctors
                </td>
              </tr>
            )}

            {doctors.map((doc) => (
              <tr key={doc.id} style={{ borderTop: "1px solid #e2e8f0" }}>
                <td style={td}>
                  <strong>{doc.name}</strong>
                  <div style={subText}>{doc.email}</div>
                </td>
                <td style={td}>{doc.specialization}</td>
                <td style={td}>{doc.experience} yrs</td>
                <td style={td}>{doc.licenseNumber}</td>
                <td style={td}>
                  <span style={statusPill}>PENDING</span>
                </td>
                <td style={{ ...td, textAlign: "right" }}>
                  <button
                    onClick={() => handleApprove(doc.id)}
                    style={approveBtn}
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => handleReject(doc.id)}
                    style={rejectBtn}
                  >
                    Reject
                  </button>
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

const subText = {
  fontSize: 12,
  color: "#64748b",
};

const statusPill = {
  padding: "4px 10px",
  fontSize: 12,
  borderRadius: 999,
  background: "#fff7ed",
  color: "#9a3412",
  fontWeight: 600,
};

const approveBtn = {
  padding: "6px 12px",
  marginRight: 8,
  background: "#16a34a",
  color: "#fff",
  border: "none",
  borderRadius: 4,
  cursor: "pointer",
};

const rejectBtn = {
  padding: "6px 12px",
  background: "#dc2626",
  color: "#fff",
  border: "none",
  borderRadius: 4,
  cursor: "pointer",
};
