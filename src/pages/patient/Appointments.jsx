import React, { useEffect, useState } from "react";
import api from "../../api/axios";
import StatusBadge from "../../components/ui/StatusBadge";

export default function Appointments() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    api.get("/patient/appointments").then(res => setAppointments(res.data));
  }, []);

  return (
    <div className="space-y-3">
      {appointments.map(a => (
        <div key={a.id} className="bg-white p-4 rounded-xl shadow flex justify-between">
          <div>
            <h3 className="font-semibold">{a.doctorName}</h3>
            <p className="text-sm text-slate-500">{a.date} • {a.time}</p>
          </div>
          <StatusBadge status={a.status} />
        </div>
      ))}
    </div>
  );
}
