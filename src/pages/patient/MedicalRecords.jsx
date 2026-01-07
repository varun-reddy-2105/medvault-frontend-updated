import { useState } from "react";
import {
  UploadCloud,
  FileText,
  Download,
  Trash2,
} from "lucide-react";

const initialRecords = [
  {
    id: 1,
    name: "Blood Test Report.pdf",
    type: "Lab Report",
    date: "12 Dec 2025",
  },
  {
    id: 2,
    name: "Cardiology Prescription.pdf",
    type: "Prescription",
    date: "15 Dec 2025",
  },
];

export default function MedicalRecords() {
  const [records, setRecords] = useState(initialRecords);
  const [file, setFile] = useState(null);
  const [type, setType] = useState("Lab Report");

  const handleUpload = () => {
    if (!file) return;

    const newRecord = {
      id: Date.now(),
      name: file.name,
      type,
      date: new Date().toLocaleDateString(),
    };

    setRecords([newRecord, ...records]);
    setFile(null);
  };

  return (
    <div style={{ maxWidth: 900 }}>
      {/* HEADER */}
      <div style={{ marginBottom: 24 }}>
        <h2>Medical Records</h2>
        <p>Upload and manage your lab reports and prescriptions</p>
      </div>

      {/* UPLOAD CARD */}
      <div className="card" style={{ marginBottom: 28 }}>
        <h3 style={{ marginBottom: 12 }}>
          Upload New Record
        </h3>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr",
            gap: 12,
          }}
        >
          <input
            type="file"
            onChange={(e) =>
              setFile(e.target.files[0])
            }
          />

          <select
            value={type}
            onChange={(e) =>
              setType(e.target.value)
            }
          >
            <option>Lab Report</option>
            <option>Prescription</option>
            <option>Scan / Imaging</option>
          </select>

          <button
            className="consult-btn"
            onClick={handleUpload}
          >
            <UploadCloud size={16} /> Upload
          </button>
        </div>
      </div>

      {/* RECORD LIST */}
      <div className="card">
        <h3 style={{ marginBottom: 16 }}>
          Uploaded Records
        </h3>

        {records.length === 0 ? (
          <p style={{ color: "#6b7280" }}>
            No medical records uploaded yet
          </p>
        ) : (
          records.map((r) => (
            <div
              key={r.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "14px 0",
                borderBottom:
                  "1px solid #e5e7eb",
              }}
            >
              <div>
                <strong>{r.name}</strong>
                <p
                  style={{
                    fontSize: 14,
                    color: "#6b7280",
                  }}
                >
                  {r.type} • {r.date}
                </p>
              </div>

              <div
                style={{
                  display: "flex",
                  gap: 12,
                }}
              >
                <button className="icon-btn">
                  <Download size={18} />
                </button>
                <button
                  className="icon-btn danger"
                  onClick={() =>
                    setRecords(
                      records.filter(
                        (rec) =>
                          rec.id !== r.id
                      )
                    )
                  }
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
