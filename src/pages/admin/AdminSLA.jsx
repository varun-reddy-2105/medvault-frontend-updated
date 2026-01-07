import { useEffect, useState } from "react";
import { getSlaMetrics } from "../../services/adminService";

export default function AdminSLA() {
  const [sla, setSla] = useState([]);

  useEffect(() => {
    getSlaMetrics().then(setSla);
  }, []);

  return (
    <div>
      <h1 className="text-xl font-semibold mb-6">SLA Monitor</h1>

      {sla.map((s) => (
        <div
          key={s.id}
          className="bg-white border rounded-lg p-4 mb-4"
        >
          <p className="font-medium">{s.service}</p>
          <p className="text-sm text-slate-500">
            Avg Response: {s.responseTime} mins
          </p>
          <p
            className={`text-sm font-semibold ${
              s.breached ? "text-red-600" : "text-green-600"
            }`}
          >
            {s.breached ? "BREACHED" : "OK"}
          </p>
        </div>
      ))}
    </div>
  );
}
