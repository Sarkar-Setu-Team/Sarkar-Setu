import api from './api';

const authService = {
  login: async (email: string, password: string) => {
    const res: any = await api.post('/auth/login', { email, password });
    if (res.data?.accessToken) localStorage.setItem('sarkar_setu_access_token', res.data.accessToken);
    return res.data;
  },

  signup: async (fullName: string, email: string, password: string) => {
    const res: any = await api.post('/auth/signup', { fullName, email, password });
    if (res.data?.accessToken) localStorage.setItem('sarkar_setu_access_token', res.data.accessToken);
    return res.data;
  },

  forgotPassword: async (email: string) => {
    const res: any = await api.post('/auth/forgot-password', { email });
    return res.data;
  },

  logout: () => {
    localStorage.removeItem('sarkar_setu_access_token');
  },
};

export default authService;