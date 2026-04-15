import { useNotificationStore } from '../store/notificationStore';

export function useNotifications() {
  const { notifications, unreadCount, addNotification, markAllRead, markRead, clearNotifications } =
    useNotificationStore();

  return {
    notifications,
    unreadCount,
    addNotification,
    markAllRead,
    markRead,
    clearNotifications,
  };
}
