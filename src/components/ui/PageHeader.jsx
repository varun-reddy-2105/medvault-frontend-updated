export default function PageHeader({ title, backAction }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      {backAction && (
        <button onClick={backAction} className="text-blue-600">
          ← Back
        </button>
      )}
      <h2 className="text-xl font-semibold">{title}</h2>
    </div>
  );
}
