export default function SLAIndicator({ status }) {
  const color =
    status === "OK"
      ? "text-green-600"
      : status === "WARNING"
      ? "text-yellow-600"
      : "text-red-600";

  return (
    <span className={`text-sm font-medium ${color}`}>
      {status}
    </span>
  );
}
