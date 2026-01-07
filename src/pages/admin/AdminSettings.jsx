export default function AdminSettings() {
  return (
    <div>
      <h1 className="text-2xl font-semibold mb-2">System Settings</h1>
      <p className="text-slate-500 mb-6">
        Configure platform-wide preferences
      </p>

      <div className="bg-white rounded-xl shadow p-6 space-y-4">
        <div>
          <label className="font-medium">Max appointments per doctor</label>
          <input
            type="number"
            defaultValue={20}
            className="block mt-2 border rounded px-3 py-2"
          />
        </div>

        <button className="bg-blue-600 text-white px-6 py-2 rounded">
          Save Settings
        </button>
      </div>
    </div>
  );
}
