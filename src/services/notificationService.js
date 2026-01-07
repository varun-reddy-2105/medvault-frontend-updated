import api from "../api/axios";

/* ======================================================
   PATIENT / DOCTOR / ADMIN NOTIFICATIONS
====================================================== */

// Get notifications for logged-in user
export const getNotifications = async () => {
  // 🔹 Backend version (later)
  // const res = await api.get("/notifications");
  // return res.data;

  // 🔹 Dummy notifications (industry-style)
  return [
    {
      id: 1,
      title: "Appointment Confirmed",
      message: "Your appointment with Dr. Rajesh Kumar is confirmed.",
      time: "5 mins ago",
      type: "success",
    },
    {
      id: 2,
      title: "Prescription Uploaded",
      message: "Doctor uploaded a new prescription.",
      time: "2 hours ago",
      type: "info",
    },
    {
      id: 3,
      title: "Payment Successful",
      message: "₹500 payment completed successfully.",
      time: "Yesterday",
      type: "success",
    },
  ];
};

// Mark notification as read (dummy)
export const markAsRead = async (id) => {
  return { success: true };
};

// Clear all notifications
export const clearNotifications = async () => {
  return { success: true };
};
