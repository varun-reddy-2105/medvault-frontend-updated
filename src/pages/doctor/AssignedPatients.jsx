import React, { useEffect, useState } from "react";
import DoctorLayout from "../../layouts/DoctorLayout";
import api from "../../api/axios";

export default function AssignedPatients() {
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    api.get("/doctor/patients").then(res => setPatients(res.data));
  }, []);

  return (
    <DoctorLayout>
      <h1 className="text-2xl font-bold mb-4">My Patients</h1>

      <div className="grid gap-4 md:grid-cols-2">
        {patients.map(p => (
          <div key={p.id} className="bg-white p-4 rounded-xl border shadow-sm">
            <h3 className="font-semibold">{p.fullName}</h3>
            <p className="text-sm text-slate-500">{p.email}</p>
            <p className="text-xs text-slate-400">Age: {p.age}</p>
          </div>
        ))}
      </div>
    </DoctorLayout>
  );
}
