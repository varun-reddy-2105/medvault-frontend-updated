import { useEffect, useState } from "react";

export default function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // TEMP MOCK DATA (replace with API later)
  useEffect(() => {
    const mockDoctors = [
      {
        id: 1,
        name: "Dr. Ananya Sharma",
        specialization: "Cardiologist",
        hospital: "Apollo Hospital",
      },
      {
        id: 2,
        name: "Dr. Rohan Mehta",
        specialization: "Orthopedic",
        hospital: "Fortis Hospital",
      },
      {
        id: 3,
        name: "Dr. Priya Verma",
        specialization: "Dermatologist",
        hospital: "Manipal Hospital",
      },
    ];

    setTimeout(() => {
      setDoctors(mockDoctors);
      setLoading(false);
    }, 500);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">Loading doctors...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-500">{error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Doctors</h1>
        <p className="text-gray-600">
          Find and connect with trusted medical professionals
        </p>
      </div>

      {/* DOCTORS GRID */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {doctors.map((doctor) => (
          <div
            key={doctor.id}
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition"
          >
            <h2 className="text-xl font-semibold text-gray-800">
              {doctor.name}
            </h2>

            <p className="text-blue-600 font-medium mt-1">
              {doctor.specialization}
            </p>

            <p className="text-gray-500 mt-2">
              {doctor.hospital}
            </p>

            <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition">
              View Profile
            </button>
          </div>
        ))}
      </div>

    </div>
  );
}
