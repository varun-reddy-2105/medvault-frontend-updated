import Card from "../../components/ui/Card";

const patients = [
  { id: 1, name: "Rahul Verma", email: "rahul@gmail.com", active: true },
  { id: 2, name: "Sneha Patel", email: "sneha@gmail.com", active: false },
];

export default function ManagePatients() {
  return (
    <Card className="p-6">
      <h2 className="text-xl font-semibold mb-4">Patients</h2>

      <table className="w-full">
        <thead className="border-b text-slate-500">
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {patients.map((p) => (
            <tr key={p.id} className="border-b">
              <td className="py-3">{p.name}</td>
              <td>{p.email}</td>
              <td>
                <span
                  className={`px-3 py-1 rounded-full text-sm ${
                    p.active
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {p.active ? "ACTIVE" : "DISABLED"}
                </span>
              </td>
              <td>
                <button className="text-blue-600">
                  {p.active ? "Deactivate" : "Activate"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}
