import { useEffect, useState } from "react";
import {
  Calendar,
  Clock,
  Hospital,
  Video,
} from "lucide-react";
import Card from "../../components/ui/Card";
import StatusBadge from "../../components/ui/StatusBadge";

/* ===================== DUMMY DATA ===================== */

const UPCOMING = [
  {
    id: 1,
    doctor: "Dr. Rajesh Kumar",
    specialization: "Cardiologist",
    date: "30 Dec 2025",
    time: "10:00 AM",
    mode: "ONLINE",
    status: "CONFIRMED",
  },
  {
    id: 2,
    doctor: "Dr. Anita Sharma",
    specialization: "Dermatologist",
    date: "2 Jan 2026",
    time: "4:30 PM",
    mode: "CLINIC",
    status: "PENDING",
  },
];

const PAST = [
  {
    id: 3,
    doctor: "Dr. Arjun Mehta",
    specialization: "Orthopedic",
    date: "15 Dec 2025",
    time: "11:00 AM",
    mode: "CLINIC",
    status: "COMPLETED",
  },
];

/* ===================== COMPONENT ===================== */

export default function PatientAppointments() {
  const [tab, setTab] = useState("UPCOMING");
  const [upcoming, setUpcoming] = useState([]);
  const [past, setPast] = useState([]);

  useEffect(() => {
    // 🔥 Later replace with backend APIs
    setUpcoming(UPCOMING);
    setPast(PAST);
  }, []);

  return (
    <div className="space-y-8">
      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-semibold">
          My Appointments
        </h1>
        <p className="text-slate-500">
          Manage your consultations and history
        </p>
      </div>

      {/* TABS */}
      <div className="flex gap-4">
        <Tab
          active={tab === "UPCOMING"}
          onClick={() => setTab("UPCOMING")}
        >
          Upcoming
        </Tab>
        <Tab
          active={tab === "PAST"}
          onClick={() => setTab("PAST")}
        >
          Past
        </Tab>
      </div>

      {/* LIST */}
      <div className="space-y-4">
        {tab === "UPCOMING" &&
          (upcoming.length ? (
            upcoming.map((a) => (
              <AppointmentCard
                key={a.id}
                appointment={a}
                cancellable
              />
            ))
          ) : (
            <EmptyState text="No upcoming appointments" />
          ))}

        {tab === "PAST" &&
          (past.length ? (
            past.map((a) => (
              <AppointmentCard
                key={a.id}
                appointment={a}
              />
            ))
          ) : (
            <EmptyState text="No past appointments" />
          ))}
      </div>
    </div>
  );
}

/* ===================== SUB COMPONENTS ===================== */

function Tab({ children, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`px-5 py-2 rounded-full font-medium transition ${
        active
          ? "bg-blue-600 text-white"
          : "bg-slate-100 hover:bg-slate-200"
      }`}
    >
      {children}
    </button>
  );
}

function AppointmentCard({ appointment, cancellable }) {
  return (
    <Card className="p-6 flex justify-between items-center hover:shadow-md transition">
      {/* LEFT */}
      <div className="space-y-1">
        <h3 className="font-semibold">
          {appointment.doctor}
        </h3>
        <p className="text-sm text-slate-500">
          {appointment.specialization}
        </p>

        <div className="flex items-center gap-4 text-sm text-slate-600 mt-2">
          <span className="flex items-center gap-1">
            <Calendar size={14} />
            {appointment.date}
          </span>
          <span className="flex items-center gap-1">
            <Clock size={14} />
            {appointment.time}
          </span>
          <span className="flex items-center gap-1">
            {appointment.mode === "ONLINE" ? (
              <>
                <Video size={14} /> Online
              </>
            ) : (
              <>
                <Hospital size={14} /> Clinic
              </>
            )}
          </span>
        </div>
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-4">
        <StatusBadge status={appointment.status} />

        {cancellable && (
          <button className="px-4 py-2 rounded-lg text-sm bg-red-100 text-red-600 hover:bg-red-200">
            Cancel
          </button>
        )}
      </div>
    </Card>
  );
}

function EmptyState({ text }) {
  return (
    <Card className="p-10 text-center text-slate-500">
      {text}
    </Card>
  );
}
