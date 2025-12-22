import api from "../api/axios";

export const getNotifications = () =>
  api.get("/notifications");

export const getUnreadCount = () =>
  api.get("/notifications/unread-count");
