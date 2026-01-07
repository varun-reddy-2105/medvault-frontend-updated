import Card from "../ui/Card";
import StatusBadge from "../ui/StatusBadge";

export default function DoctorApprovalQueue({
  doctor,
  onApprove,
  onReject,
}) {
  return (
    <Card className="p-4 space-y-3 card-hover">
      <div className="flex justify-between items-center">
        <h4 className="font-semibold">{doctor.name}</h4>
        <StatusBadge status={doctor.status} />
      </div>

      <p className="text-sm text-slate-500">
        {doctor.specialization} • {doctor.experience} yrs
      </p>

      <p className="text-sm">
        License: {doctor.licenseNumber}
      </p>

      {doctor.status === "PENDING" && (
        <div className="flex gap-3">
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
