import React, { useEffect, useState } from "react";
import DashboardLayout from "../../components/ui/DashboardLayout";
import AnalyticsCard from "../../components/ui/AnalyticsCard";
import StatusBadge from "../../components/ui/StatusBadge";

// TEMP data (replace with /api/admin/appointments)
const appointments = [
  {
    id: "APT-1001",
    patient: "Rahul Verma",
    doctor: "Dr. Ananya Singh",
    specialization: "Cardiology",
    date: "2025-12-12",
    time: "10:30 AM",
    status: "PENDING",
  },
  {
    id: "APT-1002",
    patient: "Sneha Reddy",
    doctor: "Dr. Kiran Rao",
    specialization: "Dermatology",
    date: "2025-12-12",
    time: "11:00 AM",
    status: "COMPLETED",
  },
  {
    id: "APT-1003",
    patient: "Amit Sharma",
    doctor: "Dr. Sameer Patel",
    specialization: "Orthopedic",
    date: "2025-12-13",
    time: "12:15 PM",
    status: "ACCEPTED",
  },
];

export default function AdminAppointments() {
  const [loading, setLoading] = useState(false);

  return (
    <DashboardLayout
      title="Appointments"
      subtitle="Monitor, filter and manage all hospital appointments"
    >
      <AnalyticsCard title="All Appointments">
        {loading ? (
          <p className="text-sm text-gray-500">Loading appointments...</p>
        ) : appointments.length === 0 ? (
          <p className="text-sm text-gray-500 py-6 text-center">
            No appointments found
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="px-3 py-2 text-left">ID</th>
                  <th className="px-3 py-2 text-left">Patient</th>
                  <th className="px-3 py-2 text-left">Doctor</th>
                  <th className="px-3 py-2 text-left">Specialization</th>
                  <th className="px-3 py-2 text-left">Date</th>
                  <th className="px-3 py-2 text-left">Time</th>
                  <th className="px-3 py-2 text-left">Status</th>
                </tr>
              </thead>

              <tbody>
                {appointments.map((apt) => (
                  <tr
                    key={apt.id}
                    className="border-t hover:bg-gray-50"
                  >
                    <td className="px-3 py-2 font-medium">{apt.id}</td>
                    <td className="px-3 py-2">{apt.patient}</td>
                    <td className="px-3 py-2">{apt.doctor}</td>
                    <td className="px-3 py-2 text-blue-600">
                      {apt.specialization}
                    </td>
                    <td className="px-3 py-2">{apt.date}</td>
                    <td className="px-3 py-2">{apt.time}</td>
                    <td className="px-3 py-2">
                      <StatusBadge status={apt.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </AnalyticsCard>
    </DashboardLayout>
  );
}
