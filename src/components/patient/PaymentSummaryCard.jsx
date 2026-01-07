import Card from "../ui/Card";

export default function PaymentSummaryCard({ doctor, amount }) {
  return (
    <Card className="p-4 space-y-3">
      <h4 className="font-semibold">Order Summary</h4>

      <div className="text-sm space-y-1">
        <div className="flex justify-between">
          <span>Doctor</span>
          <span className="font-medium">{doctor?.name}</span>
        </div>

        <div className="flex justify-between">
          <span>Consultation</span>
          <span>Online</span>
        </div>

        <div className="flex justify-between">
          <span>Fee</span>
          <span>₹{amount}</span>
        </div>
      </div>

      <hr />

      <div className="flex justify-between font-semibold">
        <span>Total</span>
        <span>₹{amount}</span>
      </div>
    </Card>
  );
}
