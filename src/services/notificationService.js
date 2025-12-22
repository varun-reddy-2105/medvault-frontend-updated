// src/services/notificationService.js

const STORAGE_KEY = "mv_notifications";

// get all notifications
export const getNotifications = () => {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
};

// save notifications
const save = (list) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
};

// add new notification
export const pushNotification = (notif) => {
  const list = getNotifications();

  const newNotif = {
    id: Date.now(),
    title: notif.title,
    message: notif.message,
    type: notif.type || "info",
    timestamp: new Date().toISOString(),
    read: false,
  };

  list.unshift(newNotif); // add to top
  save(list);

  return newNotif;
};

// mark one as read
export const markAsRead = (id) => {
  const list = getNotifications();
  const updated = list.map((n) =>
    n.id === id ? { ...n, read: true } : n
  );
  save(updated);
};

// mark all read
export const markAllRead = () => {
  const list = getNotifications();
  const updated = list.map((n) => ({ ...n, read: true }));
  save(updated);
};

// unread count
export const getUnreadCount = () => {
  return getNotifications().filter((n) => !n.read).length;
};

// delete all notifications
export const clearNotifications = () => {
  localStorage.removeItem(STORAGE_KEY);
};
