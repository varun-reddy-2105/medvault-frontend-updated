import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

import { Stethoscope, Users, FileText, Timer } from "lucide-react";
import DashboardLayout from "../../components/ui/DashboardLayout";
import MetricCard from "../../components/ui/MetricCard";
import AnalyticsCard from "../../components/ui/AnalyticsCard";
import StatusBadge from "../../components/ui/StatusBadge";
import PrimaryButton from "../../components/ui/PrimaryButton";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  // 🔁 TEMP DATA (replace with /api/admin/stats)
  const stats = {
    doctors: 8,
    patients: 27,
    appointments: 42,
    avgWait: "12 min",
  };

  const appointmentsTrend = [
    { month: "Jan", value: 10 },
    { month: "Feb", value: 15 },
    { month: "Mar", value: 22 },
    { month: "Apr", value: 30 },
    { month: "May", value: 28 },
    { month: "Jun", value: 35 },
  ];

  const specializationBreakdown = [
    { name: "General", value: 12 },
    { name: "Cardiology", value: 6 },
    { name: "Dermatology", value: 4 },
    { name: "Pediatrics", value: 5 },
  ];

  const recentAppointments = [
    {
      id: "APT-1042",
      patient: "Rahul Verma",
      doctor: "Dr. Ananya Singh",
      type: "Consultation",
      status: "PENDING",
      time: "10 min ago",
    },
    {
      id: "APT-1041",
      patient: "Sneha Iyer",
      doctor: "Dr. Rohan Das",
      type: "Consultation",
      status: "COMPLETED",
      time: "30 min ago",
    },
  ];

  return (
    <DashboardLayout
      title="Admin Dashboard"
      subtitle="Monitor doctors, patients, and medical operations in real time"
      actions={
        <PrimaryButton onClick={() => navigate("/admin/add-doctor")}>
          + Add Doctor
        </PrimaryButton>
      }
    >
      {/* METRICS */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-6">
        <MetricCard icon={Stethoscope} label="Doctors" value={stats.doctors} />
        <MetricCard icon={Users} label="Patients" value={stats.patients} />
        <MetricCard icon={FileText} label="Appointments" value={stats.appointments} />
        <MetricCard icon={Timer} label="Avg Wait Time" value={stats.avgWait} />
      </div>

      {/* CHARTS */}
      <div className="grid gap-4 lg:grid-cols-3 mb-6">
        <AnalyticsCard title="Appointment Volume" className="lg:col-span-2">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={appointmentsTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#2563EB"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </AnalyticsCard>

        <AnalyticsCard title="Doctor Specializations">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={specializationBreakdown}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#22C55E" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </AnalyticsCard>
      </div>

      {/* RECENT APPOINTMENTS */}
      <AnalyticsCard title="Recent Appointments">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="px-3 py-2 text-left">ID</th>
              <th className="px-3 py-2 text-left">Patient</th>
              <th className="px-3 py-2 text-left">Doctor</th>
              <th className="px-3 py-2 text-left">Type</th>
              <th className="px-3 py-2 text-left">Status</th>
              <th className="px-3 py-2 text-left">Time</th>
            </tr>
          </thead>
          <tbody>
            {recentAppointments.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center py-6 text-gray-500">
                  No recent appointments
                </td>
              </tr>
            ) : (
              recentAppointments.map((item) => (
                <tr key={item.id} className="border-t">
                  <td className="px-3 py-2">{item.id}</td>
                  <td className="px-3 py-2">{item.patient}</td>
                  <td className="px-3 py-2">{item.doctor}</td>
                  <td className="px-3 py-2">{item.type}</td>
                  <td className="px-3 py-2">
                    <StatusBadge status={item.status} />
                  </td>
                  <td className="px-3 py-2 text-gray-500">{item.time}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </AnalyticsCard>
    </DashboardLayout>
  );
}
