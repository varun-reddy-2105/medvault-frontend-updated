import Card from "../ui/Card";
import StatusBadge from "../ui/StatusBadge";

export default function AppointmentApprovalCard({
  appointment,
  onApprove,
  onReject,
}) {
  return (
    <Card className="p-4 space-y-3 card-hover">
      <div className="flex justify-between items-center">
        <h4 className="font-semibold">
          {appointment.patientName}
        </h4>
        <StatusBadge status={appointment.status} />
      </div>

      <p className="text-sm text-slate-500">
        {appointment.date} • {appointment.timeSlot}
      </p>

      {appointment.status === "PENDING" && (
        <div className="flex gap-3 mt-2">
          <button
            onClick={onApprove}
            className="btn-primary flex-1"
          >
            Approve
          </button>
          <button
            onClick={onReject}
            className="flex-1 border rounded-lg py-2 hover:bg-slate-100"
          >
            Reject
          </button>
        </div>
      )}
    </Card>
  );
}
