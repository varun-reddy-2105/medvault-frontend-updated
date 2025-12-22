import React from "react";
import { useNavigate } from "react-router-dom";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="relative h-screen w-screen overflow-hidden">

      {/* Background Image */}
      <img
        src="/med-bg.jpg"
        alt="MedVault Hero"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Blue Overlay */}
      <div className="absolute inset-0 bg-blue-900/70 backdrop-blur-[2px]" />

      {/* Hero Content */}
      <div className="relative z-10 h-full flex flex-col justify-center px-16 text-white">

        {/* Small Title */}
        <p className="text-sm tracking-[0.35em] text-blue-200 font-semibold mb-4">
          MEDVAULT • HEALTH RECORD PLATFORM
        </p>

        {/* Main Heading */}
        <h1 className="text-6xl font-extrabold leading-[1.15] max-w-4xl drop-shadow-2xl mb-8">
          Secure Medical Records,
          <br />
          Designed for Modern
          <br />
          Hospitals.
        </h1>

        {/* Subtext */}
        <p className="text-lg text-blue-100/90 max-w-2xl leading-relaxed mb-10">
          Centralize patient records, appointments, and prescriptions with
          enterprise-grade security and a dashboard built for admins, doctors,
          and patients.
        </p>

        {/* Buttons */}
        <div className="flex gap-6">
          <button
            onClick={() => navigate("/auth")}
            className="px-8 py-4 bg-white text-blue-800 text-lg font-semibold rounded-xl shadow-lg hover:bg-gray-100 transition"
          >
            Login / Register
          </button>

          <button
            className="px-8 py-4 border-2 border-blue-100 text-blue-100 text-lg font-semibold rounded-xl hover:bg-white/20 transition"
          >
            Learn More
          </button>
        </div>

      </div>
    </div>
  );
}

