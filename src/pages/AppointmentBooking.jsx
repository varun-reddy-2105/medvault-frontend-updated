import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { openRazorpay } from "../payments/Razorpay";

export default function AppointmentBooking() {
  const { doctorId } = useParams();
  const navigate = useNavigate();

  const [doctor, setDoctor] = useState({
    id: doctorId,
    fullName: "Doctor",
    fee: 500,
  });

  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [reason, setReason] = useState("");
  const [loading, setLoading] = useState(false);

  const handlePayment = () => {
    if (!date || !time || !reason) {
      alert("Please fill all appointment details");
      return;
    }

    const appointmentDraft = {
      date,
      time,
      reason,
    };

    openRazorpay({
      amount: doctor.fee,
      doctor,

      onSuccess: async (payment) => {
        try {
          setLoading(true);

          await api.post("/patient/appointments", {
            doctorId: doctor.id,
            ...appointmentDraft,
            paymentId: payment.razorpay_payment_id,
          });

          alert("Appointment booked successfully");
          navigate("/patient/appointments");
        } catch (err) {
          console.error(err);
          alert("Appointment booking failed after payment");
        } finally {
          setLoading(false);
        }
      },

      onFailure: () => {
        alert("Payment cancelled");
      },
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-6">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6">
        <h1 className="text-2xl font-bold text-slate-900 mb-1">
          Book Appointment
        </h1>
        <p className="text-sm text-slate-500 mb-6">
          Consultation with Dr. {doctor.fullName}
        </p>

        <div className="space-y-4">
          <input
            type="date"
            className="w-full border p-3 rounded-lg"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          <input
            type="time"
            className="w-full border p-3 rounded-lg"
            value={time}
            onChange={(e) => setTime(e.target.value)}
          />

          <textarea
            className="w-full border p-3 rounded-lg"
            placeholder="Describe your problem"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          />

          <button
            onClick={handlePayment}
            disabled={loading}
            className="w-full bg-sky-600 hover:bg-sky-700 text-white py-3 rounded-xl font-semibold disabled:opacity-60"
          >
            {loading ? "Processing..." : `Pay ₹${doctor.fee} & Book`}
          </button>
        </div>
      </div>
    </div>
  );
}
