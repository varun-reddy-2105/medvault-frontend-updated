import { useState } from "react";
import bulkUploadService from "../../services/bulkUploadService";
import Card from "../../components/ui/Card";

export default function DoctorBulkUpload() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);

  const upload = async () => {
    const form = new FormData();
    form.append("file", file);
    const res = await bulkUploadService.uploadDoctors(form);
    setResult(res.data);
  };

  return (
    <Card className="max-w-lg">
      <h2 className="text-xl font-semibold mb-4">
        Bulk Upload Doctors
      </h2>

      <input type="file" onChange={e => setFile(e.target.files[0])} />

      <button
        onClick={upload}
        className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
      >
        Upload
      </button>

      {result && (
        <p className="mt-4 text-green-600">
          Uploaded: {result.successCount} doctors
        </p>
      )}
    </Card>
  );
}
