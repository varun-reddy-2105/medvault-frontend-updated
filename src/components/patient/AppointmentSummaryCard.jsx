import Card from "../ui/Card";

export default function AppointmentSummaryCard({
  doctor,
  date,
  slot,
}) {
  return (
    <Card className="p-6 space-y-4">
      <h3 className="text-lg font-semibold">
        Appointment Summary
      </h3>

      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span>Doctor</span>
          <span className="font-medium">
            {doctor.name}
          </span>
        </div>

        <div className="flex justify-between">
          <span>Specialization</span>
          <span>{doctor.specialization}</span>
        </div>

        <div className="flex justify-between">
          <span>Date</span>
          <span>{date || "-"}</span>
        </div>

        <div className="flex justify-between">
          <span>Time</span>
          <span>{slot || "-"}</span>
        </div>

        <hr />

        <div className="flex justify-between font-semibold">
          <span>Consultation Fee</span>
          <span>₹ {doctor.fee}</span>
        </div>
      </div>
    </Card>
  );
}
