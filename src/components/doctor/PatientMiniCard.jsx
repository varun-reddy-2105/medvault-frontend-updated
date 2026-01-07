import Card from "../ui/Card";

export default function PatientMiniCard({ patient }) {
  return (
    <Card className="p-3 flex items-center gap-3">
      <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center font-semibold">
        {patient.name?.charAt(0)}
      </div>
      <div>
        <p className="font-medium text-sm">{patient.name}</p>
        <p className="text-xs text-slate-500">
          {patient.age} yrs • {patient.gender}
        </p>
      </div>
    </Card>
  );
}
