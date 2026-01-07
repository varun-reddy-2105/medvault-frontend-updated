import Card from "../../components/ui/Card";

const payments = [
  {
    id: 1,
    amount: 500,
    doctor: "Dr. Rajesh Kumar",
    date: "30 Dec 2025",
    status: "Success",
  },
  {
    id: 2,
    amount: 400,
    doctor: "Dr. Anita Sharma",
    date: "02 Jan 2026",
    status: "Success",
  },
];

export default function PaymentHistory() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Payment History</h1>
      <p className="text-slate-500">
        All your completed transactions
      </p>

      {payments.map((p) => (
        <Card
          key={p.id}
          className="p-4 flex justify-between items-center"
        >
          <div>
            <p className="font-medium">{p.doctor}</p>
            <p className="text-sm text-slate-500">
              {p.date}
            </p>
          </div>

          <div className="text-right">
            <p className="font-semibold">₹ {p.amount}</p>
            <span className="text-green-600 text-sm">
              {p.status}
            </span>
          </div>
        </Card>
      ))}
    </div>
  );
}
