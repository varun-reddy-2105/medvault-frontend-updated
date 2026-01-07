import Card from "../ui/Card";

export default function PrescriptionTemplateCard({
  prescription,
  setPrescription,
}) {
  return (
    <Card className="p-4 space-y-3">
      <h4 className="font-semibold">Prescription</h4>

      <textarea
        className="w-full border rounded-lg p-2 text-sm"
        rows="5"
        placeholder="Medicines, dosage, instructions..."
        value={prescription}
        onChange={(e) => setPrescription(e.target.value)}
      />
    </Card>
  );
}
