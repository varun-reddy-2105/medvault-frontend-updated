export default function EmergencyAlertCard() {
  return (
    <div className="bg-red-50 border border-red-300 rounded-xl p-5">
      <h3 className="text-lg font-semibold text-red-700">
        Emergency Assistance
      </h3>

      <p className="text-sm text-red-600 mt-1">
        If this is a medical emergency, seek immediate help.
      </p>

      <button className="mt-4 w-full py-2 bg-red-600 text-white rounded-md">
        Call Emergency Support
      </button>
    </div>
  );
}
