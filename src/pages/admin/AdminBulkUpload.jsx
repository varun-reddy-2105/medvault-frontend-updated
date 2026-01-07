export default function AdminBulkUpload() {
  return (
    <div>
      {/* HEADER */}
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700 }}>
          Bulk Doctor Upload
        </h1>
        <p style={{ color: "#64748b" }}>
          Upload multiple doctors using a CSV or Excel template
        </p>
      </div>

      {/* INFO */}
      <div
        style={{
          background: "#f8fafc",
          border: "1px solid #e2e8f0",
          borderRadius: 8,
          padding: 16,
          marginBottom: 20,
        }}
      >
        <strong>Supported Fields:</strong>
        <ul style={{ marginTop: 8, paddingLeft: 18 }}>
          <li>Name</li>
          <li>Email</li>
          <li>Specialization</li>
          <li>Experience</li>
          <li>License Number</li>
        </ul>
      </div>

      {/* UPLOAD BOX */}
      <div
        style={{
          background: "#ffffff",
          border: "1px solid #e2e8f0",
          borderRadius: 8,
          padding: 24,
          maxWidth: 600,
        }}
      >
        <div
          style={{
            border: "2px dashed #cbd5e1",
            borderRadius: 8,
            padding: 40,
            textAlign: "center",
          }}
        >
          <p style={{ color: "#64748b", marginBottom: 16 }}>
            Drag & drop CSV / Excel file here
          </p>

          <button style={uploadBtn}>
            Browse Files
          </button>

          <p style={{ fontSize: 12, color: "#94a3b8", marginTop: 12 }}>
            Accepted formats: .csv, .xlsx (Max 5MB)
          </p>
        </div>
      </div>

      {/* ACTIONS */}
      <div style={{ marginTop: 24 }}>
        <button style={templateBtn}>
          Download Template
        </button>
      </div>
    </div>
  );
}

/* ===================== STYLES ===================== */

const uploadBtn = {
  padding: "8px 16px",
  background: "#2563eb",
  color: "#ffffff",
  border: "none",
  borderRadius: 4,
  cursor: "pointer",
};

const templateBtn = {
  padding: "8px 16px",
  background: "#f1f5f9",
  color: "#0f172a",
  border: "1px solid #cbd5e1",
  borderRadius: 4,
  cursor: "pointer",
};
