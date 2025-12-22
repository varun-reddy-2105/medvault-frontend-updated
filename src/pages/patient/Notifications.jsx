import React, { useEffect, useState } from "react";
import api from "../../api/axios";

export default function Notifications() {
  const [list, setList] = useState([]);

  useEffect(() => {
    api.get("/notifications").then(res => setList(res.data));
  }, []);

  return list.map(n => (
    <div key={n.id} className="bg-white p-4 rounded-xl shadow">
      <p className="font-medium">{n.title}</p>
      <p className="text-sm text-slate-500">{n.message}</p>
    </div>
  ));
}
