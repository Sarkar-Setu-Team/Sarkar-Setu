import api from './api';

const profileService = {
  getCurrentUser: async () => {
    const res: any = await api.get('/users/me');
    return res.data;
  },

  updateProfile: async (profileData: Record<string, unknown>) => {
    const res: any = await api.put('/users/me', { profile: profileData });
    return res.data;
  },

  getCompletionStatus: async () => {
    const res: any = await api.get('/users/me');
    return res.data;
  },
};

export default profileService;