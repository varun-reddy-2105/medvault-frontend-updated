export default function Skeleton({ count = 3 }) {
  return (
    <div className="space-y-4">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="h-24 bg-gray-100 rounded-xl animate-pulse"
        />
      ))}
    </div>
  );
}
