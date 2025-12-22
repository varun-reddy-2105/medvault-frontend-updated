import React, { useEffect, useState } from "react";
import api from "../../api/axios";

export default function PatientHistory() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    api.get("/patient/history").then(res => setHistory(res.data));
  }, []);

  return (
    <ul className="space-y-2">
      {history.map(h => (
        <li key={h.id} className="bg-white p-3 rounded-lg">
          {h.summary}
        </li>
      ))}
    </ul>
  );
}
