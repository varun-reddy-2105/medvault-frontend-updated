export default function TimeSlotPicker({ value, onChange }) {
  const slots = [
    "09:00 AM",
    "10:00 AM",
    "11:00 AM",
    "02:00 PM",
    "03:00 PM",
    "04:00 PM",
  ];

  return (
    <div className="grid grid-cols-3 gap-3 mt-2">
      {slots.map((slot) => (
        <button
          key={slot}
          onClick={() => onChange(slot)}
          className={`p-2 rounded-lg border text-sm transition ${
            value === slot
              ? "bg-teal-600 text-white border-teal-600"
              : "hover:bg-slate-100"
          }`}
        >
          {slot}
        </button>
      ))}
    </div>
  );
}
