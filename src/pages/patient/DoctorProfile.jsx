import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../api/axios";
import PrimaryButton from "../../components/ui/PrimaryButton";

export default function DoctorProfile() {
  const { id } = useParams();
  const [doctor, setDoctor] = useState(null);

  useEffect(() => {
    api.get(`/patient/doctors/${id}`).then(res => setDoctor(res.data));
  }, [id]);

  if (!doctor) return null;

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h1 className="text-2xl font-bold">{doctor.fullName}</h1>
      <p className="text-slate-500">{doctor.specialization}</p>
      <p className="mt-2">Experience: {doctor.experience} yrs</p>

      <PrimaryButton
        className="mt-4"
        onClick={() => window.location.href = `/patient/book/${doctor.id}`}
      >
        Book Appointment
      </PrimaryButton>
    </div>
  );
}
