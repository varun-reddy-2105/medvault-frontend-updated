import React, { useEffect, useState } from "react";
import DashboardLayout from "../../components/ui/DashboardLayout";
import api from "../../api/axios";

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadNotifications = async () => {
    try {
      setLoading(true);
      const res = await api.get("/notifications");
      setNotifications(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Failed to load notifications", err);
      setError("Unable to load notifications");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotifications();
  }, []);

  return (
    <DashboardLayout
      title="Notifications"
      subtitle="Stay updated with alerts and system updates"
    >
      <div className="mt-6 space-y-4">

        {loading && (
          <p className="text-sm text-slate-400">Loading notifications...</p>
        )}

        {error && (
          <p className="text-sm text-rose-500">{error}</p>
        )}

        {!loading && notifications.length === 0 && (
          <p className="text-sm text-slate-400">
            You have no notifications.
          </p>
        )}

        {notifications.map((n) => (
          <div
            key={n.id}
            className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm"
          >
            <p className="text-sm font-semibold text-slate-800">
              {n.title || "Notification"}
            </p>

            <p className="text-sm text-slate-600 mt-1">
              {n.message || "No message provided"}
            </p>

            {n.createdAt && (
              <p className="text-[11px] text-slate-400 mt-2">
                {new Date(n.createdAt).toLocaleString()}
              </p>
            )}
          </div>
        ))}

      </div>
    </DashboardLayout>
  );
}
