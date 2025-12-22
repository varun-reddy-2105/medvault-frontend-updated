import React, { useEffect, useState } from "react";
import api from "../../api/axios";

export default function MyRecords() {
  const [records, setRecords] = useState([]);

  useEffect(() => {
    api.get("/patient/records").then(res => setRecords(res.data));
  }, []);

  return (
    <div className="space-y-3">
      {records.map(r => (
        <div key={r.id} className="bg-white p-4 rounded-xl shadow">
          <p className="font-semibold">{r.doctorName}</p>
          <p className="text-sm text-slate-500">{r.date}</p>
          <a href={r.fileUrl} className="text-blue-600 text-sm">Download</a>
        </div>
      ))}
    </div>
  );
}
