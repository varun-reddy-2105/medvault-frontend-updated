// src/pages/patient/chat/ChatList.jsx
import React, { useEffect, useState } from "react";
import DashboardLayout from "../../../components/ui/DashboardLayout";
import api from "../../../api/axios";
import { MessageCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function ChatList() {
  const [doctors, setDoctors] = useState([]);
  const navigate = useNavigate();

  const loadDoctors = async () => {
    try {
      const res = await api.get("/api/patient/doctors");
      setDoctors(res.data || []);
    } catch (err) {
      console.error("ChatList Load Error:", err);
    }
  };

  useEffect(() => {
    loadDoctors();
  }, []);

  return (
    <DashboardLayout
      title="Chat with Doctors"
      subtitle="Select a doctor to start or continue your conversation"
    >
      <div className="mt-6 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {doctors.map((doc) => (
          <div
            key={doc.id}
            className="p-5 bg-white rounded-xl shadow border flex items-center gap-4 cursor-pointer hover:bg-blue-50"
            onClick={() => navigate(`/patient/chat/${doc.id}`)}
          >
            <img
              src={doc.image || "/default-doctor.jpg"}
              alt={doc.fullName}
              className="w-14 h-14 rounded-full object-cover border"
            />

            <div className="flex-1">
              <p className="font-semibold">{doc.fullName}</p>
              <p className="text-sm text-gray-600">{doc.specialization}</p>
            </div>

            <MessageCircle className="text-blue-600" size={22} />
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}
