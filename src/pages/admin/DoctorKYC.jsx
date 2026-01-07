export default function DoctorKYC() {
  return (
    <div>
      <h1 className="text-2xl font-semibold mb-2">Doctor KYC Verification</h1>
      <p className="text-slate-500 mb-6">
        Review and verify doctor credentials
      </p>

      <div className="bg-white rounded-xl shadow p-6">
        <p>Dr. John Smith</p>
        <p className="text-slate-500 text-sm">License ID: DOC-89231</p>

        <div className="mt-4 flex gap-3">
          <button className="bg-green-600 text-white px-4 py-2 rounded">
            Approve
          </button>
          <button className="bg-red-600 text-white px-4 py-2 rounded">
            Reject
          </button>
        </div>
      </div>
    </div>
  );
}
