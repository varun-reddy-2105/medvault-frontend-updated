import React, { useEffect, useState } from "react";
import api from "../../api/axios";
import DoctorCard from "../../components/appointments/DoctorCardPracto";
import CategoryChips from "../../components/appointments/CategoryChips";

export default function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [categories, setCategories] = useState(["All"]);
  const [active, setActive] = useState("All");
  const [loading, setLoading] = useState(true);

  const loadDoctors = async () => {
    try {
      const res = await api.get("/patient/doctors");
      setDoctors(res.data);

      // build categories dynamically
      const specs = [
        "All",
        ...new Set(res.data.map((d) => d.specialization)),
      ];
      setCategories(specs);
    } catch (err) {
      console.error("Failed to load doctors", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDoctors();
  }, []);

  const filteredDoctors =
    active === "All"
      ? doctors
      : doctors.filter((d) => d.specialization === active);

  if (loading) {
    return <p className="text-center text-slate-400 mt-10">Loading doctors...</p>;
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900 mb-4">
        Consult a Doctor
      </h1>

      <CategoryChips
        categories={categories}
        active={active}
        onChange={setActive}
      />

      <div className="grid gap-4 mt-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredDoctors.length === 0 ? (
          <p className="text-slate-400">No doctors found.</p>
        ) : (
          filteredDoctors.map((doctor) => (
            <DoctorCard
              key={doctor.id}
              doctor={doctor}
              onSelect={() =>
                (window.location.href = `/patient/book-appointment/${doctor.id}`)
              }
            />
          ))
        )}
      </div>
    </div>
  );
}
