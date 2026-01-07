import PatientMiniCard from "./PatientMiniCard";

export default function FollowUpCard() {
  const followUp = {
    nextVisit: "30 Jan 2026",
    notes: "Monitor BP, adjust dosage if needed",
    patient: {
      name: "Sneha Iyer",
      age: 35,
      gender: "Female",
      type: "Follow-up",
      avatar: "https://i.pravatar.cc/150?img=47",
    },
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border space-y-4">
      <h3 className="text-lg font-semibold">
        Upcoming Follow-Up
      </h3>

      <PatientMiniCard patient={followUp.patient} />

      <div className="text-sm">
        <p className="text-gray-500">Next Visit</p>
        <p className="font-medium">{followUp.nextVisit}</p>
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-sm">
        <p className="font-medium text-yellow-800">
          Clinical Notes
        </p>
        <p className="text-yellow-700 mt-1">
          {followUp.notes}
        </p>
      </div>

      <button className="w-full mt-2 py-2 rounded-md bg-blue-600 text-white">
        Open Patient Record
      </button>
    </div>
  );
}
