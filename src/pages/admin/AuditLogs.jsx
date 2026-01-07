export default function AuditLogs() {
  return (
    <div>
      <h1 className="text-2xl font-semibold mb-2">Audit Logs</h1>
      <p className="text-slate-500 mb-6">
        Track all administrative actions
      </p>

      <div className="space-y-3">
        <div className="bg-white p-4 rounded-xl shadow">
          Admin approved Doctor (Dr. Smith)
        </div>
        <div className="bg-white p-4 rounded-xl shadow">
          Patient account deactivated
        </div>
        <div className="bg-white p-4 rounded-xl shadow">
          SLA threshold updated
        </div>
      </div>
    </div>
  );
}
