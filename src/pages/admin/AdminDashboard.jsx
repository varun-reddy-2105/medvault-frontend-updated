import {
  AlertTriangle,
  CheckCircle,
  Users,
  Stethoscope,
  Calendar,
} from "lucide-react";

/* ===================== MOCK DATA ===================== */

const stats = [
  { label: "Doctors", value: 12 },
  { label: "Patients", value: 240 },
  { label: "Appointments Today", value: 18 },
];

const pendingDoctors = [
  { id: 1, name: "Dr. Rajesh Kumar", specialization: "Cardiology" },
  { id: 2, name: "Dr. Anita Sharma", specialization: "Dermatology" },
  { id: 3, name: "Dr. Arjun Mehta", specialization: "Orthopedics" },
];

const recentEvents = [
  "Payment completed for appointment #2341",
  "New patient registered",
  "Doctor profile updated",
];

/* ===================== COMPONENT ===================== */

export default function AdminDashboard() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
      {/* HEADER */}
      <div>
        <h1 style={{ fontSize: 24, fontWeight: 700 }}>
          Hospital Administration
        </h1>
        <p style={{ color: "#64748b" }}>
          Operational control & compliance monitoring
        </p>
      </div>

      {/* 🚨 ATTENTION REQUIRED */}
      <div
        style={{
          background: "#fff7ed",
          border: "1px solid #fed7aa",
          borderRadius: 8,
          padding: 16,
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}
      >
        <AlertTriangle color="#ea580c" />
        <strong>3 doctors pending verification</strong>
        <span style={{ color: "#9a3412" }}>
          — action required
        </span>
      </div>

      {/* 📊 OPERATION SNAPSHOT */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 16,
        }}
      >
        {stats.map((s) => (
          <div
            key={s.label}
            style={{
              background: "#ffffff",
              border: "1px solid #e2e8f0",
              borderRadius: 8,
              padding: 20,
            }}
          >
            <div style={{ color: "#64748b", fontSize: 13 }}>
              {s.label}
            </div>
            <div style={{ fontSize: 28, fontWeight: 700 }}>
              {s.value}
            </div>
          </div>
        ))}
      </div>

      {/* 🧑‍⚕️ DOCTOR VERIFICATION QUEUE */}
      <div
        style={{
          background: "#ffffff",
          border: "1px solid #e2e8f0",
          borderRadius: 8,
          padding: 20,
        }}
      >
        <h2 style={{ fontSize: 18, marginBottom: 12 }}>
          Doctor Verification Queue
        </h2>

        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ textAlign: "left", color: "#64748b" }}>
              <th>Name</th>
              <th>Specialization</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {pendingDoctors.map((doc) => (
              <tr key={doc.id} style={{ borderTop: "1px solid #e2e8f0" }}>
                <td>{doc.name}</td>
                <td>{doc.specialization}</td>
                <td>
                  <button style={approveBtn}>
                    Approve
                  </button>
                  <button style={rejectBtn}>
                    Reject
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 🧾 SYSTEM ACTIVITY */}
      <div
        style={{
          background: "#ffffff",
          border: "1px solid #e2e8f0",
          borderRadius: 8,
          padding: 20,
        }}
      >
        <h2 style={{ fontSize: 18, marginBottom: 12 }}>
          Recent System Activity
        </h2>

        <ul style={{ paddingLeft: 18 }}>
          {recentEvents.map((e, i) => (
            <li key={i} style={{ marginBottom: 8 }}>
              {e}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ===================== STYLES ===================== */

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
