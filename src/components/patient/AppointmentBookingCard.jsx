import Card from "../ui/Card";
import TimeSlotPicker from "./TimeSlotPicker";

export default function AppointmentBookingCard({
  doctor,
  date,
  setDate,
  slot,
  setSlot,
}) {
  return (
    <Card className="p-6 space-y-4">
      <h3 className="text-lg font-semibold">
        Book Appointment
      </h3>

      {/* Doctor Info */}
      <div className="flex gap-4 items-center">
        <img
          src={doctor.image}
          className="w-16 h-16 rounded-full object-cover"
        />
        <div>
          <h4 className="font-medium">{doctor.name}</h4>
          <p className="text-sm text-slate-500">
            {doctor.specialization}
          </p>
        </div>
      </div>

      {/* Date */}
      <div>
        <label className="text-sm text-slate-600">
          Select Date
        </label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full border rounded-lg p-2 mt-1"
        />
      </div>

      {/* Time Slots */}
      <div>
        <label className="text-sm text-slate-600">
          Select Time Slot
        </label>
        <TimeSlotPicker value={slot} onChange={setSlot} />
      </div>
    </Card>
  );
}
