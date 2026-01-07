import { motion } from "framer-motion";
import {
  CalendarCheck,
  FileText,
  CreditCard,
  Bell,
} from "lucide-react";
import Card from "../../components/ui/Card";

export default function PatientDashboard() {
  return (
    <div className="space-y-8">
      {/* HEADER */}
      <div>
        <h1 className="text-3xl font-semibold">
          Welcome back 👋
        </h1>
        <p className="text-slate-500">
          Your health at a glance
        </p>
      </div>

      {/* KPI CARDS */}
      <div className="grid md:grid-cols-4 gap-6">
        <Kpi
          title="Upcoming Appointments"
          value="2"
          icon={<CalendarCheck />}
          color="bg-blue-500"
        />
        <Kpi
          title="Prescriptions"
          value="6"
          icon={<FileText />}
          color="bg-teal-500"
        />
        <Kpi
          title="Payments Done"
          value="₹2,400"
          icon={<CreditCard />}
          color="bg-indigo-500"
        />
        <Kpi
          title="Notifications"
          value="3"
          icon={<Bell />}
          color="bg-amber-500"
        />
      </div>

      {/* UPCOMING APPOINTMENTS */}
      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">
          Upcoming Appointments
        </h2>

        <div className="space-y-4">
          <AppointmentCard
            doctor="Dr. Rajesh Kumar"
            specialization="Cardiologist"
            date="30 Dec 2025"
            time="10:00 AM"
            status="Confirmed"
          />
          <AppointmentCard
            doctor="Dr. Anita Sharma"
            specialization="Dermatologist"
            date="2 Jan 2026"
            time="4:30 PM"
            status="Pending"
          />
        </div>
      </Card>
    </div>
  );
}

/* ================= SUB COMPONENTS ================= */

function Kpi({ title, value, icon, color }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      className={`rounded-2xl p-6 text-white ${color}`}
    >
      <div className="flex justify-between items-center">
        <div>
          <p className="opacity-90">{title}</p>
          <h2 className="text-3xl font-bold">
            {value}
          </h2>
        </div>
        <div className="opacity-80">
          {icon}
        </div>
      </div>
    </motion.div>
  );
}

function AppointmentCard({
  doctor,
  specialization,
  date,
  time,
  status,
}) {
  return (
    <div className="flex justify-between items-center border rounded-xl p-4 hover:shadow transition">
      <div>
        <h3 className="font-medium">
          {doctor}
        </h3>
        <p className="text-sm text-slate-500">
          {specialization}
        </p>
        <p className="text-sm text-slate-500">
          {date} • {time}
        </p>
      </div>

      <span
        className={`px-4 py-1 rounded-full text-sm ${
          status === "Confirmed"
            ? "bg-green-100 text-green-700"
            : "bg-yellow-100 text-yellow-700"
        }`}
      >
        {status}
      </span>
    </div>
  );
}
