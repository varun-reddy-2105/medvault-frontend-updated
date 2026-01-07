import Card from "../ui/Card";
import StatusBadge from "../ui/StatusBadge";

export default function DoctorCard({ doctor, onConsult }) {
  return (
    <Card className="overflow-hidden card-hover">
      {/* Doctor Image */}
      <div className="relative">
        <img
          src={doctor.image}
          alt={doctor.name}
          className="h-48 w-full object-cover"
        />

        {/* Verified badge */}
        <div className="absolute top-3 right-3">
          <StatusBadge status="VERIFIED" />
        </div>
      </div>

      {/* Doctor Info */}
      <div className="p-4 space-y-2">
        <h3 className="text-lg font-semibold">{doctor.name}</h3>

        <p className="text-sm text-slate-500">
          {doctor.specialization}
        </p>

        {/* Experience + Rating */}
        <div className="flex justify-between text-sm mt-2">
          <span className="text-slate-600">
            {doctor.experience}+ yrs experience
          </span>
          <span className="text-green-600 font-medium">
            ⭐ {doctor.rating}
          </span>
        </div>

        {/* Fee */}
        <div className="flex justify-between items-center mt-3">
          <span className="text-slate-700 font-medium">
            ₹ {doctor.fee} / consult
          </span>
        </div>

        {/* CTA */}
        <button
          onClick={onConsult}
          className="btn-primary w-full mt-4"
        >
          Consult Online
        </button>
      </div>
    </Card>
  );
}
