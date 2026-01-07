import { useEffect, useState } from "react";
import Card from "../../components/ui/Card";
import {
  getNotifications,
  markAsRead,
  clearNotifications,
} from "../../services/notificationService";

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    const res = await getNotifications();
    setNotifications(res);
  };

  const handleClear = async () => {
    await clearNotifications();
    setNotifications([]);
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-semibold">Notifications</h2>

        <button
          onClick={handleClear}
          className="text-sm text-blue-600 hover:underline"
        >
          Clear All
        </button>
      </div>

      {notifications.length === 0 && (
        <p className="text-slate-500">No notifications</p>
      )}

      {notifications.map((n) => (
        <Card
          key={n.id}
          className="p-4 flex justify-between items-start"
        >
          <div>
            <p className="font-medium">{n.title}</p>
            <p className="text-sm text-slate-500">{n.message}</p>
            <p className="text-xs text-slate-400 mt-1">{n.time}</p>
          </div>

          <button
            onClick={() => markAsRead(n.id)}
            className="text-xs text-blue-600 hover:underline"
          >
            Mark read
          </button>
        </Card>
      ))}
    </div>
  );
}
