import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  CalendarDays,
  Clock,
  IndianRupee,
  CheckCircle,
} from "lucide-react";
import Card from "../../components/ui/Card";
import { getDoctorById } from "../../services/doctorService";

const slots = [
  "09:00 AM",
  "09:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "04:00 PM",
  "04:30 PM",
  "05:00 PM",
];

export default function BookAppointment() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [doctor, setDoctor] = useState(null);
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    getDoctorById(id).then(setDoctor);
  }, [id]);

  if (!doctor) return null;

  if (confirmed) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center h-full text-center"
      >
        <CheckCircle size={64} className="text-green-500 mb-4" />
        <h2 className="text-2xl font-semibold">
          Appointment Confirmed
        </h2>
        <p className="text-slate-500 mt-2">
          Your consultation with {doctor.name} is booked
        </p>

        <button
          onClick={() => navigate("/patient/dashboard")}
          className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700"
        >
          Go to Dashboard
        </button>
      </motion.div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* HEADER */}
      <div>
        <h1 className="text-3xl font-semibold">
          Book Appointment
        </h1>
        <p className="text-slate-500">
          Complete your booking in a few steps
        </p>
      </div>

      {/* DOCTOR SUMMARY */}
      <Card className="p-6 flex gap-6 items-center">
        <img
          src={`https://i.pravatar.cc/150?img=${doctor.id + 20}`}
          alt={doctor.name}
          className="w-24 h-24 rounded-full"
        />

        <div className="flex-1">
          <h3 className="text-xl font-semibold">
            {doctor.name}
          </h3>
          <p className="text-slate-500">
            {doctor.specialization} • {doctor.experience} yrs
          </p>
        </div>

        <div className="text-right">
          <p className="text-slate-500 text-sm">
            Consultation Fee
          </p>
          <p className="text-2xl font-semibold flex items-center gap-1">
            <IndianRupee size={18} />
            {doctor.fee}
          </p>
        </div>
      </Card>

      {/* DATE PICKER */}
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <CalendarDays />
          <h3 className="text-lg font-semibold">
            Select Date
          </h3>
        </div>

        <input
          type="date"
          className="border rounded-xl px-4 py-3 w-full"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </Card>

      {/* SLOT PICKER */}
      {date && (
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <Clock />
            <h3 className="text-lg font-semibold">
              Select Time Slot
            </h3>
          </div>

          <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
            {slots.map((s) => (
              <button
                key={s}
                onClick={() => setSlot(s)}
                className={`px-4 py-2 rounded-xl border transition ${
                  slot === s
                    ? "bg-blue-600 text-white border-blue-600"
                    : "hover:bg-slate-100"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </Card>
      )}

      {/* CONFIRM */}
      {date && slot && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="p-6 flex justify-between items-center">
            <div>
              <p className="text-slate-500">
                Appointment Summary
              </p>
              <p className="font-medium">
                {date} • {slot}
              </p>
            </div>

            <button
              onClick={() => setConfirmed(true)}
              className="px-6 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700"
            >
              Confirm Booking
            </button>
          </Card>
        </motion.div>
      )}
    </div>
  );
}
