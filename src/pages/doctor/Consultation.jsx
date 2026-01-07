import { useState } from "react";
import PatientMiniCard from "../../components/doctor/PatientMiniCard";
import PrescriptionTemplateCard from "../../components/doctor/PrescriptionTemplateCard";
import Card from "../../components/ui/Card";

export default function Consultation() {
  const [prescription, setPrescription] = useState("");

  const patient = {
    name: "Ravi Kumar",
    age: 35,
    gender: "Male",
  };

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      {/* LEFT */}
      <div className="lg:col-span-2 space-y-6">
        <PatientMiniCard patient={patient} />

        <Card className="p-4">
          <h4 className="font-semibold mb-2">
            Consultation Notes
          </h4>
          <textarea
            className="w-full border rounded-lg p-2 text-sm"
            rows="6"
            placeholder="Symptoms, diagnosis, advice..."
          />
        </Card>
      </div>

      {/* RIGHT */}
      <PrescriptionTemplateCard
        prescription={prescription}
        setPrescription={setPrescription}
      />
    </div>
  );
}
