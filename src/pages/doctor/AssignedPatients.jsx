import { useEffect, useState } from "react";
import Card from "../../components/ui/Card";
import { getAssignedPatients } from "../../services/doctorService";

export default function DoctorPatients() {
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    getAssignedPatients().then(setPatients);
  }, []);

  return (
    <div className="space-y-4">
      {patients.map((p) => (
        <Card key={p.id} className="p-4">
          <h3 className="font-semibold">{p.name}</h3>
          <p className="text-sm text-slate-500">
            {p.condition} • Last visit: {p.lastVisit}
          </p>
        </Card>
      ))}
    </div>
  );
}
