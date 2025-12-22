// src/pages/patient/AppointmentDrawer.jsx
import React, { useState, useEffect } from "react";
import { X } from "lucide-react";
import api from "../../api/axios";

export default function AppointmentDrawer({ doctor, onClose, onBooked }) {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [reason, setReason] = useState("");
  const [slots, setSlots] = useState([]);

  // Generate slots (9 AM – 5 PM every 30 minutes)
  const generateSlots = () => {
    let arr = [];
    let start = 9;
    let end = 17;

    for (let h = start; h < end; h++) {
      arr.push(`${h}:00`);
      arr.push(`${h}:30`);
    }
    setSlots(arr);
  };

  useEffect(() => {
    generateSlots();
  }, []);

  const handleBook = async () => {
    if (!date || !time || !reason) return alert("Please fill all fields.");

    try {
      await api.post("/api/patient/appointments", {
        doctorId: doctor.id,
        date,
        time,
        reason,
      });

      onBooked();
    } catch (err) {
      console.error(err);
      alert("Booking failed");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-end z-50">
      <div className="w-full max-w-md h-full bg-white shadow-xl p-6 flex flex-col">
        
        {/* HEADER */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-xs text-gray-500">Booking with</p>
            <h2 className="text-lg font-semibold text-gray-900">
              {doctor.fullName}
            </h2>
            <p className="text-xs text-blue-600">{doctor.specialization}</p>
          </div>

          <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-100">
            <X size={18} />
          </button>
        </div>

        {/* FORM */}
        <div className="space-y-4 flex-1">
          
          {/* Date */}
          <div>
            <label className="text-xs text-gray-500 block mb-1">Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 text-sm"
            />
          </div>

          {/* Time */}
          <div>
            <label className="text-xs text-gray-500 block mb-1">Time</label>
            <select
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 text-sm"
            >
              <option value="">Select time</option>
              {slots.map((s, i) => (
                <option key={i} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          {/* Reason */}
          <div>
            <label className="text-xs text-gray-500 block mb-1">
              Reason / Symptoms
            </label>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 text-sm min-h-[80px]"
            />
          </div>
        </div>

        {/* BOOK BUTTON */}
        <button
          onClick={handleBook}
          className="mt-6 w-full py-3 text-sm font-semibold bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Confirm Booking
        </button>
      </div>
    </div>
  );
}
