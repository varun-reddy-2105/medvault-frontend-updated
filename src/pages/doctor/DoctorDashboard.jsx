import React, { useEffect, useState } from "react";
import DoctorLayout from "../../layouts/DoctorLayout";
import api from "../../api/axios";
import MetricCard from "../../components/ui/MetricCard";
import { Calendar, Users, FileText } from "lucide-react";

export default function DoctorDashboard() {
  const [stats, setStats] = useState({
    todayAppointments: 0,
    totalPatients: 0,
    completedConsultations: 0,
  });

  useEffect(() => {
    api.get("/doctor/dashboard").then(res => setStats(res.data));
  }, []);

  return (
    <DoctorLayout>
      <h1 className="text-2xl font-bold mb-6">Doctor Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <MetricCard icon={Calendar} label="Today Appointments" value={stats.todayAppointments} />
        <MetricCard icon={Users} label="Total Patients" value={stats.totalPatients} />
        <MetricCard icon={FileText} label="Consultations Done" value={stats.completedConsultations} />
      </div>
    </DoctorLayout>
  );
}
