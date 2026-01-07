import {
  CalendarCheck,
  CreditCard,
  FileText,
  Bell,
} from "lucide-react";
import Card from "../../components/ui/Card";

/* ===================== DUMMY DATA ===================== */

const notifications = [
  {
    id: 1,
    type: "APPOINTMENT",
    title: "Appointment Confirmed",
    message:
      "Your appointment with Dr. Rajesh Kumar is confirmed for 30 Dec at 10:00 AM.",
    date: "Today, 9:15 AM",
    unread: true,
  },
  {
    id: 2,
    type: "PAYMENT",
    title: "Payment Successful",
    message:
      "₹500 paid successfully for consultation with Dr. Rajesh Kumar.",
    date: "Yesterday, 6:40 PM",
    unread: true,
  },
  {
    id: 3,
    type: "PRESCRIPTION",
    title: "Prescription Uploaded",
    message:
      "Dr. Anita Sharma has uploaded your prescription.",
    date: "18 Dec 2025",
    unread: false,
  },
];

/* ===================== COMPONENT ===================== */

export default function Notifications() {
  return (
    <div className="space-y-8">
      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-semibold">
          Notifications
        </h1>
        <p className="text-slate-500">
          Important updates about your care
        </p>
      </div>

      {/* LIST */}
      <div className="space-y-4">
        {notifications.length ? (
          notifications.map((n) => (
            <NotificationCard
              key={n.id}
              notification={n}
            />
          ))
        ) : (
          <EmptyState />
        )}
      </div>
    </div>
  );
}

/* ===================== SUB COMPONENTS ===================== */

function NotificationCard({ notification }) {
  return (
    <Card
      className={`p-6 flex gap-4 items-start transition ${
        notification.unread
          ? "bg-blue-50 border-l-4 border-blue-600"
          : "hover:bg-slate-50"
      }`}
    >
      {/* ICON */}
      <div className="mt-1">
        <Icon type={notification.type} />
      </div>

      {/* CONTENT */}
      <div className="flex-1">
        <div className="flex justify-between items-start">
          <h3 className="font-medium">
            {notification.title}
          </h3>
          <span className="text-xs text-slate-400">
            {notification.date}
          </span>
        </div>

        <p className="text-sm text-slate-600 mt-1">
          {notification.message}
        </p>
      </div>
    </Card>
  );
}

function Icon({ type }) {
  switch (type) {
    case "APPOINTMENT":
      return (
        <CalendarCheck className="text-blue-600" />
      );
    case "PAYMENT":
      return (
        <CreditCard className="text-green-600" />
      );
    case "PRESCRIPTION":
      return (
        <FileText className="text-purple-600" />
      );
    default:
      return <Bell className="text-slate-400" />;
  }
}

function EmptyState() {
  return (
    <Card className="p-10 text-center text-slate-500">
      No notifications yet
    </Card>
  );
}
