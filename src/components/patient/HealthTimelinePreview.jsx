import Card from "../ui/Card";

export default function HealthTimelinePreview({ events = [] }) {
  return (
    <Card className="p-4 space-y-3">
      <h4 className="font-semibold">Health Timeline</h4>

      {events.length === 0 && (
        <p className="text-sm text-slate-500">
          No medical activity yet
        </p>
      )}

      {events.slice(0, 4).map((e, i) => (
        <div
          key={i}
          className="flex gap-3 text-sm"
        >
          <span className="w-2 h-2 mt-2 rounded-full bg-teal-600" />
          <div>
            <p className="font-medium">{e.title}</p>
            <p className="text-slate-500">
              {e.date}
            </p>
          </div>
        </div>
      ))}
    </Card>
  );
}
