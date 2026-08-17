import api from './api';

const renewalService = {
  getMyRenewals: async () => {
    const res: any = await api.get('/renewals');
    return res.data;
  },

  toggleReminder: async (renewalId: string, reminderEnabled: boolean) => {
    const res: any = await api.patch(`/renewals/${renewalId}/reminder`, { reminderEnabled });
    return res.data;
  },

  markAsRenewed: async (renewalId: string) => {
    const res: any = await api.patch(`/renewals/${renewalId}/renewed`);
    return res.data;
  },
};

export default renewalService;