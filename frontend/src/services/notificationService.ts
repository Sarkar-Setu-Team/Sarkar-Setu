import api from './api';

const notificationService = {
  getMyNotifications: async () => {
    const res: any = await api.get('/notifications');
    return res.data;
  },

  markAsRead: async (notificationId: string) => {
    const res: any = await api.patch(`/notifications/${notificationId}/read`);
    return res.data;
  },

  markAllRead: async () => {
    const res: any = await api.patch('/notifications/mark-all-read');
    return res.data;
  },
};

export default notificationService;