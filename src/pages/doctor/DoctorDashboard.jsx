import { motion } from "framer-motion";
import {
  Calendar,
  Users,
  Video,
  FileText,
  Clock,
  ArrowUpRight,
} from "lucide-react";

export default function DoctorDashboard() {
  return (
    <div className="space-y-8">
      {/* ================= HEADER ================= */}
      <div className="rounded-3xl bg-gradient-to-r from-indigo-600 to-blue-600 p-8 text-white shadow-lg">
        <h1 className="text-3xl font-semibold">
          Welcome back, Doctor 👋
        </h1>
        <p className="opacity-90 mt-1">
          Here’s your clinical overview for today
        </p>

        <div className="flex gap-4 mt-6">
          <button className="bg-white text-indigo-700 px-5 py-2 rounded-xl font-medium shadow">
            Start Consultation
          </button>
          <button className="border border-white/40 px-5 py-2 rounded-xl">
            View Schedule
          </button>
        </div>
      </div>

      {/* ================= KPIs ================= */}
      <div className="grid md:grid-cols-4 gap-6">
        <Kpi
          title="Today's Appointments"
          value="6"
          icon={<Calendar />}
        />
        <Kpi
          title="Waiting Patients"
          value="2"
          icon={<Clock />}
        />
        <Kpi
          title="Active Patients"
          value="38"
          icon={<Users />}
        />
        <Kpi
          title="Consultations Done"
          value="124"
          icon={<ArrowUpRight />}
        />
      </div>

      {/* ================= MAIN GRID ================= */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Live Queue */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow p-6">
          <h2 className="text-xl font-semibold mb-4">
            Live Appointment Queue
          </h2>

          <AppointmentCard
            name="Anita Sharma"
            time="10:00 AM"
            type="Online"
          />
          <AppointmentCard
            name="Rahul Verma"
            time="11:30 AM"
            type="In-clinic"
          />
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-xl font-semibold mb-4">
            Quick Actions
          </h2>

          <QuickAction icon={<FileText />} label="Write Prescription" />
          <QuickAction icon={<Users />} label="View Patients" />
          <QuickAction icon={<Calendar />} label="Manage Slots" />
          <QuickAction icon={<Video />} label="Video Setup" />
        </div>
      </div>
    </div>
  );
}

/* ================= COMPONENTS ================= */

function Kpi({ title, value, icon }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="bg-white rounded-2xl shadow p-6"
    >
      <div className="flex justify-between items-center">
        <p className="text-slate-500">{title}</p>
        <div className="text-indigo-600">{icon}</div>
      </div>
      <h2 className="text-3xl font-bold mt-2">{value}</h2>
    </motion.div>
  );
}

function AppointmentCard({ name, time, type }) {
  return (
    <motion.div
      whileHover={{ scale: 1.01 }}
      className="border rounded-xl p-4 mb-4 flex justify-between items-center"
    >
      <div>
        <p className="font-medium">{name}</p>
        <p className="text-sm text-slate-500">
          {time} • {type}
        </p>
      </div>

      <div className="flex gap-2">
        <button className="px-4 py-1 rounded-lg bg-indigo-600 text-white">
          Join
        </button>
        <button className="px-4 py-1 rounded-lg border">
          View
        </button>
      </div>
    </motion.div>
  );
}

function QuickAction({ icon, label }) {
  return (
    <button className="w-full flex items-center gap-3 border rounded-xl px-4 py-3 mb-3 hover:bg-slate-50">
      <span className="text-indigo-600">{icon}</span>
      <span className="font-medium">{label}</span>
    </button>
  );
}
