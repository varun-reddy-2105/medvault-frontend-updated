export default function AdminPayments() {
  return (
    <div>
      <h1 className="text-2xl font-semibold mb-2">Payments Overview</h1>
      <p className="text-slate-500 mb-6">
        Monitor platform transactions and revenue
      </p>

      <div className="bg-white rounded-xl shadow p-6">
        <p>Total Revenue Today: ₹12,450</p>
        <p className="text-slate-500 text-sm mt-1">
          Dummy payment gateway data
        </p>
      </div>
    </div>
  );
}
