import Card from "../../components/ui/Card";

export default function Prescriptions() {
  const prescriptions = [
    { id: 1, patient: "Ravi Kumar", date: "12 Sep 2025" },
  ];

  return (
    <div className="space-y-4">
      {prescriptions.map((p) => (
        <Card key={p.id} className="p-4">
          <p className="font-medium">{p.patient}</p>
          <p className="text-sm text-slate-500">
            Issued on {p.date}
          </p>
        </Card>
      ))}
    </div>
  );
}
