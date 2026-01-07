export default function BulkUploadCard() {
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border h-full">
      <h3 className="text-lg font-semibold mb-2">
        Bulk Doctor Upload
      </h3>

      <p className="text-sm text-gray-500 mb-4">
        Upload CSV/Excel to onboard doctors in bulk
      </p>

      <div className="border-dashed border-2 rounded-lg p-6 text-center">
        <p className="text-sm text-gray-500 mb-3">
          Drag & drop file here
        </p>
        <button className="px-4 py-2 text-sm bg-blue-600 text-white rounded-md">
          Browse Files
        </button>
      </div>
    </div>
  );
}
