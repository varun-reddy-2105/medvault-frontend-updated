import React, { useEffect, useState } from "react";
import DoctorLayout from "../../layouts/DoctorLayout";
import api from "../../api/axios";

export default function DoctorProfile() {
  const [profile, setProfile] = useState({});

  useEffect(() => {
    api.get("/doctor/profile").then(res => setProfile(res.data));
  }, []);

  const save = async () => {
    await api.put("/doctor/profile", profile);
    alert("Profile updated");
  };

  return (
    <DoctorLayout>
      <h1 className="text-2xl font-bold mb-4">Profile</h1>

      <div className="bg-white p-6 rounded-xl border shadow-sm space-y-4 max-w-xl">
        <input
          className="input"
          value={profile.fullName || ""}
          onChange={e => setProfile({ ...profile, fullName: e.target.value })}
        />
        <input className="input" value={profile.email || ""} disabled />
        <input
          className="input"
          value={profile.specialization || ""}
          onChange={e => setProfile({ ...profile, specialization: e.target.value })}
        />
        <button onClick={save} className="bg-blue-600 text-white px-4 py-2 rounded">
          Save
        </button>
      </div>
    </DoctorLayout>
  );
}
