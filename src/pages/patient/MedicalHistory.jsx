import {
  Stethoscope,
  FileText,
  FlaskConical,
  Calendar,
} from "lucide-react";
import Card from "../../components/ui/Card";

/* ===================== DUMMY HISTORY DATA ===================== */

const history = [
  {
    id: 1,
    date: "15 Dec 2025",
    doctor: "Dr. Rajesh Kumar",
    specialization: "Cardiologist",
    diagnosis: "Mild Hypertension",
    notes:
      "Patient advised lifestyle changes and regular BP monitoring.",
    prescriptions: ["Amlodipine 5mg", "Low-salt diet"],
    labs: ["Blood Pressure Report"],
  },
  {
    id: 2,
    date: "10 Nov 2025",
    doctor: "Dr. Anita Sharma",
    specialization: "Dermatologist",
    diagnosis: "Allergic Dermatitis",
    notes:
      "Topical ointment prescribed. Avoid known allergens.",
    prescriptions: ["Cetirizine", "Hydrocortisone Cream"],
    labs: [],
  },
];

/* ===================== COMPONENT ===================== */

export default function MedicalHistory() {
  return (
    <div className="space-y-8">
      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-semibold">
          Medical History
        </h1>
        <p className="text-slate-500">
          Your past consultations and diagnoses
        </p>
      </div>

      {/* TIMELINE */}
      <div className="space-y-6">
        {history.map((item) => (
          <HistoryCard key={item.id} data={item} />
        ))}
      </div>
    </div>
  );
}

/* ===================== SUB COMPONENT ===================== */

function HistoryCard({ data }) {
  return (
    <Card className="p-6 relative">
      {/* DATE */}
      <div className="flex items-center gap-2 text-sm text-slate-500 mb-4">
        <Calendar size={14} />
        {data.date}
      </div>

      {/* DOCTOR */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
          <Stethoscope className="text-blue-600" size={18} />
        </div>

        <div>
          <h3 className="font-medium">
            {data.doctor}
          </h3>
          <p className="text-sm text-slate-500">
            {data.specialization}
          </p>
        </div>
      </div>

      {/* DIAGNOSIS */}
      <div className="mb-4">
        <p className="text-sm text-slate-500">
          Diagnosis
        </p>
        <p className="font-medium">
          {data.diagnosis}
        </p>
      </div>

      {/* NOTES */}
      <div className="mb-4">
        <p className="text-sm text-slate-500">
          Doctor Notes
        </p>
        <p className="text-sm">
          {data.notes}
        </p>
      </div>

      {/* PRESCRIPTIONS */}
      <div className="mb-4">
        <div className="flex items-center gap-2 mb-2">
          <FileText size={16} />
          <p className="font-medium">
            Prescriptions
          </p>
        </div>

        <ul className="list-disc list-inside text-sm text-slate-600">
          {data.prescriptions.map((p, i) => (
            <li key={i}>{p}</li>
          ))}
        </ul>
      </div>

      {/* LABS */}
      {data.labs.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-2">
            <FlaskConical size={16} />
            <p className="font-medium">
              Lab Reports
            </p>
          </div>

          <ul className="list-disc list-inside text-sm text-slate-600">
            {data.labs.map((l, i) => (
              <li key={i}>{l}</li>
            ))}
          </ul>
        </div>
      )}
    </Card>
  );
}
