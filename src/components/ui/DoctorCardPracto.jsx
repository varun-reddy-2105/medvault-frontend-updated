import React from "react";
import { Star, Calendar } from "lucide-react";
import PrimaryButton from "./PrimaryButton";
import { useNavigate } from "react-router-dom";

export default function DoctorCardPracto({ doctor }) {
  const navigate = useNavigate();

  if (!doctor) return null;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 hover:shadow-md transition flex flex-col justify-between">
      <div>
        <h3 className="text-lg font-semibold text-slate-900">
          Dr. {doctor.fullName}
        </h3>

        <p className="text-sm text-blue-600 font-medium">
          {doctor.specialization}
        </p>

        <p className="text-xs text-slate-500 mt-1">
          {doctor.experienceYears} years experience
        </p>

        <div className="flex items-center gap-1 mt-2 text-yellow-500">
          <Star size={14} fill="currentColor" />
          <span className="text-sm font-medium">4.8</span>
        </div>

        <p className="text-sm mt-2">
          Fee: <span className="font-semibold">₹{doctor.fee}</span>
        </p>

        <p className="text-xs text-slate-500">
          {doctor.hospitalName}
        </p>
      </div>

      <PrimaryButton
        className="mt-4 flex items-center justify-center gap-2"
        onClick={() =>
          navigate(`/patient/book-appointment/${doctor.id}`)
        }
      >
        <Calendar size={16} />
        Book Appointment
      </PrimaryButton>
    </div>
  );
}
