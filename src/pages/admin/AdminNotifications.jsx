export default function AdminNotifications() {
  return (
    <div>
      <h1 className="text-2xl font-semibold mb-2">Admin Notifications</h1>
      <p className="text-slate-500 mb-6">
        System alerts, verification updates, and critical events
      </p>

      <div className="space-y-4">
        <div className="bg-white p-4 rounded-xl shadow">
          Doctor registration awaiting approval
        </div>
        <div className="bg-white p-4 rounded-xl shadow">
          New appointment booked (high traffic hour)
        </div>
        <div className="bg-white p-4 rounded-xl shadow">
          Payment processed successfully
        </div>
      </div>
    </div>
  );
}
