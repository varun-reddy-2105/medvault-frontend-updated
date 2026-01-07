export default function Table({ columns, data }) {
  return (
    <div className="overflow-x-auto bg-white rounded-xl border">
      <table className="min-w-full">
        <thead className="bg-gray-50">
          <tr>
            {columns.map(c => (
              <th key={c} className="text-left p-3 text-sm text-gray-500">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={i} className="border-t">
              {Object.values(row).map((v, j) => (
                <td key={j} className="p-3">{v}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
