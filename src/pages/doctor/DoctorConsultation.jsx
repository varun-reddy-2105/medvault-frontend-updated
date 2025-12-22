import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import DashboardLayout from "../../components/ui/DashboardLayout";
import api from "../../api/axios";
import PrimaryButton from "../../components/ui/PrimaryButton";

export default function DoctorConsultation() {
  const { appointmentId } = useParams();
  const navigate = useNavigate();

  const [appointment, setAppointment] = useState(null);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    diagnosis: "",
    medicines: [],
    notes: "",
    file: null,
  });

  const [medicineInput, setMedicineInput] = useState({
    name: "",
    dose: "",
    frequency: "",
    duration: "",
  });

  const loadAppointmentDetails = async () => {
    const res = await api.get(`/doctor/appointments/${appointmentId}`);
    setAppointment(res.data);
  };

  useEffect(() => {
    loadAppointmentDetails();
  }, []);

  const handleMedicineAdd = () => {
    if (!medicineInput.name.trim()) return;
    setForm((prev) => ({
      ...prev,
      medicines: [...prev.medicines, medicineInput],
    }));
    setMedicineInput({ name: "", dose: "", frequency: "", duration: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const payload = new FormData();
      payload.append("diagnosis", form.diagnosis);
      payload.append("notes", form.notes);
      payload.append("medicines", JSON.stringify(form.medicines));
      if (form.file) payload.append("file", form.file);

      await api.post(`/doctor/consultation/${appointmentId}`, payload, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      navigate("/doctor/appointments");
    } catch (err) {
      console.error("Error submitting consultation:", err);
      alert("Failed to complete consultation.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout
      title="Consultation & Prescription"
      subtitle="Record diagnosis details and upload prescription file."
    >
      {!appointment ? (
        <p className="text-slate-400">Loading appointment details...</p>
      ) : (
        <div className="space-y-4 max-w-4xl">
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <h3 className="text-lg font-semibold text-white">{appointment.patientName}</h3>
            <p className="text-sm text-slate-400 mt-1">{appointment.reason}</p>
            <p className="text-xs text-slate-500">
              {appointment.date} • {appointment.time}
            </p>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>
            {/* Diagnosis */}
            <div>
              <label className="block text-xs text-slate-400 mb-1">Diagnosis</label>
              <textarea
                rows="3"
                value={form.diagnosis}
                onChange={(e) => setForm({ ...form, diagnosis: e.target.value })}
                className="w-full px-3 py-2 rounded-md border border-slate-700 bg-slate-900 text-sm text-white"
                placeholder="Describe diagnosis..."
              />
            </div>

            {/* Medicines Section */}
            <div>
              <label className="block text-xs text-slate-400 mb-2">Medicines</label>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-3">
                <input
                  type="text"
                  placeholder="Medicine Name"
                  className="px-3 py-2 rounded-md border border-slate-700 bg-slate-900 text-sm text-white"
                  value={medicineInput.name}
                  onChange={(e) =>
                    setMedicineInput({ ...medicineInput, name: e.target.value })
                  }
                />
                <input
                  type="text"
                  placeholder="Dose (eg 500mg)"
                  className="px-3 py-2 rounded-md border border-slate-700 bg-slate-900 text-sm text-white"
                  value={medicineInput.dose}
                  onChange={(e) =>
                    setMedicineInput({ ...medicineInput, dose: e.target.value })
                  }
                />
                <input
                  type="text"
                  placeholder="Frequency (eg 2/day)"
                  className="px-3 py-2 rounded-md border border-slate-700 bg-slate-900 text-sm text-white"
                  value={medicineInput.frequency}
                  onChange={(e) =>
                    setMedicineInput({ ...medicineInput, frequency: e.target.value })
                  }
                />
                <input
                  type="text"
                  placeholder="Duration (eg 5 days)"
                  className="px-3 py-2 rounded-md border border-slate-700 bg-slate-900 text-sm text-white"
                  value={medicineInput.duration}
                  onChange={(e) =>
                    setMedicineInput({ ...medicineInput, duration: e.target.value })
                  }
                />
              </div>

              <button
                type="button"
                className="px-3 py-1 text-xs rounded bg-primary-light text-black font-semibold"
                onClick={handleMedicineAdd}
              >
                + Add Medicine
              </button>

              {form.medicines.length > 0 && (
                <ul className="mt-3 text-sm text-white space-y-1">
                  {form.medicines.map((med, i) => (
                    <li key={i} className="border-b border-slate-700 pb-1">
                      <strong>{med.name}</strong> — {med.dose}, {med.frequency},{" "}
                      {med.duration}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Notes */}
            <div>
              <label className="block text-xs text-slate-400 mb-1">Additional Notes</label>
              <textarea
                rows="4"
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                className="w-full px-3 py-2 rounded-md border border-slate-700 bg-slate-900 text-sm text-white"
              />
            </div>

            {/* File upload */}
            <div>
              <label className="block text-xs text-slate-400 mb-1">
                Upload Prescription (PDF optional)
              </label>
              <input
                type="file"
                accept="application/pdf"
                onChange={(e) => setForm({ ...form, file: e.target.files[0] })}
                className="text-sm text-slate-300"
              />
            </div>

            <PrimaryButton
              type="submit"
              disabled={loading}
              className="w-full mt-3 disabled:opacity-60"
            >
              {loading ? "Submitting..." : "Complete Consultation"}
            </PrimaryButton>
          </form>
        </div>
      )}
    </DashboardLayout>
  );
}
