const uploadResults = [
  {
    id: 1,
    name: "Dr. Suresh Kumar",
    email: "suresh@gmail.com",
    status: "Success",
  },
  {
    id: 2,
    name: "Dr. Meera Joshi",
    email: "meera@gmail.com",
    status: "Failed",
    reason: "Duplicate email",
  },
];

export default function UploadResultTable() {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border mt-6">
      <h3 className="text-lg font-semibold mb-4">
        Bulk Upload Results
      </h3>

      <table className="w-full text-sm border">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2 text-left">Name</th>
            <th className="p-2 text-left">Email</th>
            <th className="p-2 text-left">Status</th>
            <th className="p-2 text-left">Remarks</th>
          </tr>
        </thead>
        <tbody>
          {uploadResults.map((row) => (
            <tr key={row.id} className="border-t">
              <td className="p-2">{row.name}</td>
              <td className="p-2">{row.email}</td>
              <td
                className={`p-2 font-medium ${
                  row.status === "Success"
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {row.status}
              </td>
              <td className="p-2 text-gray-500">
                {row.reason || "-"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
