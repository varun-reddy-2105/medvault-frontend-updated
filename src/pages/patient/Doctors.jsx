import React, { useEffect, useState } from "react";
import api from "../../api/axios";
import DoctorCardPracto from "../../components/ui/DoctorCardPracto";


export default function Doctors() {
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    api.get("/patient/doctors").then(res => setDoctors(res.data));
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {doctors.map(d => (
        <DoctorCardPracto key={d.id} doctor={d} />
      ))}
    </div>
  );
}
