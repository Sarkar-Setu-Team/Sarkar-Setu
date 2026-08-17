import api from './api';

const adminService = {
  getDashboardStats: async () => {
    const res: any = await api.get('/admin/dashboard-stats');
    return res.data;
  },

  listAllUsers: async () => {
    const res: any = await api.get('/admin/users');
    return res.data;
  },

  getAuditLogs: async () => {
    const res: any = await api.get('/admin/audit-logs');
    return res.data;
  },

  createScheme: async (schemeData: any) => {
    const res: any = await api.post('/schemes', schemeData);
    return res.data;
  },

  updateScheme: async (schemeId: string, schemeData: any) => {
    const res: any = await api.put(`/schemes/${schemeId}`, schemeData);
    return res.data;
  },

  createEligibilityRule: async (ruleData: any) => {
    const res: any = await api.post('/eligibility-rules', ruleData);
    return res.data;
  },
};

export default adminService;