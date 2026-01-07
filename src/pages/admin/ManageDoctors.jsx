import Card from "../../components/ui/Card";

const doctors = [
  {
    id: 1,
    name: "Dr. Rajesh Kumar",
    specialization: "Cardiology",
    status: "APPROVED",
    experience: 12,
  },
  {
    id: 2,
    name: "Dr. Anita Sharma",
    specialization: "Dermatology",
    status: "PENDING",
    experience: 8,
  },
];

export default function ManageDoctors() {
  return (
    <Card className="p-6">
      <h2 className="text-xl font-semibold mb-4">Doctors</h2>

      <table className="w-full border-collapse">
        <thead>
          <tr className="text-left text-slate-500 border-b">
            <th>Name</th>
            <th>Specialization</th>
            <th>Experience</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {doctors.map((d) => (
            <tr key={d.id} className="border-b">
              <td className="py-3 font-medium">{d.name}</td>
              <td>{d.specialization}</td>
              <td>{d.experience} yrs</td>
              <td>
                <span
                  className={`px-3 py-1 rounded-full text-sm ${
                    d.status === "APPROVED"
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {d.status}
                </span>
              </td>
              <td>
                {d.status === "PENDING" && (
                  <button className="text-blue-600 mr-3">
                    Approve
                  </button>
                )}
                <button className="text-red-600">
                  Disable
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}
