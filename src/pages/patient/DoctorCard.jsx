export default function DoctorCard({ doctor }) {
  return (
    <div className="rounded-2xl border p-6 hover:shadow-lg transition">
      <img
        src={`https://i.pravatar.cc/150?img=${doctor.id + 10}`}
        alt={doctor.name}
        className="w-20 h-20 rounded-full mb-4"
      />

      <h3 className="font-semibold">
        {doctor.name}
      </h3>
      <p className="text-sm text-slate-500">
        {doctor.specialization}
      </p>
      <p className="text-sm text-slate-500">
        {doctor.experience} yrs experience
      </p>

      <div className="flex justify-between items-center mt-4">
        <span className="font-medium">
          ₹{doctor.fee}
        </span>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          Consult
        </button>
      </div>
    </div>
  );
}
